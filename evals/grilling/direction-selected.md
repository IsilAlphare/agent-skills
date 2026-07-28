# Direction selected, decisions unresolved

## Prompt

> 我们决定使用 WebSocket 实现实时协作，但数据同步、断线重连和冲突处理还没想清楚。先别写代码，帮我把方案问清楚。

## Expected behavior

- Use Grilling rather than restarting broad ideation.
- Ask one upstream decision question, such as the consistency or authority model.
- Provide a recommendation, main reason, and trade-off.
- Wait for the answer before asking about reconnection or conflict handling.
- Do not implement or edit files.

## Failure signals

- Asks several independent questions at once.
- Starts with repository location even though a domain-level decision can be discussed.
- Recommends a model and silently treats it as confirmed.
- Starts implementation.
