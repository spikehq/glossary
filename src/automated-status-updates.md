---
excerpt: Automated Status Updates are system-generated communications that inform stakeholders about incident progress without manual intervention.
term: Automated Status Updates
---
## What Are Automated Status Updates

Automated Status Updates are system-generated communications that inform stakeholders about incident progress without manual intervention. These updates occur when predefined conditions are met or at scheduled intervals during an incident's lifecycle.

## Why Are Automated Status Updates Important

Automated Status Updates keep all stakeholders informed without distracting responders from resolution work. They provide consistent communication, reduce the need for status meetings during incidents, and create a reliable timeline of events for post-incident review.

## Example Of Automated Status Updates

When an incident moves from "investigating" to "identified" status, the system automatically updates the status page and sends notifications to affected teams. It also posts hourly updates to the incident channel until resolution.

## How To Implement Automated Status Updates With Spike

- Create a status page for the services your customers use.
- Add the "Create incident on status page" action to a Playbook so matching incidents are published without manual work.
- A second action can mark the status page incident as resolved.
- Subscribers can be notified of each update by email.

Read more about [actions in Playbooks](https://docs.spike.sh/playbooks/actions-in-playbooks). You can try it with a free [Spike](https://app.spike.sh/signup) trial.
