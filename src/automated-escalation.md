---
excerpt: Automated escalation is a process that automatically routes alerts to additional or higher-level responders when certain conditions are met, such as time thresholds or severity levels.
term: Automated Escalation
---
## What Is Automated Escalation

Automated escalation is a process that automatically routes alerts to additional or higher-level responders when certain conditions are met, such as time thresholds or severity levels. It ensures critical incidents receive attention even when initial responders are unavailable.

## Why Is Automated Escalation Important

Automated escalation prevents incidents from being overlooked or delayed. It creates accountability, reduces response times for critical issues, and provides a safety net for when primary responders are unavailable or overwhelmed.

## Example Of Automated Escalation

A critical production outage alert initially goes to the on-call engineer. After 15 minutes without acknowledgment, the system automatically escalates to the entire engineering team and the engineering manager.

## How To Implement Automated Escalation With Spike

- Create an escalation policy with one or more levels.
- Set how long Spike waits at each level before it alerts the next person.
- Each level can alert people by phone call, SMS, email, Slack, and other channels at the same time.
- An alert routing rule can load a different policy based on severity or time of day.
- Escalation stops when someone acknowledges or resolves the incident.

Read more about [escalation policies](https://docs.spike.sh/escalations/introduction-to-escalations). You can try it with a free [Spike](https://app.spike.sh/signup) trial.
