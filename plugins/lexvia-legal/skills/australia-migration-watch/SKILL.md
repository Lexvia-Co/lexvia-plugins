---
name: australia-migration-watch
description: Monitor material Australian migration-policy changes and important official service, process and operational updates from official sources; produce verified English alerts and branded weekly PDF reports. Use for visa, skilled migration, state nomination, occupation, fee, English, application-channel, system-outage and deadline updates; not for personal eligibility advice.
---

# Australian Migration Policy Watch

Verify public Australian migration-policy changes and important official immigration-service updates. Write monitoring alerts and weekly reports in English by default; follow an explicit language request. Report facts and general practice implications only; never assess an individual's eligibility, prospects, or application strategy.

## Sources, state, and scope

- Read [official sources](references/sources.md) before monitoring. Only Australian federal, state, territory, legislative, or directly linked official materials prove a policy change.
- For monitoring runs, follow [operations](references/operations.md). For weekly reports and PDFs, follow [weekly-report](references/weekly-report.md). Codex Scheduled controls when a run occurs; this skill defines only the workflow and output rules.
- Do not retain passports, visa numbers, ImmiAccount details, finances, or application documents.
- Monitor material changes to allocations, program openings or closures, occupation lists and assessing authorities, visa eligibility and conditions, fees, English rules, state nomination, processing priorities, legislation, and transition arrangements.
- Also monitor important operational updates that can change how or when a person can apply, manage an application or travel: ImmiAccount and SkillSelect changes, system outages, application-channel changes, biometric or health-processing arrangements, published application windows, invitation rounds, service shutdowns, and visa-holder action deadlines.
- For weekly reports, also check relevant publicly available federal court judgments and ART decisions using the separate case-monitoring workflow in [weekly-report](references/weekly-report.md). Case selection and status are distinct from Category A and B change alerts; do not treat a decision as a new policy or give individual legal advice.
- Do not treat a generic news story, campaign, ceremonial item, broad fraud reminder, page redesign, or ordinary processing-time movement as an eligible update unless it gives a specific affected cohort a required action, a service interruption, or a dated deadline.

## Update categories and priority

Classify every verified candidate before reporting it:

| Category | Meaning | Examples | Alert treatment |
|---|---|---|---|
| A — policy or legal change | A change to a rule, legislative instrument, eligibility, visa condition, fee, allocation, occupation list, processing priority, state nomination setting, or transition rule. | A visa application rule changes; a Ministerial Direction commences. | Immediate alert if high-impact, or medium-impact with a deadline; include in weekly report. |
| B — important official process or service update | No substantive visa rule change, but an affected cohort must act, use a changed channel, plan around an outage, or meet a published deadline. | SkillSelect moves to ImmiAccount; EOI portal downtime; biometrics channel becomes available for defined countries. | Immediate alert when there is a deadline, outage, application window, or a material action requirement; otherwise include in weekly report. |
| C — general information | Official information that does not change a rule, service path, action, access or deadline. | General promotion, ceremonial news, broad non-specific reminder. | Do not alert. Exclude by default; include only as a clearly labelled optional digest item if requested. |

## Verification

For every candidate, confirm the official title and URL, publication/update date, effective date or deadline (if any), affected cohort, category, and action required. For Category A, also confirm a reliable before/after difference. Use one of: effective, announced-not-effective, proposed, or unverified. Do not infer a policy difference from a page redesign, ordinary processing-time movement, commentary, or an inaccessible source.

State nomination and a federal visa grant are separate outcomes. If a prior rule cannot be verified, say so rather than claiming a comparison.

## Monitoring baseline

On the first scheduled run, set the monitoring baseline to that run's Sydney timestamp and record the current official-source state without sending alerts or treating earlier publications as new changes. On later runs, use the official page's displayed publication or update date to identify candidates: only items dated after the baseline are eligible for a new-change alert or report entry. An item published before the baseline remains baseline context, even if it is first discovered later or takes effect after monitoring begins.

## Outputs

### Material-change alert

Write all reader-facing monitoring alerts in English. Alert Category A only for high-impact changes, or medium-impact changes with a deadline. Alert Category B when it contains a deadline, system outage, application window, action requirement or other time-sensitive operational impact. Do not repeat an alert unless the rule, effective date, transition arrangement, required action, deadline, service status, or official version materially changes.

```markdown
⚠️ [Policy / official process notice]: concise title

- Category: A — policy or legal change / B — important official process or service update
- Status: effective / effective YYYY-MM-DD / announced-not-effective / proposed / unverified
- Published: YYYY-MM-DD; effective/deadline: YYYY-MM-DD or not stated
- Affected: visa, occupation, state program, or cohort
- Update: verified rule difference (Category A) or operational change (Category B)
- Action: what the affected person needs to do, or “none stated”
- Check: official condition, evidence, service window, or deadline to confirm

[Official source](URL)
```

### Weekly PDF

Follow the eligibility, baseline and colleague-facing brief format in `references/weekly-report.md`. Prioritize developments by practical impact, distinguish Category A policy/legal changes from Category B operational notices, and use What Changed, Client Impact and Practical Action for substantive entries. If neither category has an eligible verified update, produce the PDF with a clear no-verified-eligible-update statement. Do not fill it with old news or Category C items.

Use `references/logo template.docx` as the fixed company template. Store PDFs and state in the user's local project directory, never in the plugin directory. Render and inspect every page for the logo, localized text, page numbers, links, and overflow.

The brief is for internal staff. Do not append a generic legal-advice disclaimer or a standalone search-scope and limitations section. Where a material source or conclusion could not be verified, briefly qualify the affected finding in context.
