<script lang="ts">
import { reactive } from 'vue'

// Which skills' details are open, shared by every table on the page, so a "details" link in the skills table opens
// the skill further down.
const open = reactive(new Set<string>())
</script>

<script setup lang="ts">
// The Agentic evaluation page's tables (site/agentic-evaluation.md), drawn from data/agentic-evaluation.json, which
// scripts/evaluation/agentic-evaluation.mjs builds from one run of curio's Skill evaluations workflow. The page
// imports this component itself, so no other page loads the data.
import { computed, onMounted } from 'vue'
import data from '../data/agentic-evaluation.json'

type Part = 'run' | 'models' | 'skills' | 'triggers' | 'details'
const props = defineProps<{ part: Part }>()

type Interval = [number, number] | null
interface Rate {
  value: number
  interval: Interval
}
interface Share {
  value: number
  count: number
  of: number
}

const run = data.run
const models = data.models
const skills = data.skills

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const date = computed(() => {
  if (!run.finished) return ''
  const d = new Date(run.finished)
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`
})

const count = (n: number) => n.toLocaleString('en-US')
const pctNum = (v: number) => Math.round(v * 100)
const pct = (r: Rate | Share | null | undefined) => (r && r.value !== null && r.value !== undefined ? `${pctNum(r.value)}%` : '')
const signed = (n: number) => (n > 0 ? `+${n}` : `${n}`)
const pts = (r: Rate | null | undefined) => (r ? signed(pctNum(r.value)) : '')
const range = (r: Rate | null | undefined, asPoints = false) => {
  if (!r || !r.interval) return ''
  const [lo, hi] = r.interval.map(pctNum)
  return asPoints ? `${signed(lo)} to ${signed(hi)}` : `${lo} to ${hi}`
}

// The lift's bins, in points: three each way and a neutral middle.
const LIFT_BINS = [
  { cls: 'neg-3', label: '-20 or less', test: (p: number) => p <= -20 },
  { cls: 'neg-2', label: '-19 to -10', test: (p: number) => p <= -10 },
  { cls: 'neg-1', label: '-9 to -3', test: (p: number) => p <= -3 },
  { cls: 'mid', label: '-2 to +2', test: (p: number) => p < 3 },
  { cls: 'pos-1', label: '+3 to +9', test: (p: number) => p < 10 },
  { cls: 'pos-2', label: '+10 to +19', test: (p: number) => p < 20 },
  { cls: 'pos-3', label: '+20 or more', test: () => true },
]
const liftClass = (r: Rate | null | undefined) => (r ? LIFT_BINS.find((b) => b.test(pctNum(r.value)))!.cls : 'none')

// How often a chat loads a skill when it should, in quarters.
const RECALL_BINS = [
  { cls: 'none', label: 'under 25%', test: (p: number) => p < 25 },
  { cls: 'seq-1', label: '25% to 49%', test: (p: number) => p < 50 },
  { cls: 'seq-2', label: '50% to 74%', test: (p: number) => p < 75 },
  { cls: 'seq-3', label: '75% or more', test: () => true },
]
const recallClass = (r: Rate | null | undefined) => (r ? RECALL_BINS.find((b) => b.test(pctNum(r.value)))!.cls : 'none')

const caseCount = skills.reduce((n, s) => n + s.cases.length, 0)
const queryCount = skills.reduce((n, s) => n + s.queries.length, 0)
const runCount = models.reduce((n, m) => n + m.runs, 0)
const triggered = skills.filter((s) => s.queries.length > 0)
const alwaysHeld = skills.filter((s) => s.queries.length === 0).map((s) => s.name)

// "A grades B and C; D grades A."
const graders = computed(() => {
  const byGrader = new Map<string, string[]>()
  for (const m of models) {
    if (!m.grader) continue
    byGrader.set(m.grader, [...(byGrader.get(m.grader) ?? []), m.label])
  }
  return [...byGrader].map(([grader, graded]) => `${grader} grades ${list(graded)}`).join('; ')
})
function list(items: string[]) {
  if (items.length <= 1) return items.join('')
  return `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`
}

// Runs left in an error, which no rate counts, per model and the skills they were in.
const errorLines = computed(() =>
  models
    .filter((m) => m.errors && m.errors.count > 0)
    .map((m) => {
      const where = skills.filter((s) => (s.results[m.id as keyof typeof s.results] as any)?.errors?.count > 0).map((s) => s.name)
      return `${m.label}: ${count(m.errors.count)} of ${count(m.runs)}${where.length ? ` (${list(where)})` : ''}`
    }),
)

// The note under the trigger table: which skills have no trigger queries, and which queries no run scored.
const triggerNote = computed(() => {
  const sentences = [
    'Each cell gives how often a chat loaded the skill for the queries that need it, and, under it, how often it loaded the skill for those that do not, when it did.',
  ]
  if (alwaysHeld.length) sentences.push(`Skills an agent always holds have no trigger queries: ${list(alwaysHeld)}.`)
  for (const s of triggered) {
    const n = s.queries.filter((q) => Object.values(q.results).some((r) => r === null)).length
    if (n > 0) sentences.push(`${n} trigger queries of ${s.name} are not scored: their runs ended in an error.`)
  }
  return sentences.join(' ')
})

// A skill's trigger queries, those that should load it first.
const queryGroups = (skill: (typeof skills)[number]) =>
  [
    { title: 'Queries that should load the skill', queries: skill.queries.filter((q) => q.should) },
    { title: 'Queries that should not', queries: skill.queries.filter((q) => !q.should) },
  ].filter((g) => g.queries.length > 0)

const result = (skill: (typeof skills)[number], model: string) => (skill.results as Record<string, any>)[model] ?? null
const caseResult = (c: (typeof skills)[number]['cases'][number], model: string) => (c.results as Record<string, any>)[model] ?? null
const queryResult = (q: (typeof skills)[number]['queries'][number], model: string) => (q.results as Record<string, any>)[model] ?? null

function cellTitle(skill: string, model: string, r: any) {
  if (!r) return `${model}: not run`
  return `${skill} on ${model}: ${pct(r.success)} with the skill (${range(r.success)}), ${pct(r.without)} without, lift ${pts(r.lift)} points (${range(r.lift, true)})`
}

function openSkill(name: string) {
  open.add(name)
}
function onToggle(name: string, event: Event) {
  const el = event.target as HTMLDetailsElement
  if (el.open) open.add(name)
  else open.delete(name)
}

onMounted(() => {
  const match = window.location.hash.match(/^#skill-(.+)$/)
  if (match && skills.some((s) => s.name === match[1])) open.add(match[1])
})
</script>

<template>
  <div class="ae">
    <!-- The run: when, on what, and how much. -->
    <template v-if="props.part === 'run'">
      <div class="ae-tiles">
        <div class="ae-tile"><span class="ae-tile-value">{{ skills.length }}</span><span class="ae-tile-label">skills</span></div>
        <div class="ae-tile"><span class="ae-tile-value">{{ caseCount }}</span><span class="ae-tile-label">test cases</span></div>
        <div class="ae-tile"><span class="ae-tile-value">{{ queryCount }}</span><span class="ae-tile-label">trigger queries</span></div>
        <div class="ae-tile"><span class="ae-tile-value">{{ count(runCount) }}</span><span class="ae-tile-label">runs on {{ models.length }} models</span></div>
      </div>
      <dl class="ae-facts">
        <div><dt>Measured</dt><dd>{{ date }}</dd></div>
        <div><dt>Curio</dt><dd>commit <a :href="run.commitUrl"><code>{{ run.commit.slice(0, 10) }}</code></a></dd></div>
        <div><dt>Workflow run</dt><dd><a :href="run.url">{{ run.id }}</a></dd></div>
        <div><dt>Benchmark version</dt><dd><code>{{ run.version }}</code></dd></div>
        <div><dt>Graders</dt><dd>{{ graders }}</dd></div>
      </dl>
    </template>

    <!-- Every model over every skill. -->
    <template v-else-if="props.part === 'models'">
      <table class="ae-table ae-models">
        <thead>
          <tr>
            <th scope="col">Model</th>
            <th scope="col">With the skill</th>
            <th scope="col">Without</th>
            <th scope="col">Lift</th>
            <th scope="col">All passed</th>
            <th scope="col">Should load</th>
            <th scope="col">Should not load</th>
            <th scope="col">Seconds a run</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="m in models" :key="m.id">
            <th scope="row">{{ m.label }}</th>
            <td><b>{{ pct(m.success) }}</b><small>{{ range(m.success) }}</small></td>
            <td><b>{{ pct(m.without) }}</b><small>{{ range(m.without) }}</small></td>
            <td :class="['ae-fill', liftClass(m.lift)]"><b>{{ pts(m.lift) }}</b><small>{{ range(m.lift, true) }}</small></td>
            <td><b>{{ pct(m.allPass) }}</b><small>{{ range(m.allPass) }}</small></td>
            <td :class="['ae-fill', recallClass(m.triggerRecall)]"><b>{{ pct(m.triggerRecall) }}</b><small>{{ range(m.triggerRecall) }}</small></td>
            <td><b>{{ pct(m.falseTriggers) }}</b><small>{{ range(m.falseTriggers) }}</small></td>
            <td><b>{{ Math.round(m.secondsARun) }}</b></td>
          </tr>
        </tbody>
      </table>
      <p v-if="errorLines.length" class="ae-note">
        Runs that ended in an error, which no rate counts: {{ errorLines.join('; ') }}.
      </p>
    </template>

    <!-- Each skill's success with it, colored by how much it helps. -->
    <template v-else-if="props.part === 'skills'">
      <div class="ae-legend" aria-hidden="true">
        <span class="ae-legend-title">Lift, in points</span>
        <span v-for="bin in LIFT_BINS" :key="bin.cls" class="ae-legend-item"><span :class="['ae-swatch', bin.cls]"></span>{{ bin.label }}</span>
      </div>
      <table class="ae-table ae-grid">
        <thead>
          <tr>
            <th scope="col">Skill</th>
            <th v-for="m in models" :key="m.id" scope="col">{{ m.label }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in skills" :key="s.name">
            <th scope="row">
              <a :href="s.skillUrl">{{ s.name }}</a>
              <a class="ae-more" :href="`#skill-${s.name}`" @click="openSkill(s.name)">details</a>
            </th>
            <td
              v-for="m in models"
              :key="m.id"
              :class="['ae-fill', liftClass(result(s, m.id)?.lift)]"
              :title="cellTitle(s.name, m.label, result(s, m.id))"
            >
              <template v-if="result(s, m.id)">
                <b>{{ pct(result(s, m.id).success) }}</b><small>{{ pts(result(s, m.id).lift) }}</small>
              </template>
              <small v-else>not run</small>
            </td>
          </tr>
        </tbody>
      </table>
      <p class="ae-note">Each cell gives the share of the skill's assertions passed with the skill, then the lift: how many points more than without it. The color is the lift.</p>
    </template>

    <!-- How often a chat loads each skill when a message needs it. -->
    <template v-else-if="props.part === 'triggers'">
      <div class="ae-legend" aria-hidden="true">
        <span class="ae-legend-title">Loads it when it should</span>
        <span v-for="bin in RECALL_BINS" :key="bin.cls" class="ae-legend-item"><span :class="['ae-swatch', bin.cls]"></span>{{ bin.label }}</span>
      </div>
      <table class="ae-table ae-grid">
        <thead>
          <tr>
            <th scope="col">Skill</th>
            <th v-for="m in models" :key="m.id" scope="col">{{ m.label }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in triggered" :key="s.name">
            <th scope="row"><a :href="s.skillUrl">{{ s.name }}</a></th>
            <td v-for="m in models" :key="m.id" :class="['ae-fill', recallClass(result(s, m.id)?.triggerRecall)]">
              <template v-if="result(s, m.id)?.triggerRecall">
                <b>{{ pct(result(s, m.id).triggerRecall) }}</b>
                <small v-if="result(s, m.id).falseTriggers?.value > 0">{{ pct(result(s, m.id).falseTriggers) }} wrongly</small>
              </template>
              <small v-else>not scored</small>
            </td>
          </tr>
        </tbody>
      </table>
      <p class="ae-note">{{ triggerNote }}</p>
    </template>

    <!-- Each skill: its description, its links, its numbers, its test cases and its trigger queries. -->
    <template v-else-if="props.part === 'details'">
      <details v-for="s in skills" :id="`skill-${s.name}`" :key="s.name" class="ae-skill" :open="open.has(s.name)" @toggle="onToggle(s.name, $event)">
        <summary>
          <span class="ae-skill-name">{{ s.name }}</span>
          <span class="ae-skill-meta">{{ s.agent }}<template v-if="s.package">, from {{ s.package }}</template>, {{ s.cases.length }} test cases<template v-if="s.queries.length">, {{ s.queries.length }} trigger queries</template></span>
        </summary>
        <div v-if="open.has(s.name)" class="ae-skill-body">
          <p class="ae-description">{{ s.description }}</p>
          <p class="ae-links">
            <a :href="s.skillUrl">The skill</a>
            <a :href="s.evalsUrl">Its test cases and trigger queries</a>
            <a v-if="s.dataflow" :href="s.dataflow.url">The dataflow it starts from</a>
          </p>
          <table class="ae-table ae-models">
            <thead>
              <tr>
                <th scope="col">Model</th>
                <th scope="col">With the skill</th>
                <th scope="col">Without</th>
                <th scope="col">Lift</th>
                <th v-if="s.queries.length" scope="col">Should load</th>
                <th v-if="s.queries.length" scope="col">Should not load</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="m in models" :key="m.id">
                <th scope="row">{{ m.label }}</th>
                <template v-if="result(s, m.id)">
                  <td><b>{{ pct(result(s, m.id).success) }}</b><small>{{ range(result(s, m.id).success) }}</small></td>
                  <td><b>{{ pct(result(s, m.id).without) }}</b><small>{{ range(result(s, m.id).without) }}</small></td>
                  <td :class="['ae-fill', liftClass(result(s, m.id).lift)]"><b>{{ pts(result(s, m.id).lift) }}</b><small>{{ range(result(s, m.id).lift, true) }}</small></td>
                  <td v-if="s.queries.length" :class="['ae-fill', recallClass(result(s, m.id).triggerRecall)]">
                    <b>{{ pct(result(s, m.id).triggerRecall) }}</b><small>{{ range(result(s, m.id).triggerRecall) }}</small>
                  </td>
                  <td v-if="s.queries.length"><b>{{ pct(result(s, m.id).falseTriggers) }}</b><small>{{ range(result(s, m.id).falseTriggers) }}</small></td>
                </template>
                <td v-else :colspan="s.queries.length ? 5 : 3"><small>not run</small></td>
              </tr>
            </tbody>
          </table>

          <h4>Test cases</h4>
          <ol class="ae-cases">
            <li v-for="c in s.cases" :key="c.id">
              <p class="ae-prompt">{{ c.prompt }}</p>
              <p v-if="c.agent || c.dataflow" class="ae-case-meta">
                <template v-if="c.agent">Asked of the {{ c.agent }}. </template>
                <template v-if="c.dataflow">Starts from <a :href="c.dataflow.url">{{ c.dataflow.name }}</a>.</template>
              </p>
              <details class="ae-assertions">
                <summary>What the grader checks</summary>
                <ul>
                  <li v-for="(a, i) in c.assertions" :key="i">{{ a }}</li>
                </ul>
              </details>
              <table class="ae-table ae-case">
                <thead>
                  <tr>
                    <th scope="col"></th>
                    <th v-for="m in models" :key="m.id" scope="col">{{ m.label }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">With the skill</th>
                    <td v-for="m in models" :key="m.id">{{ caseResult(c, m.id) ? `${pctNum(caseResult(c, m.id)[0])}%` : 'not scored' }}</td>
                  </tr>
                  <tr>
                    <th scope="row">Without</th>
                    <td v-for="m in models" :key="m.id">{{ caseResult(c, m.id) ? `${pctNum(caseResult(c, m.id)[1])}%` : 'not scored' }}</td>
                  </tr>
                </tbody>
              </table>
            </li>
          </ol>

          <template v-if="s.queries.length">
            <h4>Trigger queries</h4>
            <p class="ae-note">How many of each query's runs loaded the skill.</p>
            <table v-for="g in queryGroups(s)" :key="g.title" class="ae-table ae-queries">
              <thead>
                <tr>
                  <th scope="col">{{ g.title }}</th>
                  <th v-for="m in models" :key="m.id" scope="col">{{ m.label }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(q, i) in g.queries" :key="i">
                  <td class="ae-query">{{ q.query }}</td>
                  <td v-for="m in models" :key="m.id">{{ queryResult(q, m.id) ? `${queryResult(q, m.id)[0]} of ${queryResult(q, m.id)[1]}` : 'not scored' }}</td>
                </tr>
              </tbody>
            </table>
          </template>
        </div>
      </details>
    </template>
  </div>
</template>

<style scoped>
/* Cell fills: a diverging blue and red for the lift around a gray middle, and the same blue for how often a skill
   loads. The blue steps are the reference palette's sequential ramp; each red step has its blue step's OKLab
   lightness. Text on every fill keeps at least 4.6:1 in both modes. */
.ae {
  --ae-ink: #0b0b0b;
  --ae-mid: #f0efec;
  --ae-pos-1: #cde2fb;
  --ae-pos-2: #9ec5f4;
  --ae-pos-3: #6da7ec;
  --ae-neg-1: #fed5d0;
  --ae-neg-2: #f9aaa3;
  --ae-neg-3: #f07d75;
  --ae-seq-1: #cde2fb;
  --ae-seq-2: #9ec5f4;
  --ae-seq-3: #6da7ec;
  margin: 16px 0;
}

.dark .ae {
  --ae-ink: #f0efec;
  --ae-mid: #383835;
  --ae-pos-1: #0d366b;
  --ae-pos-2: #184f95;
  --ae-pos-3: #256abf;
  --ae-neg-1: #4a2f31;
  --ae-neg-2: #733f40;
  --ae-neg-3: #a04f4f;
  --ae-seq-1: #0d366b;
  --ae-seq-2: #184f95;
  --ae-seq-3: #256abf;
}

.ae-tiles {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
  margin: 16px 0;
}

.ae-tile {
  display: flex;
  flex-direction: column;
  padding: 12px 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: var(--curio-radius-sm);
  background: var(--vp-c-bg-soft);
}

.ae-tile-value {
  font-size: 28px;
  font-weight: 600;
  line-height: 1.2;
  color: var(--vp-c-text-1);
}

.ae-tile-label {
  font-size: 14px;
  color: var(--vp-c-text-2);
}

.ae-facts {
  display: grid;
  gap: 4px;
  margin: 16px 0;
}

.ae-facts > div {
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 12px;
}

.ae-facts dt {
  color: var(--vp-c-text-2);
}

.ae-facts dd {
  margin: 0;
}

.vp-doc .ae-table {
  margin: 12px 0;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}

.vp-doc .ae-table th,
.vp-doc .ae-table td {
  padding: 6px 10px;
  vertical-align: top;
}

.vp-doc .ae-table thead th {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.3;
}

.vp-doc .ae-table tbody th {
  text-align: left;
  font-weight: 500;
  white-space: nowrap;
  color: var(--vp-c-text-1);
}

.vp-doc .ae-table td b {
  display: block;
  font-weight: 600;
}

.vp-doc .ae-table td small {
  display: block;
  font-size: 12px;
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

.vp-doc .ae-grid td {
  min-width: 76px;
  text-align: center;
}

.vp-doc .ae-models td {
  text-align: right;
}

.vp-doc .ae-table td.ae-fill:not(.none) {
  color: var(--ae-ink);
}

.vp-doc .ae-table td.ae-fill:not(.none) small {
  color: var(--ae-ink);
}

.ae-fill.mid,
.ae-swatch.mid {
  background: var(--ae-mid);
}
.ae-fill.pos-1,
.ae-swatch.pos-1 {
  background: var(--ae-pos-1);
}
.ae-fill.pos-2,
.ae-swatch.pos-2 {
  background: var(--ae-pos-2);
}
.ae-fill.pos-3,
.ae-swatch.pos-3 {
  background: var(--ae-pos-3);
}
.ae-fill.neg-1,
.ae-swatch.neg-1 {
  background: var(--ae-neg-1);
}
.ae-fill.neg-2,
.ae-swatch.neg-2 {
  background: var(--ae-neg-2);
}
.ae-fill.neg-3,
.ae-swatch.neg-3 {
  background: var(--ae-neg-3);
}
.ae-fill.seq-1,
.ae-swatch.seq-1 {
  background: var(--ae-seq-1);
}
.ae-fill.seq-2,
.ae-swatch.seq-2 {
  background: var(--ae-seq-2);
}
.ae-fill.seq-3,
.ae-swatch.seq-3 {
  background: var(--ae-seq-3);
}

.ae-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 14px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.ae-legend-title {
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.ae-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.ae-swatch {
  display: inline-block;
  width: 14px;
  height: 14px;
  border-radius: 4px;
  box-shadow: inset 0 0 0 1px var(--vp-c-divider);
}

.ae-more {
  margin-left: 8px;
  font-size: 12px;
  font-weight: 400;
}

.ae-note {
  font-size: 14px;
  color: var(--vp-c-text-2);
}

.ae-skill {
  border: 1px solid var(--vp-c-divider);
  border-radius: var(--curio-radius-sm);
  margin: 8px 0;
  padding: 0 16px;
  scroll-margin-top: calc(var(--vp-nav-height) + 16px);
}

.ae-skill > summary {
  cursor: pointer;
  padding: 10px 0;
}

.ae-skill-name {
  font-weight: 600;
  margin-right: 10px;
}

.ae-skill-meta {
  font-size: 14px;
  color: var(--vp-c-text-2);
}

.ae-skill-body {
  padding-bottom: 12px;
}

.ae-links {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 18px;
}

.ae-cases > li {
  margin: 16px 0 24px;
}

.ae-prompt {
  margin: 0;
  font-style: italic;
}

.ae-case-meta {
  margin: 4px 0 0;
  font-size: 14px;
  color: var(--vp-c-text-2);
}

.ae-assertions {
  margin: 6px 0;
  font-size: 14px;
}

.ae-assertions > summary {
  cursor: pointer;
  color: var(--vp-c-brand-1);
}

.vp-doc .ae-case td {
  text-align: right;
}

.vp-doc .ae-queries td {
  white-space: nowrap;
  text-align: right;
}

.vp-doc .ae-queries td.ae-query {
  white-space: normal;
  text-align: left;
  min-width: 220px;
}
</style>
