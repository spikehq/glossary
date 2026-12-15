---
excerpt: "Incident logging is the act of recording an incident and its key details. See what an incident log includes, an example entry, and best practices."
term: Incident Logging
related:
  - incident-identification
  - incident-report
  - timeline-view
---
## What Is Incident Logging?

**Incident logging is the act of recording an incident and its key details as soon as it is found.** The record is called an incident log. It shows what happened, when it happened, who worked on it, and how it was fixed.

When a support team says "your incident has been logged", it means that the issue is on record and has a reference number.

## What Should an Incident Log Include?

| Field | Example |
|---|---|
| ID | INC-1042 |
| Time found | 14:05 UTC, 3 March |
| Reported by | Uptime monitor |
| Service | Checkout API |
| Description | 30% of payments fail with a timeout |
| Priority and severity | P1, SEV1 |
| Owner | On-call engineer |
| Actions taken | Rolled back release 5.2 at 14:20 |
| Time resolved | 14:26 UTC |
| Cause | A slow query in the new release |

If the exact start time is not known, write the earliest sign you can find and mark it as an estimate.

## Incident Log vs. Server Log

A server log is written by a machine and records each event on a system. An incident log is about one problem and tells the story for people. Server logs are often the evidence that you link from the incident log.

## Incident Log vs. Incident Report

The log is written during the incident and grows as things happen. An [incident report](https://spike.sh/glossary/incident-report/) is written afterwards and explains the impact, the cause, and the next steps.

## Best Practices For Incident Logging

- Log the incident first and fill in the details later
- Use the same fields each time, so records are easy to compare
- Write times in one time zone
- Record what did not work as well as what did
- Let tools log alerts on their own where you can
- Keep passwords and customer data out of the log

## How Incident Logging Works In Spike

Spike creates an incident when one of your monitoring tools sends an alert. You can also create one by hand from the dashboard, Slack, or Microsoft Teams. The activity log records each alert, acknowledgment, and status change with its time. You can add notes along the way and a resolution note at the end. See [the incident lifecycle in Spike](https://docs.spike.sh/incidents/incident-lifecycle).
