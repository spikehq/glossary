---
excerpt: Response automation refers to the use of technology to automatically execute predefined actions when an incident occurs, without requiring human intervention.
term: Response Automation
---
## What Is Response Automation

Response automation refers to the use of technology to automatically execute predefined actions when an incident occurs, without requiring human intervention. It streamlines incident management by triggering immediate responses to alerts based on established rules and workflows, reducing manual effort and accelerating resolution times.

## Why Is Response Automation Important

Response automation dramatically reduces the time between incident detection and initial response. It eliminates human delay factors, maintains consistency in incident handling, and frees up technical teams to focus on complex issues that require human judgment. This leads to faster resolution times and more reliable service delivery.

## Example Of Response Automation

When a database server reaches 90% CPU utilization, an automated response system detects the threshold breach, creates an incident ticket, restarts non-critical services, scales up resources, and notifies the database team—all within seconds of the initial alert.

## How To Implement Response Automation With Spike

- Create a Playbook and add the steps you want Spike to run, in order.
- Steps can add responders, set priority, start a war room, create a ticket, or update your status page.
- An outbound webhook step can trigger your own scripts.
- Set conditions such as a keyword, priority, or severity so the Playbook runs on matching incidents.
- You can also run a Playbook by hand from an incident.

Read more about [Playbooks](https://docs.spike.sh/playbooks/introduction-to-playbooks). You can try it with a free [Spike](https://app.spike.sh/signup) trial.
