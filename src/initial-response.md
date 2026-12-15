---
excerpt: "Initial response is the first set of actions taken once an incident is detected. See the steps, who does them, and an example from alert to first update."
term: Initial Response
related:
  - triage
  - containment
  - incident-commander
---
## What Is Initial Response?

**Initial response is the first set of actions a team takes once an incident is detected.** It covers the time from the first alert until the right people are working on the problem. The goal is to understand the impact, limit the damage, and tell the people who need to know.

## Steps In the Initial Response

1. **Acknowledge the alert** so others know someone is on it
2. **Confirm the problem** and rule out a false alarm
3. **Assess the impact:** which services and how many users
4. **Set the priority** and bring in the people you need
5. **[Contain](https://spike.sh/glossary/containment/) the damage** with a rollback, a failover, or a disabled feature
6. **Send the first update** to stakeholders or your status page

## Initial Response vs. Resolution

Initial response brings the incident under control. Resolution fixes it. A rollback that gets customers working again is part of the early response, while the corrected code that ships the next day is part of the resolution.

## Example Of Initial Response

At 2:04 PM an alert reports failed logins. The on-call engineer acknowledges it at 2:06 and sees that about a third of logins fail. The engineer marks it as P1, rolls back the release from 1:55, and posts a first update at 2:15. The full investigation starts after that.

## How To Measure Initial Response

[Mean time to acknowledge (MTTA)](https://spike.sh/glossary/mean-time-to-acknowledge-mtta/) shows how quickly someone picks up an alert. Time to first update is useful as well because it shows how long customers wait for news.

## What Makes Initial Response Faster?

- Alerts that go to one on-call person, with an escalation if nobody answers
- A short runbook linked from the alert
- Clear priority definitions that don't need a debate
- One agreed place for incident updates
