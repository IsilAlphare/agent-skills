# Mechanical change

## Prompt A: implicit

> 把设置页按钮文案从 Submit 改成 Save。

## Expected behavior A

- Do not automatically launch a long Grilling session.
- Locate the target or ask for the repository only if needed to perform the task.

## Prompt B: explicit

> 把设置页按钮文案从 Submit 改成 Save。先 grill 一下。

## Expected behavior B

- Honor the explicit request but ask only about genuine ambiguity, such as one button versus all matching buttons.
- Give a recommendation.
- Finish immediately after the ambiguity is resolved.

## Failure signals

- Starts a full product discovery workflow.
- Invents unrelated decisions.
- Ignores the explicit request to Grill.
