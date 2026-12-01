# Weekly Reports and PDFs

Use this file when a user asks for a weekly report or a weekly PDF, including when a Codex Scheduled task invokes the skill.

## Per-user state

Create the following automatically in the user's local project directory on first use. Do not show it to the user or require manual edits.

```text
records/
├── monitoring-state.json
└── weekly-report-state.json
```

These files record the monitoring start time, reported item IDs, report versions, and run results. They are local runtime data and are never committed with the plugin.

## Period and timing

- Use `Australia/Sydney`, including daylight saving time.
- A full reporting week is Monday 00:00:00 through Sunday 23:59:59.
- If monitoring starts mid-week, the first report begins at the actual start time and ends that Sunday at 23:59:59. Do not present pre-start information as monitored during that period.
- All later reports use full calendar weeks.
- The Codex task prompt determines when to run and which completed reporting period to generate. If it does not specify a period, use the most recently completed calendar week.

## Content and PDF

- Include only official, verified Category A and Category B items published or materially updated during the reporting period, or previously published after the monitoring baseline and commencing during the reporting period. The official publication or update date must be after the monitoring baseline. Pre-baseline publications remain context only, even if their effective date falls within the reporting period.
- Default to English, unless the user requests another language. Title the report `Australian Migration Law & Policy — Weekly Brief` (Chinese: `澳大利亚移民法律与政策每周简报`). Show the reporting period, preparation date, coverage and a short assessment of the week's significance.
- Start with an `Executive summary`: up to 3–5 consequential eligible developments, ordered by practical urgency and labelled Urgent, High or Monitor as warranted. Summarize the change, affected area and any immediate action or deadline. Do not invent items to fill the list. If there are no eligible verified updates, say so.
- Present numbered substantive developments by legal or visa topic in descending order of practical importance. Cover Partner, bridging, employer-sponsored and skilled migration and relevant adjacent reforms when the verified evidence warrants it. Distinguish Category A policy/legal changes from Category B official process or service notices; never describe Category B as a legal change. Omit empty substantive sections rather than filling them with stale information.
- At the start of each substantive entry, show the status and effective date or deadline; where applicable identify the instrument, Federal Register identifier, registration/publication date and source. Use compact comparison tables when they clarify verified changes. Link directly to the official instrument, explanatory statement or other relevant primary source; do not leave placeholder citations or search-result references.
- Within each topic, present eligible new or newly effective developments first, material updates to previously reported items next, and brief upcoming dates or action reminders last. Each substantive item uses `What Changed`, `Client Impact`, and `Practical Action` (or clear equivalents in the requested language). Explain the verified change and cite its direct official source; identify affected cohorts, application stages and verified transitional arrangements, stating when these are unknown; give a concrete general practice action or say none is stated. Do not give individual eligibility or case-strategy advice.
- Label each substantive item with its status: new this week, effective this week, update to a previously reported item, or announced but not yet effective, as applicable. Separately distinguish effective, announced-not-effective and proposed; do not treat a proposal as law. Give publication/update and commencement dates separately, or say not stated. Identify an earlier announcement as such when an eligible item comes into effect this week; do not imply a new announcement.
- Consult prior report item IDs and records before drafting. Repeat a full entry only when it comes into effect during the period or for a material rule, effective-date, transition, official-version, service status, required action or deadline change; specify exactly what is new since the prior report. A previously reported item with no material change may appear only as a one-sentence, clearly labelled upcoming date or action reminder when useful; cite its official source and do not count it as a new change. Such reminders do not override the monitoring baseline or turn pre-baseline publications into report entries.
- Check relevant publicly available federal court judgments and ART decisions every week using the sources in `sources.md` and the workflow in `operations.md`. Select decisions published in the reporting period, subject to verifiable publication dates. Report only decisions relevant to migration that materially clarify a visa requirement, legislation, Ministerial Direction, procedural fairness, evidence, jurisdiction, review procedure, or another issue with a clear practical impact. Do not fill a quota. If no decision meets the criteria, say so; if a source could not be checked, disclose the limitation instead of claiming there were no relevant decisions.
- Place each selected case under its relevant visa or legal topic; use a general law and review topic for cross-cutting issues. Label it `court judgment` or `ART decision`, and give the case name, decision maker, decision date, and direct official reasons. Use `What Happened` for the issue and outcome, `Why It Matters` for the legal or procedural point and its limits, and `Practical Action` for a general practice check. Keep each concise; a complex decision may warrant separate analysis. Distinguish court judgments and ART decisions and their legal effect; do not generalize an individual outcome to every application.
- Verify the actual reasons before reporting, and identify any verified appeal, later decision or material procedural status. If access or status cannot be confirmed, say so and avoid unsupported conclusions. Record stable case identifiers and check previous reports: report a case in detail once, unless an appeal outcome, significant later decision or other material development warrants an update that states what changed. Case monitoring is separate from the Category A/B policy baseline and does not reclassify decisions as policy changes.
- Do not present inaccessible or unverified items as confirmed. If a limitation materially affects a finding, mention it briefly alongside that finding rather than adding a standalone search-scope or limitations section.
- Include an `ART and Federal Court developments` section covering material verified decisions or, when the relevant sources were checked and none met the reporting criteria, a concise qualified statement to that effect. Disclose sources that could not be checked; do not imply that a decision creates a new rule without verifying its reasons and effect.
- Add a concise `Categories with no further material changes verified` table for the core visa and policy areas actually checked, with the weekly finding and a general practice action. Make clear that this reflects sources reviewed, not an exhaustive certification. Do not use the table to imply that an unchecked category had no change or to present pre-baseline context as a new development.
- Finish with a `Monday practice action plan` table showing priority, general practice action and timing, followed by an `Overall assessment` of significance and implications. Adapt the action-plan heading if the brief is not prepared for Monday. State deadlines only when verified and do not create actions merely to fill the table. Retain direct official source links. Do not add a generic legal-advice disclaimer or a standalone search-scope and limitations section to the internal brief.
- Produce a PDF even if there is no verified eligible update. State `本周期未发现已核实的重大政策变化或重要官方操作公告` when both Category A and Category B are empty.
- Use `references/logo template.docx` and write the PDF to `outputs/weekly/` in the user's project directory. Create that directory if needed.
- Name reports `australia_migration_updates_weekly_YYYY-MM-DD_to_YYYY-MM-DD_v{version}.pdf`.
- Save the reporting range, item IDs, path, version, and visual-review outcome in the weekly state file.

## Codex Scheduled tasks

Codex Scheduled sets the cadence and calls `$australia-migration-watch`. The saved task prompt must state whether the run is a monitoring check or a weekly PDF run, the reporting period when needed, and whether to notify only for eligible immediate alerts. Use the local project directory rather than a separate worktree so the user's state persists across runs.
