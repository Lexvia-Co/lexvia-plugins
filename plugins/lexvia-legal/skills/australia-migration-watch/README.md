# Australian Migration Updates Watch

This skill monitors Australian government sources for material migration policy changes and important immigration service or process announcements. It distinguishes policy changes from operational notices, verifies findings against official sources, and produces English monitoring alerts. Weekly reports can be produced in the language requested by the user.

## Use

Read [SKILL.md](SKILL.md) and its linked references, then ask Codex to run a monitoring check. A scheduled task can invoke the skill at the desired frequency and should use the same local project directory on each run so that its baseline and deduplication state persist.

Example instruction:

> Run the migration updates monitoring workflow in this project. Check official sources and report qualifying changes in English, following SKILL.md.

To make this folder available as a discoverable Codex skill, install it using the skill installation method supported by your Codex environment. The project folder itself contains the instructions and references; scheduling is configured separately.

## Project files

- `SKILL.md` defines the monitoring and alert rules.
- `references/` contains source, operations and weekly-report instructions, plus the report template.
- `records/` stores local monitoring and report state.
- `outputs/` contains generated reports, and `tmp/` contains temporary build files.

The last three directories are excluded from Git because they contain local state or generated files. The report template in `references/` is included; confirm that you have permission to share its brand assets before publishing a public repository.

This project provides public information, not migration or legal advice. Refer to the official source and individual circumstances.
