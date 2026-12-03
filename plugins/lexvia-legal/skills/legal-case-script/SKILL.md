---
name: legal-case-script
description: Turn a sourced legal case story into a timed short-video shooting script. Standalone use requires an explicit request by skill name.
---

# Legal case shooting script

Run standalone when the user explicitly names `$legal-case-script`, or as the final stage of the `legal-case-to-script` workflow.

## Read the story and production settings

Load the [shared handoff](../legal-case-to-script/references/handoff.md). Use the story packet's ordered beats, qualifications, claim IDs and source locations as the record for the script. A standalone run can use a pasted packet or a saved one. Resolve a missing reference from the supplied material, or omit the detail if the story remains accurate. If the gap prevents a faithful script, ask for the specific missing passage.

Use the audience, format and target duration already given by the user or carried in the handoff. Ask once for any missing settings together. Use Simplified Chinese unless the user specifies a different output language.

## Write for the camera

1. Pick one question the story actually answers. Open with a short hook that a speaker can deliver in roughly three seconds. A disputed event can open as an attributed allegation or a question. Its wording must leave the dispute open.
2. Give each scene a job. Move from the opening question through the material events and reasoning to the documented outcome or current procedural position. Adapt the delivery to the audience and format. Cut secondary beats to fit the runtime while preserving any qualification needed to understand the result.
3. Write the words people will hear. Use short, speakable lines. Refer to people by their roles throughout the title, narration, captions and visual directions. Attribute statements to the party or court that made them. Use quotation marks for verified wording only. For visuals, suggest a neutral graphic, timeline, or redacted document detail where it helps. Mark an illustrative shot as such and avoid staging undocumented conduct as a recorded event.
4. Read the narration at a plausible pace for the requested language and delivery, including pauses. Adjust the text so the final timecode matches the target. Check the hook, captions, and visuals against the same evidence as the narration.

Give the decisive beat enough spoken time to explain the competing accounts, the specific evidence, what the decision-maker made of it, and what followed. For a short runtime, cut secondary dates and repeated setup first. With more time, develop a material counterargument or consequence supported by the packet. If the matter is unresolved, explain precisely what the available evidence leaves open. See the [worked Chinese narration](references/narration.md).

Read only the spoken column before delivery. Could a listener explain what was at stake, why the decisive detail mattered and what happened next? Move any essential explanation from captions or notes into the spoken lines, then recheck attribution and timing. Check concrete details introduced while rewriting, including who authored a document and any amounts repeated in the closing scene, against that scene’s cited passages. When the record contains no ruling, phrase the ending so it leaves open whether a ruling exists.

## Deliver the script

Return one Markdown shooting script with a title, production settings and timed scenes. For each scene give its time range, spoken line, picture or action, and on-screen text. Include the hook in the first scene. Give the closing line a concrete takeaway supported by this case. Use the handoff's delivery convention for the final artifact.

End with production source notes. For every factual scene, list the story beat IDs, claim IDs, and the corresponding source IDs with the filenames and locators from the packet. Keep those notes outside spoken lines and subtitles. A reader with only this script and the original case files must be able to check every material statement. Preserve the packet's redactions, allegations, disputes and gaps throughout.

## Attribution

The script workflow draws on `short-video-script-skill` v0.1.2 by qiuxiaopeng, which declares the [MIT license](LICENSE). [Upstream skill](https://github.com/ShortVideo-AI/short-video-script-skill/blob/5b42b3bfb5199483a90614070b374c23758e7807/SKILL.md) · [Upstream output contract](https://github.com/ShortVideo-AI/short-video-script-skill/blob/5b42b3bfb5199483a90614070b374c23758e7807/prompts/00_common/03_output_contract.md)
