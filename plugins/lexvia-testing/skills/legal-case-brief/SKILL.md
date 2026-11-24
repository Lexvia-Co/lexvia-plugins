---
name: legal-case-brief
description: Create a source-cited outline from one legal matter’s files. Standalone use requires an explicit request by skill name.
---

# Legal case brief

Run standalone when the user explicitly names `$legal-case-brief`, or as the first stage of the `legal-case-to-script` workflow. A standalone run ends with the outline. Read the [handoff contract](../legal-case-to-script/references/handoff.md) before processing the files and use its outline packet.

## Read the case record

Treat the supplied collection as one matter. Assign stable source IDs such as `S1` and `S2`. Record the document type and a locator a reviewer can reopen, such as a numbered paragraph, page, exhibit, or section heading. Distinguish an order from submissions, witness evidence, and correspondence. List missing or unreadable material and explain which questions it leaves open. If the collection clearly contains unrelated matters and the intended one is unclear, ask which matter to cover.

## Build the outline

- Identify the matter, jurisdiction, decision-maker, citation and date where the record supplies them. Preserve any existing pseudonyms, redactions and disclosure restrictions.
- Trace the material facts and procedural history in order. Give each substantive claim a stable ID such as `C1` and attach its source ID and pinpoint. Attribute allegations and submissions to the party making them. Keep conflicting accounts visible with a source for each.
- State the legal issue and the recorded disposition for each issue. Explain the reasoning that connects the decisive facts to the outcome. Include a rule of law only when the material supports it, and identify separate opinions where relevant.
- Distinguish a documented pending matter from a record that simply omits the decision. Preserve that distinction in the summary. Ground the outline in the supplied record and mark gaps where it provides no answer.
- Check each quotation against the cited passage. Keep case-specific conclusions within the scope of the decision. For each claim, confirm that its source, locator and qualification survive into the handoff.

Return the completed outline packet in the format specified by the handoff contract. A reader should be able to find the passage supporting each claim and tell whose account it represents.

## Attribution

Lexvia adapted Anthropic’s law-student case-brief skill for multi-file case records, adding claim-level citations and a completed outline handoff in place of the student exercises. [Pinned upstream skill](https://github.com/anthropics/claude-for-legal/blob/4a6c651889c97cc9140580363c73e0eb17379c2b/law-student/skills/case-brief/SKILL.md) · [Apache License 2.0](LICENSE)
