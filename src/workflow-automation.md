---
excerpt: Workflow automation streamlines incident management by handling tasks automatically without human input.
term: Workflow Automation
---
## What Is Workflow Automation

Workflow Automation uses technology to perform sequences of incident management tasks automatically based on predefined rules. This can include logging incidents, notifying teams, or creating response tasks.

## Why Is Workflow Automation Important

Automation speeds up incident response by handling routine tasks quickly and consistently. It reduces manual errors, frees up responders for complex problem-solving, and helps lower resolution times (MTTR).

## Example Of Workflow Automation

An alert from a monitoring tool automatically triggers a workflow. The workflow creates an incident ticket, assigns it to the on-call engineer, posts details to a Slack channel, and escalates if not acknowledged within 10 minutes.

## Types Of Workflow Automation

- **Rule-Based:** Follows simple "if-then" logic (e.g., if priority is P1, notify leadership)
- **Script-Based:** Uses custom scripts for more complex automated actions
- **AI/ML-Driven:** Uses machine learning to predict issues or suggest actions based on past incidents

## How To Implement Workflow Automation With Spike

- Playbooks run a set of steps on an incident in the order you choose.
- Steps can set priority, add responders, create a Jira, Linear, or ClickUp task, or update a status page.
- Outbound webhooks can trigger your own scripts and tools.
- A Playbook can run on every incident that matches your conditions or when you click it.

Read more about [Playbooks](https://docs.spike.sh/playbooks/introduction-to-playbooks). You can try it with a free [Spike](https://app.spike.sh/signup) trial.
