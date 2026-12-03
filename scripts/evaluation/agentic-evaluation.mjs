// Builds the data of the Agentic evaluation page (site/agentic-evaluation.md) from one run of curio's Skill
// evaluations workflow:
//
//   gh run download <run> -R urban-toolkit/curio -n skill-evals-summary -D <summary-dir>
//   node scripts/evaluation/agentic-evaluation.mjs <summary-dir> --curio <curio checkout> --run <run>
//
// The summary holds one file per model. Each skill's description, test cases and trigger queries come from the
// curio checkout at the commit the run measured, and every link the page makes into the repo names that commit,
// so the page shows the skills as they were measured. Every linked path is checked here, since the site's link
// check reads only links to main. The result is written to site/.vitepress/theme/data/agentic-evaluation.json.

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const OUT = path.join(ROOT, 'site/.vitepress/theme/data/agentic-evaluation.json')
const REPO = 'https://github.com/urban-toolkit/curio'

// How the page names each model; any other model shows its id.
const LABELS = {
  'claude-haiku-5-5': 'Claude Haiku 5.5',
  'deepseek-ai/DeepSeek-V4.1-Flash-1017': 'DeepSeek V4.1 Flash',
  'openai/Qwen/Qwen3.8-27B': 'Qwen3.8-27B',
  gemma4: 'Gemma 4',
  'muse-glimmer': 'muse-glimmer',
}

function fail(message) {
  console.error(`agentic-evaluation: ${message}`)
  process.exit(1)
}

function parseArgs(argv) {
  const args = { summary: null, curio: null, run: null }
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--curio') args.curio = argv[++i]
    else if (argv[i] === '--run') args.run = argv[++i]
    else if (!args.summary) args.summary = argv[i]
    else fail(`unknown argument ${argv[i]}`)
  }
  if (!args.summary || !args.curio || !/^\d+$/.test(args.run ?? '')) {
    fail('usage: agentic-evaluation.mjs <summary-dir> --curio <curio checkout> --run <run id>')
  }
  return args
}

const args = parseArgs(process.argv.slice(2))
const git = (...rest) => execFileSync('git', ['-C', args.curio, ...rest], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
const exists = (commit, file) => {
  try {
    execFileSync('git', ['-C', args.curio, 'cat-file', '-e', `${commit}:${file}`], { stdio: 'ignore' })
    return true
  } catch {
    return false
  }
}
const label = (model) => LABELS[model] ?? model
const agentLabel = (id) =>
  id
    .replace(/^agent\.curio\./, '')
    .replace(/@\d+$/, '')
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

// A rate as the page reads it: its value and, where the benchmark gives one, its 95% interval.
const rate = (metric) => (metric && metric.value !== null && metric.value !== undefined ? { value: metric.value, interval: metric.interval ?? null } : null)
const share = (metric) => (metric ? { value: metric.value, count: metric.count, of: metric.of } : null)

// --- The models ---------------------------------------------------------------------------------------------------

const files = fs.readdirSync(args.summary).filter((file) => file.endsWith('.json')).sort()
if (files.length === 0) fail(`${args.summary} holds no summary`)
const summaries = files.map((file) => JSON.parse(fs.readFileSync(path.join(args.summary, file), 'utf8')))

const commits = new Set(summaries.map((s) => s.benchmark.commit))
const versions = new Set(summaries.map((s) => s.benchmark.version))
if (commits.size !== 1) fail(`the summaries measured several commits: ${[...commits].join(', ')}`)
if (versions.size !== 1) fail(`the summaries hold several benchmark versions: ${[...versions].join(', ')}`)
const commit = [...commits][0]
const blob = (file) => `${REPO}/blob/${commit}/${file}`

const models = summaries
  .map((s) => {
    const o = s.benchmark.overall
    return {
      id: s.model,
      label: label(s.model),
      grader: s.benchmark.grader ? label(s.benchmark.grader) : null,
      success: rate(o.success),
      without: rate(o.without),
      lift: rate(o.lift),
      allPass: rate(o.all_pass),
      reach: share(o.reach),
      triggerRecall: rate(o.trigger_recall),
      falseTriggers: rate(o.false_triggers),
      errors: share(o.errors),
      runs: o.cost.runs,
      secondsARun: o.cost.seconds_a_run,
    }
  })
  .sort((a, b) => b.success.value - a.success.value || a.label.localeCompare(b.label))

// --- The skills ---------------------------------------------------------------------------------------------------

const evalFiles = git('ls-tree', '-r', '--name-only', commit)
  .split('\n')
  .filter((file) => file.endsWith('/evals/evals.json'))
const dirs = new Map(
  evalFiles.map((file) => {
    const dir = file.slice(0, -'/evals/evals.json'.length)
    return [path.posix.basename(dir), dir]
  }),
)

const measured = new Set(summaries.flatMap((s) => Object.keys(s.benchmark.skills)))
const skills = [...measured].sort().map((name) => {
  const dir = dirs.get(name)
  if (!dir) fail(`no evals/evals.json for the skill ${name} at ${commit}`)
  const skillFile = `${dir}/SKILL.md`
  const evalsFile = `${dir}/evals/evals.json`
  for (const file of [skillFile, evalsFile]) if (!exists(commit, file)) fail(`${file} is not at ${commit}`)
  const front = matter(git('show', `${commit}:${skillFile}`)).data
  const evals = JSON.parse(git('show', `${commit}:${evalsFile}`))
  if (front.name !== name || evals.skill_name !== name) fail(`${dir} names another skill`)

  // A dataflow is a path from the repo's root (docs/...) or from the skill's folder (evals/files/...).
  const dataflowLink = (file) => {
    if (!file) return null
    const full = exists(commit, file) ? file : `${dir}/${file}`
    if (!exists(commit, full)) fail(`${name}: the dataflow ${file} is not at ${commit}`)
    return { name: path.posix.basename(full), url: blob(full) }
  }

  const results = Object.fromEntries(
    summaries.map((s) => {
      const k = s.benchmark.skills[name]
      if (!k) return [s.model, null]
      return [
        s.model,
        {
          success: rate(k.success),
          without: rate(k.without),
          lift: rate(k.lift),
          reach: share(k.reach),
          triggerRecall: rate(k.trigger_recall),
          falseTriggers: rate(k.false_triggers),
          errors: share(k.errors),
        },
      ]
    }),
  )

  // A case's result per model: the mean share of its assertions passed over its runs, with the skill and without,
  // or null where the run scored none of them.
  const mean = (runs) => (runs && runs.length ? Math.round((runs.reduce((a, b) => a + b, 0) / runs.length) * 1000) / 1000 : null)
  const cases = (evals.evals ?? []).map((c) => ({
    id: c.id,
    prompt: c.prompt,
    assertions: c.assertions ?? [],
    agent: c.agent && c.agent !== evals.agent ? agentLabel(c.agent) : null,
    dataflow: c.dataflow && c.dataflow !== evals.dataflow ? dataflowLink(c.dataflow) : null,
    results: Object.fromEntries(
      summaries.map((s) => {
        const found = s.benchmark.cases[`${name}/${c.id}`]
        return [s.model, found ? [mean(found.with_skill), mean(found.without_skill)] : null]
      }),
    ),
  }))

  // A trigger query's result per model: how many of its runs loaded the skill, and of how many, or null where no
  // run of it was scored.
  const queries = (evals.trigger_queries ?? []).map((q, i) => {
    const key = `${name}/q${String(i + 1).padStart(2, '0')}`
    return {
      query: q.query,
      should: q.should_trigger,
      results: Object.fromEntries(
        summaries.map((s) => {
          const found = s.benchmark.queries[key]
          if (found && found.should_trigger !== q.should_trigger) fail(`${key} does not match its trigger query in ${evalsFile}`)
          const runs = found?.runs ?? []
          return [s.model, runs.length ? [runs.filter((r) => r >= 0.5).length, runs.length] : null]
        }),
      ),
    }
  })

  return {
    name,
    description: String(front.description ?? '').trim(),
    package: dir.startsWith('packages/') ? dir.split('/')[1] : null,
    skillUrl: blob(skillFile),
    evalsUrl: blob(evalsFile),
    agent: evals.agent ? agentLabel(evals.agent) : null,
    dataflow: dataflowLink(evals.dataflow),
    results,
    cases,
    queries,
  }
})

// --- The run ------------------------------------------------------------------------------------------------------

const finished = summaries.map((s) => s.finished).filter(Boolean).sort().at(-1) ?? null
const data = {
  run: {
    id: Number(args.run),
    url: `${REPO}/actions/runs/${args.run}`,
    commit,
    commitUrl: `${REPO}/commit/${commit}`,
    finished,
    version: [...versions][0],
  },
  models,
  skills,
}

fs.mkdirSync(path.dirname(OUT), { recursive: true })
fs.writeFileSync(OUT, `${JSON.stringify(data)}\n`)

const pct = (r) => (r ? Math.round(r.value * 100) : '-')
console.log(`wrote ${path.relative(ROOT, OUT)}: ${models.length} models, ${skills.length} skills, commit ${commit.slice(0, 10)}`)
for (const m of models) {
  const lift = m.lift ? Math.round(m.lift.value * 100) : '-'
  console.log(
    `  ${m.label.padEnd(22)} with ${pct(m.success)}  without ${pct(m.without)}  lift ${lift}  recall ${pct(m.triggerRecall)}  ${m.secondsARun} s a run  errors ${m.errors?.count}`,
  )
}
