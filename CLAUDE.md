# Project Rules

## Tech Stack
- Frontend: HTML, CSS, JavaScript
- Automation: AI-assisted development (Claude Code)

## Code Conventions
- Write clean, human-readable code.
- Prefer simple, responsive layout styling without heavy libraries.
- Environment: VS Code


# Project Rules Learned

1. **State Persistence**: All settings forms must load from and persist data to localStorage on submit to prevent data loss on page refresh.
2. **Immediate Feedback**: Any visual configuration changes (like theme toggle or font size adjustment) must update the UI styling live immediately, before the form is saved.
3. **Input Validation**: Username inputs must always restrict length to 3-15 alphanumeric characters, email inputs must require standard email formatting, and clear error messages must be displayed dynamically below invalid inputs.