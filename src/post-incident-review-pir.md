---
excerpt: "PIR stands for post-incident review: a meeting and written record of what happened, why, and what to change. See what to include and an example."
term: Post-Incident Review (PIR)
related:
  - postmortem
  - blameless-postmortem
  - incident-commander
---
## What Is a Post-Incident Review (PIR)?

**A post-incident review (PIR) is a structured look back at an incident after it is resolved.** The team agrees on what happened, why it happened, and what to change so it is less likely to happen again. The result is a short written record with owners for each follow-up.

In incident management, the full form of PIR is "post-incident review". In project and change management, the same letters can also mean "post-implementation review".

## PIR vs. Postmortem

The two terms usually mean the same thing. "[Postmortem](https://spike.sh/glossary/postmortem/)" is common in software and SRE teams, while "post-incident review" is more common in IT service management and security. Both work best when they are [blameless](https://spike.sh/glossary/blameless-postmortem/), which means they look at systems and decisions rather than at a person to fault.

## What To Include In a Post-Incident Review

- **Summary:** what broke, in two or three sentences
- **Impact:** who was affected, how badly, and for how long
- **Timeline:** when it started, was detected, acknowledged, and resolved
- **Causes:** the root cause and anything that made it worse
- **Response:** what went well and what slowed the team down
- **Actions:** each follow-up with one owner and a due date

## When To Hold a Post-Incident Review

Within a few days of the incident is a good target, while details are still fresh. High-priority incidents usually deserve one every time. Smaller incidents are worth a review when they repeat.

## Example Of a Post-Incident Review

An API is down for two hours after a configuration change. The review shows that the change skipped approval and no automated check caught the bad value. The team agrees on two actions: validate configuration files before each deployment, and alert on API error rate within one minute. Each action has an owner and a date.

## How To Run a Post-Incident Review With Spike

Spike takes a slightly different approach to post-incident reviews. Each incident keeps resolution notes that teams use as post-mortems.

- Add a note on the incident and turn on **Resolution note** to record how it was resolved
- Use the incident's activity to build the timeline
- Publish a postmortem update on your status page to share the findings with customers
