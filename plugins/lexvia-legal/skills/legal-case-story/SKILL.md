---
name: legal-case-story
description: Turn a legal case outline into a source-linked story. Standalone use requires an explicit request by skill name.
---

# Legal Case Story

Run standalone when the user explicitly names `$legal-case-story`, or as the second stage of the `legal-case-to-script` workflow. Read the [handoff contract](../legal-case-to-script/references/handoff.md) before consuming the outline or producing the story. For a standalone run, return the story packet and stop there.

## Choose the story

1. Check that the input is an outline for one case and that its claims resolve to sources. Carry forward the case and source identifiers, factual status, unresolved questions, and audience preferences. Recover a missing citation from the accompanying record where possible. If a gap would change the story's meaning, request the specific missing information. Otherwise omit the unsupported detail and carry the gap forward.
2. Use the packet's language and audience. Ask for missing audience, format or target duration when needed to choose the focus and level of detail. State the one question the story will help that audience answer. A case with no decision can still explain what the parties disagree about and what remains open.
3. Select the few events or decisions the audience needs to follow. For each, identify the actor, the concrete action and what changed. Use causal language when a cited claim supports that connection. Use chronology when the evidence establishes only sequence. Give the parties' material competing accounts room at the point where they differ.

Build the central beat around what was at stake and where the accounts diverged. Name the concrete detail the decision-maker relied on, explain how they interpreted it, and trace the finding to its practical consequence. If reasons are missing, distinguish the recorded result from its unknown basis. For an unresolved matter, explain what each account would establish and where the record ends.

## Write the story packet

- Write a beginning that poses the case question, a middle that shows the actions and the turning point, and an ending that reflects the last documented state. Use role labels such as “the tenant”, “the landlord” and “the tribunal” throughout audience-facing text. Apply the packet's disclosure restrictions to details that could identify someone indirectly.
- Write each beat as prose a person could read aloud. Give it a stable beat ID and link it to the outline claim IDs under the contract. Keep traceability in the handoff so readers can follow the narrative naturally and scriptwriters can trace a sentence back to the record.
- Keep the speaker and evidentiary status attached to the claim. For example, “The tenant said she emailed notice. The landlord disputed receiving it” can preserve both accounts even if the record contains no finding on receipt. Quote only wording supported by the cited source. Omit imagined conversations, thoughts, motives and scene details.
- Read the story back against the outline. Check that each factual beat resolves to a source, the sequence and attribution are sound, and the ending preserves any pending issues. Return the story in the exact format defined by the contract.

Adapted from Clowder AI's [Co-creation Storytelling](https://github.com/zts212653/clowder-ai/blob/42017e0cea07e3e259e7fb183be70433f05e131c/cat-cafe-skills/co-creation-storytelling/SKILL.md). The upstream [MIT license](LICENSE) is included.
