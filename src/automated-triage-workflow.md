---
excerpt: Automated Triage Workflow is a systematic process that uses predefined rules and algorithms to automatically categorize, prioritize, and route incidents to the appropriate teams or individuals without manual intervention.
term: Automated Triage Workflow
---
## What Is Automated Triage Workflow

Automated Triage Workflow is a systematic process that uses predefined rules and algorithms to automatically categorize, prioritize, and route incidents to the appropriate teams or individuals without manual intervention. It streamlines the initial assessment of incidents based on their severity, impact, and other relevant factors.

## Why Is Automated Triage Workflow Important

Automated Triage Workflow reduces response times by eliminating manual sorting of incidents. It helps teams focus on resolution rather than administrative tasks, creates consistency in incident handling, and scales effectively during major outages when multiple incidents occur simultaneously.

## Example Of Automated Triage Workflow

When a server monitoring tool detects high CPU usage, the automated triage workflow classifies it as a performance incident, assigns it medium priority, and routes it to the infrastructure team. The workflow also attaches relevant server metrics and recent change logs to provide context.

## How To Implement Automated Triage Workflow With Spike

- Alert routing rules check every new incident against the conditions you set.
- A rule can set priority and severity, reassign the incident, or send it to another team.
- Known noise can be ignored or resolved by the rule.
- Playbooks can add links such as runbooks and create a ticket in Jira, Linear, or ClickUp.

Read more about [alert routing rules](https://docs.spike.sh/alerts/alert-rules). You can try it with a free [Spike](https://app.spike.sh/signup) trial.
