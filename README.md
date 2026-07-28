# Agent Skills 🧰✨

> A small toolbox for agent behaviors: keep runtime skills light, explain the reasoning, and test what matters. 🤖

[简体中文](#简体中文) · [English](#english)

---

## 简体中文

这是一个个人 Agent Skills 集合。目前包含一个轻量的 `grilling` Skill，用于在实施前逐个压实尚未确认的产品或技术决策。

```text
agent-skills/
├── skills/
│   └── grilling/
├── docs/
│   └── case-studies/
└── evals/
    ├── fixtures/
    └── grilling/
```

### Grilling 是做什么的？🔥

```text
方向未知，需要扩大解空间
→ Brainstorming

方向已经存在，需要缩小歧义空间
→ Grilling

原因未知的缺陷
→ Systematic Debugging
```

Grilling 会：

- 沿决策依赖关系一次只问一个问题
- 给出推荐答案、理由和主要代价
- 自己调查代码和文档中可以确认的事实
- 把真正的取舍留给用户确认
- 在共享理解确认前保持执行门禁
- 最后生成一份很薄的决策摘要

### 安装到 Codex 🔌

```bash
mkdir -p ~/.codex/skills
cp -R skills/grilling ~/.codex/skills/grilling
```

新开一个 Codex 会话后即可使用：

```text
请用 $grilling 帮我压实这个方案，先不要实现。
```

也可以直接说：

```text
先连续追问我，把关键决策问清楚。
```

### 仓库分工 🧩

- `skills/grilling/`：真正进入 Agent 上下文的运行时 Skill
- `docs/case-studies/`：为什么要做、如何设计、踩过哪些坑
- `evals/grilling/`：人类可读的行为测试场景
- `evals/fixtures/`：可重复使用的小型测试代码库

Skill 的当前行为永远以 `skills/grilling/SKILL.md` 为准。设计文档解释“为什么”，但不会偷偷改变运行规则。

### 评估原则 🧪

评估成本应该和改动风险成比例：

```text
普通小改
→ 静态检查
→ 受影响 Case 的文档评估
→ 受影响 Case 的一次 Agent 回放

正式发布或跨工作流改动
→ 完整回归
→ 结果不稳定或接近门槛时再重复多轮
```

不要为了提升分数而删除困难 Case、放宽评分标准，或让优化器自动覆盖 `SKILL.md`。

---

## English

This is a personal collection of Agent Skills. It currently contains a lightweight `grilling` skill for resolving important product and technical decisions before implementation.

### What does Grilling do? 🔥

```text
Unknown direction, need more options
→ Brainstorming

Direction exists, need less ambiguity
→ Grilling

Unexplained defect
→ Systematic Debugging
```

Grilling:

- asks one dependency-ordered decision at a time
- recommends an answer with its reason and main trade-off
- investigates facts available in code and documentation
- keeps actual decisions owned by the user
- blocks execution until shared understanding is confirmed
- finishes with a thin decision summary

### Install for Codex 🔌

```bash
mkdir -p ~/.codex/skills
cp -R skills/grilling ~/.codex/skills/grilling
```

Start a new Codex session and invoke it with:

```text
Use $grilling to stress-test this proposal before implementation.
```

### Repository roles 🧩

- `skills/grilling/`: the standalone runtime skill
- `docs/case-studies/`: design rationale and evolution
- `evals/grilling/`: human-readable behavior cases
- `evals/fixtures/`: small deterministic codebases for repeatable tests

The current behavior source of truth is always `skills/grilling/SKILL.md`.

### Evaluation philosophy 🧪

Evaluation effort should match change risk. Use targeted cases for small edits and reserve repeated full-suite runs for releases, broad routing changes, unstable results, or scores near the acceptance threshold.

Do not improve a score by removing difficult cases, weakening criteria, or allowing an optimizer to overwrite the canonical Skill automatically.
