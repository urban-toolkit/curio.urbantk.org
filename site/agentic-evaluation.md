---
title: "Agentic evaluation"
description: "How well Curio's agents do real tasks with each skill and without it, measured live on several models."
group: extending
order: 27
deeper:
  - { doc: docs/EXTENDING.md, anchor: evaluating-a-skill, label: "Evaluating a skill: test cases, trigger queries and the benchmark" }
  - { doc: docs/EXTENDING.md, anchor: 9-writing-a-skill, label: "Writing a skill" }
---

<script setup>
import AgenticEvaluation from './.vitepress/theme/components/AgenticEvaluation.vue'
</script>

# Agentic evaluation

Curio's agents read [skills](/skill-catalog/): short guides that say how a feature of Curio works and how to use it in a task. This page shows how much each skill helps, measured live on several models.

Each skill comes with test cases and trigger queries:
- **A test case** is a task a person would ask an agent for, in a real dataflow, with the assertions a good answer meets. It runs three times with the skill and three times without it, and a grader model checks each answer against the assertions.
- **A trigger query** is a chat message that should, or should not, make the chat load the skill. It runs three times, and each run says whether the chat loaded the skill.

<AgenticEvaluation part="run" />

## Models

<AgenticEvaluation part="models" />

- **With the skill** and **Without**: the share of a test case's assertions the answers passed, over its runs and then over every test case.
- **Lift**: with the skill minus without, in points, case by case.
- **All passed**: the share of runs with the skill whose answer passed every assertion of its test case.
- **Should load** and **Should not load**: how often a chat loaded the skill for the trigger queries that need it, and for those that do not.
- **Seconds a run**: how long a run takes, on average.
- The smaller numbers give each rate's 95% interval, bootstrapped over the test cases and their runs.

## Each skill

<AgenticEvaluation part="skills" />

## Loading each skill

<AgenticEvaluation part="triggers" />

## Test cases and trigger queries

Open a skill for its description, what each of its test cases asks and checks, and how each trigger query did.

<AgenticEvaluation part="details" />

## How the evaluation runs

- Each run starts in a new Curio account, in the test case's dataflow, and asks the agent as a person would in its chat.
- A run without the skill is the same agent, with the skill taken out of what it reads.
- Some assertions are decided from what the run did, such as a tool call that landed or a node it added. The grader decides the others.
- One grader model grades every other model's answers, and a second grader grades the first one's.
- A run that ends in an error counts in no rate.

## Run it again

The Skill evaluations workflow in the [curio repository](https://github.com/urban-toolkit/curio/actions/workflows/skill-evals.yml) runs these evaluations when someone starts it, on the models it names. Its report and its summaries are the run's artifacts, and this page is built from the summaries of a run of every skill on `main`.
