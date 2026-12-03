# Legal case handoff v1

Use this Markdown contract in both standalone and orchestrated runs. A standalone outline or story must travel in one piece, with enough evidence for the next stage to use it in a fresh conversation. Keep the packet identifier, field labels, and IDs stable across languages. Write the content in the requested language.

## Common fields

Start each intermediate packet with `# Legal case outline v1` or `# Legal case story v1`, then supply the following fields and sections.

| Field | Content |
| --- | --- |
| Matter | A short, role-based label that distinguishes this matter, such as “the applicant’s extension request”. |
| Audience / Format / Duration / Language | Four labeled values. Carry supplied settings forward. A standalone outline may mark missing creative choices as unspecified. The default output language is Simplified Chinese. |
| Sources | Assign each supplied file a stable ID (`S1`, `S2`, …). Record its supplied filename or relative path, document type, and relevant limits such as unreadable pages. Use a relative path to distinguish identical filenames. |
| Claims | Give each material proposition an ID (`C1`, `C2`, …), its status, who asserted or decided it, and one or more source IDs with locators. Preserve distinctions such as allegation, submission, agreed fact, finding, rule applied, and order. For conflicting accounts, cite both with separate claim IDs and cross-reference the conflict. |
| Limits | State gaps, conflicts, redactions and limits on what the documents establish. Identify what remains open, including the outcome if applicable. |

A locator must let a reader find the passage in the supplied record. Prefer numbered paragraphs or printed pages. For unpaginated material use a heading, dated entry, timestamp, or another identifiable passage. Keep the original IDs when trimming a packet. Describe an unknown in Limits rather than assigning it an invented citation.

## Outline to story

After the common fields, include an **Outline** organized by material facts, procedural history, legal issues, the parties’ positions, reasoning, and disposition. Cite the claim IDs alongside each supported point. Mark reasoning or an outcome as unavailable when the record ends before a decision. Distinguish an interim order from a final determination.

## Story to script

Carry forward the common fields, including the full entries for every claim and source relied on and any limits that qualify them. Add a one-sentence **Takeaway**, a readable **Story**, and a **Beats** table with these columns.

| Beat ID | What happens in the story | Supporting claim IDs | Qualification to preserve |
| --- | --- | --- | --- |
| B1 | The applicant asks for more time. | C1 | The application records the request. The record does not give the decision. |

The row is illustrative. Each factual beat should resolve to the relevant claims and record passages. If a downstream user supplies an incomplete packet, recover missing information from accompanying materials where available or ask for the missing portion.

Use the existing Story and Beats fields to carry the decisive evidence and the recorded reasoning together. Link each part to its own supporting claim as needed. A single beat can take several spoken sentences.

## Final shooting script

Deliver one Markdown script with a title and a timed scene table. Include the opening hook in the first scene. Each row supplies a scene ID, time range, spoken words, visuals and on-screen text. Use continuous time ranges that fit the target duration. Apply role labels to audience-facing text and visuals.

Finish with off-camera **Production notes**. For each factual scene, give the beat and claim IDs, the source filename and locator, and any qualification the editor needs. A complete example is `Scene 1 → B1 → C1 → S1 (application.pdf, ¶4), request only`. Include support for factual titles or hooks in the corresponding scene note. The notes must work even when the recipient has only the script and the original files.
