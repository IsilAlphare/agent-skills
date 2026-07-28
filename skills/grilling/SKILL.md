---
name: grilling
description: Use when a direction, plan, or design already exists but important product, behavior, scope, API, data, compatibility, or architecture decisions remain unresolved, or when the user asks to stress-test such a proposal. Do not use for unexplained defects or mechanical changes without a meaningful decision, even if the user says “grill”.
---

# Grilling

Resolve a decision tree with the user before acting. The goal is shared understanding, not more ideas or a large document.

## Route Correctly

- Use `superpowers:brainstorming` when the direction itself is unknown and alternatives need to be generated.
- Use grilling when a direction exists and material ambiguity needs to be reduced.
- After brainstorming selects a direction, use grilling if material decisions remain before planning.
- For an unexplained defect, use `superpowers:systematic-debugging`. This takes priority over an explicit request to grill: collect evidence before discussing decisions.
- For a mechanical change with no meaningful decision, act directly or ask for the single missing path. Do not start brainstorming, grilling, or a design workflow. If the user explicitly requests grilling, ask only about genuine ambiguity and finish immediately after it is resolved.

## Investigate Only Enough

When a fact is needed before the next decision:

1. Treat an explicit repository or file path from the user as authoritative and inspect it directly.
2. Scope searches to likely modules and exclude generated files, binaries, lockfiles, and broad unrelated matches.
3. Stop after collecting 2-4 facts that materially affect the next decision.
4. In the same response, compress those facts and ask one decision question. Do not let repository exploration consume the interview turn.
5. If the required location is unavailable, ask only for the smallest missing path instead of launching another workflow.

## Run the Interview

1. Identify the highest-upstream unresolved decision: the answer that changes which questions matter next.
2. Ask exactly one decision question per message and wait for the answer.
3. Give a recommended answer with the main reason and trade-off. State that the recommendation is not yet confirmed.
4. Use the answer to choose the next branch. Do not dump a questionnaire or pre-script every branch.
5. Investigate facts through the environment instead of asking the user. Decisions remain the user's.
6. Do not let missing repository context block a domain-level decision that can be discussed safely.

## Hold the Execution Gate

Until the user confirms shared understanding, do not implement, edit files, create documentation, start another execution workflow, commit, push, create or update a merge request, or delete anything.

## Finish Thinly

When no material branch remains, summarize only:

- **Confirmed decisions**
- **Constraints**
- **Out of scope**
- **Remaining unknowns**

Include only items explicitly confirmed in the conversation. Do not invent constraints or out-of-scope items; write `None confirmed` when necessary. End by asking the user to confirm the summary. Only after that confirmation may planning or implementation begin.

Core technique adapted from Matt Pocock's MIT-licensed `grilling` skill.
