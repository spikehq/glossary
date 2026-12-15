---
excerpt: "On-call management is how a team plans who responds to incidents and how they are alerted. See the process, support models, and best practices."
term: On-Call Management
related:
  - oncall-schedule
  - oncall-rotation
  - escalation-policy
---
## What Is On-Call Management?

**On-call management is how a team decides who responds to incidents, when they are available, and how they are alerted.** It covers schedules, escalation, alert channels, and the handover between shifts.

The goal is simple: the right person hears about a problem quickly, and nobody is on call all the time.

## What Does On-Call Management Include?

| Part | What it answers |
|---|---|
| [On-call schedule](https://spike.sh/glossary/oncall-schedule/) | Who is on call right now? |
| [Rotation](https://spike.sh/glossary/oncall-rotation/) | How often does each person take a turn? |
| [Escalation policy](https://spike.sh/glossary/escalation-policy/) | Who is next if there is no answer? |
| Alert channels | How does the alert arrive: call, SMS, push, or chat? |
| [Runbooks](https://spike.sh/glossary/runbook/) | What should the responder do first? |
| Handover | What does the next person need to know? |

## How the On-Call Process Works

1. A monitoring tool detects a problem and sends an alert
2. The on-call system finds the person on duty and alerts them
3. They acknowledge the alert, so others know it is being handled
4. If nobody responds in time, the alert goes to the next person
5. The responder fixes the issue or brings in a specialist
6. The team reviews the incident and improves the setup

## Common On-Call Support Models

| Model | How it works | Can suit |
|---|---|---|
| Single rotation | One person at a time covers everything | Small teams |
| Primary and secondary | A backup is ready if the first person misses the alert | Critical services |
| By service | Each team covers what it builds | Companies with several product teams |
| [Follow the sun](https://spike.sh/glossary/follow-the-sun-schedule/) | Each region covers its own daytime | Global teams |

## On-Call Best Practices

- Keep shifts to a week or less
- Aim for at least four people in a rotation
- Send only alerts that need action as a phone call
- Pay people or give time off for on-call work
- Let people swap shifts without a long approval process
- Look at the number of night alerts each month and fix the main causes

## On-Call Management In Large Organizations

With several teams, it helps to give each service a clear owner and its own escalation policy. Shared rules for priority keep alerts consistent. A single calendar lets anyone see who is on call in another team.

## Example Of On-Call Management

A server goes down at 2 AM. The primary engineer gets a phone call but does not pick up. Five minutes later the secondary gets a call and acknowledges it. The service is back at 2:25 AM. The next day, the team adds a step to the runbook.

## How To Manage On-Call With Spike

Spike is incident management software with on-call schedules built in. You can set up daily, weekly, or custom rotations, add layers for weekends or regions, and use overrides for cover. Escalation policies then alert whoever is on call by phone, SMS, Slack, and other channels. See [how to create an on-call schedule](https://docs.spike.sh/oncall-schedules/create-on-call-schedule).
