# Topic record schema

Use only for a topic database, event tracking or automation.

```text
id: stable URL or topic + date
title: topic title
tier: A | B | C | D
category: legislation | visa | skilled | state-nomination | student | employer | citizenship | industry | explainer
jurisdiction: federal | NSW | VIC | QLD | WA | SA | TAS | ACT | NT | national
source_type: formal-policy | official-release | press-conference | media-doorstop | speech | parliamentary-record | media | research | community-signal
speaker_or_witness: name or null
event_name: occasion or null
event_at: date or null
published_or_updated_at: date or null
effective_at: effective date or deadline, or null
fact_hook: verified, publishable fact
content_angles: list
audience_relevance: relevant region or general
wording_note: required qualifications
primary_url: official or original source
supporting_urls: list
status: effective | announced | proposed | policy-signal | reported | inspiration | rejected
```

Do not describe policy-signal, reported or inspiration as operative rules; never deliver rejected items. Link related statements, announcements and implementation documents with a stable event ID.
