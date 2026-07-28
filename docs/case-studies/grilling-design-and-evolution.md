# From Brainstorming to Grilling

> A case study on designing a lightweight decision-convergence Skill.

## The missing workflow stage

Brainstorming is good at expanding the solution space. It helps discover users, product shapes, and alternative approaches.

But once a direction is selected, many hidden decisions remain: default behavior, compatibility, failure handling, permissions, data retention, and scope boundaries. Continuing to brainstorm creates more options. Moving directly to implementation turns unconfirmed assumptions into code.

The missing stage is decision convergence:

```text
Brainstorming → expand the solution space
Grilling → shrink the ambiguity space
Planning → turn confirmed decisions into steps
Implementation → build and verify
```

![When to use Brainstorming and Grilling](brainstorming-vs-grilling.png)

## External inspiration

The core technique comes from Matt Pocock's open-source `grilling` skill:

- walk down the decision tree one dependency at a time
- ask one question per turn
- provide a recommended answer
- investigate facts instead of asking the user to repeat them
- do not act before shared understanding

The useful idea was adopted without importing an entire engineering framework. Existing planning, testing, debugging, and review workflows can remain independent.

## Baseline observations

Before adding the Skill, Agents could already ask clarifying questions and inspect code. The recurring gaps were narrower:

- questions sometimes lacked a recommendation and trade-off
- repository location could block a domain-level decision unnecessarily
- “use your judgment and start” could bypass unresolved decisions
- investigation could expand without returning to a decision question

That evidence led to a small Skill rather than a large process framework.

## Key design decisions

### One decision per turn

The previous answer changes which next question is relevant. A questionnaire assumes a decision tree before the user has chosen its first branch.

### Recommend without deciding

The Agent should contribute judgment, but a recommendation is not confirmation. Each recommendation includes a reason and a real trade-off, then waits for correction or approval.

### Facts are researched; decisions are confirmed

Code structure, existing behavior, and historical constraints are facts. Product semantics, compatibility promises, and architectural trade-offs are decisions.

For large repositories, investigation must be bounded:

1. respect the explicit repository or file path
2. search only likely modules
3. collect two to four decision-relevant facts
4. return to one decision question in the same response

### Debugging takes priority over “grill”

An unexplained defect is not a product decision tree. Even if the user says “grill me,” the Agent should first use systematic debugging and request evidence such as a trace ID, error response, logs, environment, and recent changes.

### Mechanical changes stay mechanical

A one-word copy change should not automatically trigger Brainstorming, Grilling, a design document, or a large testing workflow. If the target is missing, ask only for the smallest useful path.

### Thin completion

When no material branch remains, summarize only:

- confirmed decisions
- constraints
- out of scope
- remaining unknowns

Do not invent entries to fill the template. Ask for final confirmation before planning or implementation.

## Evaluation lessons

The first broad evaluation found strong execution gating but stable weaknesses in debugging routing, large-repository investigation, and mechanical-task routing.

A targeted revision fixed those behaviors. The important meta-lesson was about evaluation cost:

> A lightweight Skill should not require an expensive full benchmark for every wording change.

A proportional evaluation ladder works better:

```text
small edit
→ structural validation
→ affected cases only
→ one real Agent replay

release or cross-workflow change
→ full suite
→ repeat only if unstable or near the threshold
```

Evaluation should catch regressions, not become a heavier framework than the Skill itself.

## Current shape

The runtime Skill remains a standalone `SKILL.md` with minimal UI metadata. The case study and evaluations live outside the Skill directory so they do not consume runtime context.
