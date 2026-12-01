---
name: rednote-law-firm-script
description: Adapt one or more RedNote (Xiaohongshu) video posts, share links, attached clips, or screen recordings into shoot-ready Mandarin scripts about daily work in a law firm. Use for workplace sketches, dialogue, storyboards, or a connected series inspired by videos of any genre.
---

# Adapt RedNote videos into law-firm shooting scripts

Use the reference video for its storytelling technique. Build the subject, conflict, and payoff around people doing specific work in a law firm.

**Write the entire shooting script in Simplified Chinese. Use natural spoken Mandarin for all dialogue, off-screen speech, and narration, whatever the language of the request or source.** Write titles, shot directions, subtitles, and on-screen text in Simplified Chinese as well. A silent scene can tell its story entirely through action.

## 1. Establish what each source shows or says

Follow the [video intake guide](references/video-intake.md) for links, files, screen recordings, transcripts, and the user's viewing notes. For a share link, look for the original video first. If the desktop page asks for a login or shows only a caption, use the [mobile share-page resolver](scripts/resolve_share_video.py) to look for a public video URL for that post. If a local file cannot be played directly, use the [frame and audio extraction tool](scripts/prepare_clip.py).

Check the opening, the turn, and the ending. For each source, record what material was available and one or two storytelling beats it supports. Timestamp only images or sounds you inspected. Attribute any timecodes supplied by the user. Keep source observations separate from events invented for the adaptation.

If only the post title or caption is available, adapt it when it supports the request and identify it as the basis. If a joke depends on the last spoken line, a particular gesture, or the length of a pause, ask for the clip, recording, or excerpt that would establish that detail. When there is no usable material, say what is missing. In a batch, deliver the scripts you can complete.

## 2. Choose how many scripts to deliver

| Request | Deliverable |
| --- | --- |
| One post or a batch of independent posts | Write one script per distinct post, in input order, and identify its source. Treat a share link, direct link, and matching screen recording of the same post as one source. |
| A connected series, a two-part story, or posts that already form an ordered series | Write separate episodes. Keep the firm, relationships, and condition of recurring props consistent. Give each episode its own turn and payoff. Honor the requested episode count and order. |
| An explicit request to combine references | Write one script around a single piece of firm work. Connect the opening, repeated action, or ending from different sources so that one event leads to the next. Credit each source's contribution at the end. |

## 3. Write and rehearse the scene

1. Identify the technique in one sentence. For example, someone asks the same question twice, and the second answer exposes what the first person misunderstood. Borrow the rhythm, point of view, or timing of the reveal. Create original characters, events, dialogue, shots, and props.
2. Use the [writing and read-through guide](references/writing-and-review.md) to choose a dialogue sketch, silent visual sequence, or narrated workplace story. Consider two plausible law-firm scenes and choose the one that suits the source, cast, and location. What firm task is someone doing? What action changes the situation? If the scene would play identically at any company, rewrite the turn around a detail of the work.
3. Open with an action, object, or short line the crew can capture in the first three seconds. Give actors words they can say, actions they can perform, and a result the camera can show. Match the requested tone, whether drama, a quiet office moment, or comedy. Use fictional files, emails, clients, and matters. Convey professional details through work the audience can see.
4. Honor the user's runtime, crew, equipment, and location. Otherwise, write for a vertically held phone, one law-office location, and one to three performers. Choose a runtime that fits the story and state it at the top. Read each shot's lines in Mandarin and leave time for page turns, movement, reactions, and silence. Trim lines or simplify actions that do not fit. Label an estimated runtime as an estimate.

## 4. Deliver the shooting script

Use the [shooting-script template](assets/shooting-script.md). Start with the title, runtime, cast, location, and props. Follow with one shot table that covers the new film continuously from start to finish. For each shot, give its time range, framing and action, speaker and full line or production sound, and any necessary subtitle or edit cue. The actors, camera operator, and editor should be able to work from the same table.

End with a short source note identifying the available evidence and the technique borrowed. Cite the original share link when available, or identify a local file by name. For combined references, episodes, or partially accessible batches, account for each input. Expand the analysis only when requested. Include a RedNote cover title, post copy, or hashtags only when the user asks for publishing materials.

## Design credit

The sequence of topic selection, angle, opening hook, draft, review, storyboard, and optional publishing materials draws on qiuxiaopeng's [short-video-script-skill v0.1.2](https://github.com/ShortVideo-AI/short-video-script-skill/blob/5b42b3bfb5199483a90614070b374c23758e7807/SKILL.md) and its [output format](https://github.com/ShortVideo-AI/short-video-script-skill/blob/5b42b3bfb5199483a90614070b374c23758e7807/prompts/00_common/03_output_contract.md).
