---
excerpt: Dynamic alert routing is an incident management capability that automatically directs alerts to the most appropriate responders based on factors like alert type, severity, time of day, and team workload.
term: Dynamic Alert Routing
---
## What Is Dynamic Alert Routing

Dynamic alert routing is an incident management capability that automatically directs alerts to the most appropriate responders based on factors like alert type, severity, time of day, and team workload. It adjusts routing rules in real-time as conditions change.

## Why Is Dynamic Alert Routing Important

Dynamic alert routing reduces response time by sending alerts directly to the right people. It prevents alert fatigue by distributing workload evenly across teams and ensures critical issues receive immediate attention while routine alerts follow standard channels.

## Example Of Dynamic Alert Routing

When a database alert triggers during business hours, it routes to the database team. The same alert at night routes to the on-call engineer. If that engineer doesn't respond within five minutes, the system automatically escalates to a secondary responder.

## How To Implement Dynamic Alert Routing With Spike

- Create alert routing rules with conditions such as title, details, severity, time of day, or day of the week.
- Load a different escalation policy when the conditions match.
- Add an on-call schedule to the policy so alerts follow whoever is on call.
- Set a wait time at each level so a backup is alerted if the first person does not respond.
- Up to five rulesets can apply to one incident.

Read more about [alert routing rules](https://docs.spike.sh/alerts/alert-rules). You can try it with a free [Spike](https://app.spike.sh/signup) trial.
