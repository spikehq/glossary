---
excerpt: Alert Deduplication is the process of identifying and removing duplicate alerts for the same issue.
term: Alert Deduplication
---
## What Is Alert Deduplication

Alert Deduplication is the process of identifying and removing duplicate alerts for the same issue. It prevents multiple notifications about the same problem from overwhelming responders and cluttering incident management systems.

## Why Is Alert Deduplication Important

Alert Deduplication reduces noise and prevents alert fatigue among responders. It keeps incident queues clean and focused on unique issues, saves time by eliminating redundant work, and helps teams concentrate on actual problems rather than duplicate notifications.

## Example Of Alert Deduplication

A server sends "high CPU" alerts every minute while a problem persists. Instead of creating 60 separate alerts in an hour, deduplication recognizes these as the same ongoing issue and maintains a single active alert that updates with the latest status.

## How To Implement Alert Deduplication With Spike

- Spike checks for an open incident before it creates a new one.
- Repeats are logged under the open incident and do not send new alerts.
- Each repeat is recorded with its time, so the history is complete.
- If the same incident triggers 20 or more times within 60 seconds, Spike rate-limits it for one minute.

Read more about [how Spike groups incidents](https://docs.spike.sh/incidents/grouping-incidents). You can try it with a free [Spike](https://app.spike.sh/signup) trial.
