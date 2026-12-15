---
excerpt: Alert filtering is a process that screens incoming alerts based on predefined criteria to reduce noise and highlight significant notifications.
term: Alert Filtering
---
## What Is Alert Filtering

Alert filtering is a process that screens incoming alerts based on predefined criteria to reduce noise and highlight significant notifications. It helps incident management teams focus on critical issues by removing duplicate, irrelevant, or low-priority alerts before they reach responders.

## Why Is Alert Filtering Important

Alert filtering prevents alert fatigue by reducing the volume of notifications that reach on-call teams. It helps organizations maintain focus on truly important incidents, improves response times to critical issues, and reduces burnout among incident responders.

## Example Of Alert Filtering

A cloud infrastructure team sets up filters to suppress notifications about CPU spikes below 85% during business hours but allows all CPU alerts during peak traffic periods. This reduces non-actionable alerts while maintaining visibility for potential problems.

## How To Implement Alert Filtering With Spike

- An alert routing rule can ignore an incident based on its title or details, so it is never created.
- A rule can also create the incident as already resolved, which keeps a record without an alert.
- Conditions can use the title, details, priority, severity, repeat count, time of day, or day of the week.
- AND/OR logic lets you combine conditions in one rule.

Read more about [alert routing rules](https://docs.spike.sh/alerts/alert-rules). You can try it with a free [Spike](https://app.spike.sh/signup) trial.
