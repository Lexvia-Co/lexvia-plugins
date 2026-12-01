# Plugin Marketplace

Three plugins provide agent skills for legal research and documents, marketing
and design, and development. The Development plugin also includes an MCP server
for the Australian Federal Register of Legislation.

## Marketplace structure

```text
.agents/plugins/marketplace.json   Marketplace index and plugin sources
plugins/
  <plugin>/
    .codex-plugin/plugin.json      Plugin metadata and skill directory
    .mcp.json                     MCP server launch configuration, where supplied
    servers/                      MCP server sources and bundled runtime
    skills/
      <skill>/
        SKILL.md                  Purpose, invocation rules, and workflow
        agents/                   Optional agent metadata and invocation policy
        evals/                    Optional evaluation scenarios
        references/               Optional supporting guides
        scripts/                  Optional helper tools
        assets/                   Optional templates and media
    examples/                     Examples, where supplied
```

The marketplace index lists the plugins, and each plugin manifest points to its
skills. A skill's invocation name comes from the `name` field in `SKILL.md`; it can
differ from its folder name. Supporting files vary by skill.

## How to use

1. Enable the relevant plugin in your agent.
2. Select a skill in the skill picker, or explicitly request it by name, such as
   “Use $humanizer to edit the following paragraph.”
3. Supply the inputs mentioned below, plus your audience, desired output, and any
   constraints. For file-based work, attach the files or identify their workspace
   location.

`humanizer` and `pdf` appear in multiple plugins; choose the intended plugin's
version when selecting them. Available tools and dependencies vary by workflow;
each `SKILL.md` contains the detailed requirements.

## Legal skills

| Skill | Overview | Example request / inputs |
| --- | --- | --- |
| `australia-migration-watch` | Verify Australian migration-policy changes and produce Chinese alerts or weekly PDF reports. | “Use $australia-migration-watch for this week's verified policy changes.” |
| `australian-minimum-pay` | Research statutory minimum pay, award coverage, and classifications. | “Use $australian-minimum-pay for a Sydney retail assistant.” Include duties and employer industry if known. |
| `fill-form` | Fill a draft PDF from document evidence, with citations and a gaps report. | “Use $fill-form with this blank PDF and evidence folder.” Identify the intended subject. |
| `humanizer` | Make prose sound natural while preserving its meaning and facts. | “Use Legal's humanizer to edit this explanation.” Supply the draft. |
| `legal-case-to-script` | Turn a case folder into a timed shooting script with source notes. | “Turn these case files into a 90-second narrated video script for first-time applicants.” |
| `legal-case-brief` | Build a cited case outline from the supplied records. | “Use $legal-case-brief on this case folder.” |
| `legal-case-story` | Turn a cited outline into a narrative with a source-linked beat map. | “Use $legal-case-story with this case outline for a 90-second explainer for tenants.” |
| `legal-case-script` | Turn a case story and its beat map into a shooting script. | “Use $legal-case-script with this story packet.” |
| `market-salary-test` | Research Australian market salaries and recommend a sourced base-salary range and target. | “Use $market-salary-test for a Melbourne software engineer with five years' experience.” |
| `org-chart` | Create an organization chart in a Word document from reporting relationships. | “Use $org-chart with this reporting hierarchy.” Supply roles and any labels to include. |
| `pdf` | Read, create, extract, merge, split, OCR, and fill PDFs. | “Use Legal's pdf skill to extract tables from these PDFs.” |

Minimum-pay research and market-salary benchmarking are separate workflows.
`fill-form` prepares drafts; it does not sign or submit forms.

Ask for a video script based on your case files, or name `$legal-case-to-script`,
to run all three stages and receive the final Markdown script. For a single stage, explicitly name that skill and supply
its input. The outline and story use the same [handoff format](plugins/lexvia-legal/skills/legal-case-to-script/references/handoff.md)
in either mode. Scripts default to Simplified Chinese and use role labels for
people. Supply the audience, video format, and target duration, or the workflow
will ask for the missing choices.

## Marketing skills

### Content and documents

| Skill | Overview | Example request / inputs |
| --- | --- | --- |
| `marketing-ideas` | Generate marketing ideas, channel strategies, and growth experiments. | “Use $marketing-ideas for a budgeting app with a small launch budget.” |
| `ai-image-creator` | Develop image prompts, visual concepts, and social-content asset plans. | “Use $ai-image-creator to plan three product-launch visuals.” Supply the product and target platform. |
| `au-discount-info` | Verify current and upcoming Australian deals against official sources. Show PNG calendars and category cards in chat and bundle them in a ZIP. | “Use $au-discount-info to find current electronics deals in Australia.” Include a location, category, or retailer if relevant. |
| `australia-immigration-news` | Verify Australian immigration, study, and work news for Chinese topic banks or weekly digests. | “Use $australia-immigration-news to create this week's topic bank.” |
| `humanizer` | Edit AI-sounding prose while preserving facts and the writer's voice. | “Use Marketing's humanizer to revise this landing-page copy.” |
| `meeting-minutes` | Turn transcript text into concise Chinese meeting-minutes PDFs with decisions and actions. | “Use $meeting-minutes on this transcript.” Paste the text or attach a UTF-8 `.txt` file. |
| `pdf` | Create and process PDF documents, including extraction, OCR, and page operations. | “Use Marketing's pdf skill to merge these documents.” |
| `rednote-content` | Research and write Simplified Chinese legal educational copy for Rednote. Keep specialist terms, official names, and verified acronyms in English. | “Use $rednote-content to explain NSW rental bonds to renters.” Explicitly name this skill. |
| `rednote-law-firm-script` | Adapt one or more RedNote clips into original Mandarin shooting scripts about life in a law firm. | “用 $rednote-law-firm-script 把这两条小红书视频改成同一家律所的上下集，各 30 秒。” Supply share links, clips or screen recordings. [Worked example](plugins/lexvia-marketing/skills/rednote-law-firm-script/references/writing-and-review.md#虚构示例) |
| `rednote-picture` | Turn supplied Chinese or bilingual legal copy into a finished social-media image. | “Use $rednote-picture for the following post.” Supply the copy or headline and supporting points. |
| `rednote-post` | Coordinate copywriting, image generation, humanizing, and alignment checks; deliver a post, image, and Word document. | “Use $rednote-post and $rednote-content to create a rental-bond post with a matching cover.” |

The news skill lives in `news-aggregator/` and supports public-news research and
content planning. Use `australia-migration-watch` for official policy-change alerts.

`rednote-content` requires an explicit user request naming it, including when used
within a complete post workflow. Use `rednote-picture` for image-only requests and
`humanizer` for rewriting. These skills create deliverables rather than publishing
posts.

### Interface design

| Skill | Overview | Example request / inputs |
| --- | --- | --- |
| `design-taste-frontend` | Develop visual direction and implement web pages or app screens with screenshot review. | “Use $design-taste-frontend to redesign this portfolio.” Supply the project or page. |
| `ui-ux-pro-max` | Provide searchable UX, accessibility, layout, chart, and framework guidance. | “Use $ui-ux-pro-max to improve keyboard focus in this React form.” |
| `impeccable` | Apply explicitly selected design, critique, audit, and refinement playbooks. | “Use $impeccable to audit this checkout.” Specify whether to report findings or make changes. |

Taste leads art direction when paired with Pro Max. Pro Max can also handle focused
UX fixes or an explicitly requested standalone design workflow. Impeccable is an
explicitly selected alternative. The Taste skill lives in `taste-skill/`.

### Posters and motion

| Skill | Overview | Example request / inputs |
| --- | --- | --- |
| `morandi-cinematic-poster-zeejay` | Turn a supplied photograph into a restrained cinematic poster using typography. | “Use $morandi-cinematic-poster-zeejay on this travel photo.” |
| `scene-distillation-zine-v1-3` | Reinterpret a photo as a minimal illustrated zine poster without retaining photographic material. | “Use $scene-distillation-zine-v1-3 to make an illustrated poster from this photo.” |
| `scenes-gathered-zine-v1-3` | Combine retained photography, simplified illustration, and a torn-paper edge. | “Use $scenes-gathered-zine-v1-3 to make a paper-collage poster from this photo.” |
| `scenes-gathered-zine-live-flow-v1-0` | Create a poster and paper-tear Live Photo ZIP, with an optional macOS importer handoff. | “Use $scenes-gathered-zine-live-flow-v1-0 on this photo, ZIP only.” |
| `video-shotcraft` | Create cinematic product videos using shot recipes, templates, screenshots, motion, and audio. | “Use $video-shotcraft to make a 20-second product promo from this project using the template.” |

The Live Photo workflow also bundles `scenes-gathered-zine-v1-9` under
`references/static-poster-v1-9/`. It preserves photographic regions and blends them
with simplified illustration. For a static-only result, request that bundled
module and supply a photo; no animation is needed.

## Development skills

| Skill | Overview | Example request / inputs |
| --- | --- | --- |
| `mcp-builder` | Build MCP servers that expose APIs and services through agent tools. | “Use $mcp-builder to expose this API through a TypeScript MCP server.” Supply API documentation and required operations. |
| `humanizer` | Rewrite prose naturally without changing supported meaning or facts. | “Use Development's humanizer to edit this technical introduction.” |
| `pdf` | Read and manipulate PDFs, including extraction, merging, OCR, and forms. | “Use Development's pdf skill to make this scanned PDF searchable.” |

### Federal Register of Legislation MCP server

Enable the Development plugin with Node.js 20 or newer on your `PATH`. Codex
starts the bundled server locally and the server queries the Australian Federal
Register of Legislation over HTTPS. Public lookups require no API key.

| Tool | Example |
| --- | --- |
| `frl_search_titles` | Search for “Migration Regulations 1994” and return matching title IDs and official links. |
| `frl_get_version` | Find the version of title `F1996B03551` that applied on `2024-12-07` and return its official citation. |

Run these commands from the repository root to rebuild and test the packaged server.

```sh
cd plugins/lexvia-testing/servers/federal-register
npm ci
npm test
```

To also verify both tools against the live Register, run `FRL_LIVE_TEST=1 npm test`
in the same directory. The test searches for the Migration Regulations 1994,
looks up 7 December 2024, and checks for compilation 270 (`F2024C01266`).
For interactive tool discovery, connect MCP Inspector to `node dist/server.cjs`
from that directory.
