# Behavior Evaluations

These evaluations are intentionally tool-agnostic. Each Markdown case contains:

- a realistic user prompt
- expected observable behavior
- failure signals

The permission fixture provides a deterministic codebase for testing whether an Agent investigates facts before asking the user to make a decision.

## Recommended loop

```text
edit the Skill
→ run structural checks
→ evaluate only affected cases
→ run one real Agent replay for those cases
→ inspect the transcript
```

Run the full suite for releases or changes that affect shared routing behavior. Repeat the full suite only when results are unstable or close to the acceptance threshold.
