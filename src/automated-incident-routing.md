---
excerpt: Automated Incident Routing is the process of automatically assigning incidents to the appropriate teams or individuals based on predefined rules and criteria.
term: Automated Incident Routing
---
## What Is Automated Incident Routing

Automated Incident Routing is the process of automatically assigning incidents to the appropriate teams or individuals based on predefined rules and criteria. It directs issues to those best equipped to resolve them without manual intervention.

## Why Is Automated Incident Routing Important

Automated Incident Routing eliminates the delay of manual triage and assignment. It reduces human error in routing decisions, gets incidents to the right experts faster, and helps balance workload across teams for more efficient incident management.

## Example of Automated Incident Routing

A database error automatically routes to the database team, while a network connectivity issue routes to the network operations team. Each incident includes severity level and SLA information to help teams prioritize their work.

## How To Implement Automated Incident Routing With Spike

- Create an alert routing rule with conditions on the incident title, details, priority, or severity.
- Turn on "Route to other team" to send matching incidents to the right team.
- A rule can also move an incident to a different integration or load another escalation policy.
- Add an on-call schedule to the policy so the alert reaches whoever is on call.

Read more about [alert routing rules](https://docs.spike.sh/alerts/alert-rules). You can try it with a free [Spike](https://app.spike.sh/signup) trial.
