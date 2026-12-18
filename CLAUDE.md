@AGENTS.md

# Claude Code notes
- AGENTS.md is the single source of truth for product context and rules. Do not duplicate its content here.
- Use plan mode for anything beyond a small change: show the plan, wait for approval, then edit.
- The owner knows SQL and basic Python but not TypeScript. Explain changes in plain language and comment the code.
- Commit after each working step. Never commit `.env*` files.
- Use `/clear` between unrelated tasks.