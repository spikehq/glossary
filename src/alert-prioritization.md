---
excerpt: Alert prioritization is the process of assigning importance levels to incoming alerts based on business impact, urgency, and severity.
term: Alert Prioritization
---
## What Is Alert Prioritization

Alert prioritization is the process of assigning importance levels to incoming alerts based on business impact, urgency, and severity. It helps incident teams identify which issues require immediate attention versus those that can be addressed later.

## Why Is Alert Prioritization Important

Alert prioritization ensures critical incidents receive prompt attention while less urgent issues wait. It optimizes resource allocation, reduces mean time to resolution for high-impact problems, and helps teams maintain service level agreements.

## Example Of Alert Prioritization

An e-commerce platform automatically assigns highest priority to payment processing alerts, medium priority to search functionality issues, and low priority to non-customer-facing administrative tools based on business impact.

## How To Implement Alert Prioritization With Spike

- Spike has five priorities, P1 to P5, and three severities, SEV1 to SEV3.
- You can set them by hand, or let an alert routing rule or a Playbook set them.
- A rule can load a policy with phone calls for P1 incidents and one with Slack alerts for the rest.
- Spike remembers the priority and severity for the next time the same incident triggers.

Read more about [priority and severity in Spike](https://docs.spike.sh/incidents/priority-and-severity). You can try it with a free [Spike](https://app.spike.sh/signup) trial.
