# Monitoring Operations

Use this file for monitoring runs and periodic reports. One-off policy questions do not need persistent state. The Codex task controls whether and when this workflow runs; this file does not prescribe a cadence.

## Run sequence

1. Read `records/monitoring-state.json` in the user's project directory. If it does not exist, set the baseline to the current Sydney timestamp, record the current official-source state, and send no alerts.
2. Check the Immigration and citizenship news archive for newly published articles, then relevant federal sources, state and territory nomination sources, and assessing-authority and English-rule sources.
3. Open each potentially relevant news article and classify it A, B or C under `SKILL.md`. Compare official publication/update dates, prior verified facts, and sent alerts. Only items with an official displayed date after the baseline are candidates for new-update reporting. A changed timestamp or layout is not evidence of a policy change.
4. Verify, classify, and report eligible Category A and B items. Items published before the baseline are context only, including when first discovered later or when their effective date falls after monitoring begins. Record source failures; never treat a failed fetch as no change.
5. For each weekly report, also check the court and ART decision sources listed in `sources.md` for relevant decisions published in the reporting period. Record the date of decision and the publication date separately where available; when publication date is unavailable, disclose the uncertainty and do not claim the decision was newly published that week. Screen and verify selected decisions under `weekly-report.md`, compare prior reported case IDs, and record the sources checked and access limitations. This case check is separate from Category A/B alert monitoring and does not change its baseline rules.

## State requirements

The state file is the single baseline and deduplication record for that user and project. Different users must not share it. Store the baseline timestamp, official URLs, displayed publication/update dates, category (A, B or C), affected cohort, effective date/deadline, required action, verified summaries, access failures, and alert IDs; never store personal application data.

Use a stable alert ID based on the category, topic, visa/state or cohort, and effective date or deadline. Preserve history when an item is revised; add a new status instead of overwriting the prior alert. Mark a Category C article as reviewed so it is not repeatedly reassessed, but do not add it to alert output.

## Limits

- A before/after claim needs both an official current source and reliable prior evidence; this requirement applies to Category A. For Category B, report the confirmed operational change without calling it a rule change.
- Treat consultation papers, budgets, and media as proposed or leads until an implementing official source exists.
- Explain state and federal rules separately when their scopes differ.
- After three consecutive failed checks of a core source, disclose the limitation in the next eligible report. Treat the Immigration and citizenship news archive as a core source.
- Use `Australia/Sydney` for all timestamps. Keep publication and effective dates separate.
- `records/` is per-user runtime data and must not be committed with the skill.
