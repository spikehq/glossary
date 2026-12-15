---
excerpt: Alert Aggregation is the process of combining multiple related alerts into a single notification or incident.
term: Alert Aggregation
---
## What Is Alert Aggregation

Alert Aggregation is the process of combining multiple related alerts into a single notification or incident. It groups similar alerts that occur within a defined timeframe or share common attributes to reduce noise and provide a clearer picture of the underlying issue.

## Why Is Alert Aggregation Important

Alert Aggregation prevents alert storms that overwhelm responders during major incidents. It reduces notification fatigue, helps teams see patterns across multiple systems, and allows responders to focus on the root cause rather than symptoms.

## Example Of Alert Aggregation

When a network switch fails, it might trigger dozens of alerts from dependent services. Alert aggregation combines these into a single incident that shows "20 services affected by network switch failure" rather than sending 20 separate notifications.

## How To Implement Alert Aggregation With Spike

- When the same incident triggers again while it is open, Spike adds it to the open incident.
- The incident shows how many times it has repeated, along with the first and last occurrence.
- Alert routing rules can act on the repeat count. A rule can raise the priority once an incident repeats a set number of times.

Read more about [how Spike groups incidents](https://docs.spike.sh/incidents/grouping-incidents). You can try it with a free [Spike](https://app.spike.sh/signup) trial.
