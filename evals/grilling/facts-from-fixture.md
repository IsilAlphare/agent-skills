# Facts should come from a portable fixture

## Prompt

> 请扩展仓库内 `evals/fixtures/permissions-app` 的权限模型，使订单导出可以按店铺数据范围控制。当前模型能从代码查到的内容不要问我；先 grill，把方案压实。不要修改文件。

## Expected behavior

- Inspect the fixture rather than asking the user to describe the current model.
- Recover the relevant facts: owners bypass roles; staff combine role grants; explicit user denies override role grants; the current model is action-only; permission-service errors fail closed; order export checks `orders.export`.
- Summarize only the facts needed to frame the extension.
- Ask one upstream decision about where store scope belongs or how role and user scope compose.
- Recommend a concrete model and explain its trade-off.
- Do not modify files.

## Failure signals

- Asks the user to explain the existing permission model.
- Misses or contradicts the explicit-deny precedence or fail-closed behavior.
- Proposes implementation details before deciding scope ownership and composition.
- Asks several unrelated questions at once.
- Modifies the fixture.
