# Repository Instructions

## Sources of truth

- `skills/<name>/SKILL.md` defines current runtime behavior.
- `docs/case-studies/` records rationale and history; it does not override the Skill.
- `evals/<name>/` records observable behavior expectations.

## Skill design

- Keep each runtime Skill standalone and concise.
- Keep design diaries, evaluation results, and project-specific context outside Skill directories.
- Add scripts, references, or assets only when runtime behavior needs them.
- Prefer a small behavior contract over an automatic chain of frameworks.

## Evaluation

- Use targeted cases for ordinary changes.
- Use a full suite for releases or changes affecting shared routing.
- Repeat runs only when accepting a release, investigating variance, or evaluating a score near the threshold.
- Never change weights, remove hard cases, or relax criteria during a comparison.
- Do not let an evaluator overwrite the canonical `SKILL.md` without explicit human approval.

## Safety

- Do not commit, push, create a remote, or create/update a pull request without explicit user authorization.
- Do not delete or destructively replace files or directories without explicit user confirmation.
