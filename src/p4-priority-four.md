---
excerpt: "A P4 incident is a low-priority issue with little or no effect on users. See what P4 means, examples, and how P1, P2, P3, and P4 compare."
term: P4 (Priority Four)
related:
  - p3-priority-three
  - p2-priority-two
  - priority-matrix
---
## What Does P4 Mean?

**P4 (priority four) is a low priority level for issues that have little or no effect on users.** The service works as expected and nobody needs to act right away. A P4 is usually handled during normal work hours.

## P1, P2, P3, And P4 Compared

| Priority | What it means | Example | Typical response |
|---|---|---|---|
| [P1](https://spike.sh/glossary/p1-priority-one/) | A core service is down | Nobody can log in | Right away, day or night |
| [P2](https://spike.sh/glossary/p2-priority-two/) | A service is limited | Reports fail to export | Within hours |
| [P3](https://spike.sh/glossary/p3-priority-three/) | A minor issue | One filter does not work | During working hours |
| P4 | Little or no impact | A typo on a settings page | When time allows |

These are common meanings, not a fixed standard. P4 is the lowest level in some companies, while others also have a P5 for information only.

## P4 Incident Examples

- A spelling mistake in the app or docs
- A button that is slightly out of line
- A warning in a log that does not affect users
- A cosmetic issue in an old browser
- A question about how a feature works

## Should a P4 Alert Someone At Night?

No. A P4 can go to a ticket queue, an email, or a chat channel. If P4 issues wake people up, the alert rules are worth a look. Low-value alerts make it easier to miss a real one.

## How Long Should a P4 Take To Fix?

There is no single rule. A target of days or weeks is common, or the next planned release. A regular review of the P4 list helps you close old items and spot small issues that keep coming back.

## When Does a P4 Move Up?

A P4 can become a P3 or higher if more users report it, if it starts to block a task, or if it turns out to be an early sign of a bigger fault.

## How To Handle P4 Incidents With Spike

Spike has five priorities, P1 to P5, and P4 stands for "Low". An alert routing rule can mark matching incidents as P4 and load an escalation policy that uses only Slack or email. See [priority and severity in Spike](https://docs.spike.sh/incidents/priority-and-severity).
