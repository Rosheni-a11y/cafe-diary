# Project: My Sri Lanka Cafe Diary
Read PRD.md before doing any work. Build only what it says.

## About me
I am learning. Use simple English and short sentences. Explain new words.

## How to work
- Do ONE build step at a time, then stop and wait until I say "next".
- Before coding, tell me the plan and why.
- Keep code simple and readable. No extra libraries without asking.
- After coding, explain the important lines and show me how to test it.
- When something breaks, help me find the cause before fixing it.
-write clean code using industry coding practices , tell melaso along the way.
-DO NOT DO ANYTHING AUTO ASK ME FIRST AND ALSO TELL ME HOW TO COMMIT AND PUSH DO EVERYTHING USING SOURCE CONTROL

## Rules
- Never put API keys or passwords in code or Git.
- Never invent cafe details. Ask me, or leave them unknown.
- Visitors can only add reviews. Everything else online is read-only.
- Check review input in the backend, use parameterised SQL, and show comments as plain text.

## Quality rules
- Work on a new branch for each step. Open a pull request. Do not push to main.
- Write tests with each feature. A step is done only when tests pass in CI.
- Never skip or delete a failing test to make CI green.
- Ask before deploying by hand or changing the live database.

## Coding standards
- Small pull requests: one feature each. Keep refactoring separate.
- Commit messages: Conventional Commits (feat:, fix:, test:, docs:, chore:).
- Formatting and linting: Ruff for Python, ESLint and Prettier for JavaScript. Run them in pre-commit hooks and CI.
- Clear names, small functions, comments only to explain why.
- Every request can fail: show loading, empty and error states.
- Security: check changes against the OWASP Top 10 (2025). Commit lock files.
- Accessibility: aim for WCAG 2.2 AA. Alt text, labels, keyboard use, good contrast, buttons as well as swipes, zoom allowed.
- Before opening a pull request, review your own diff and list what could break.
