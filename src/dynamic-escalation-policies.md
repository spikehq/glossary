---
excerpt: Dynamic escalation policies are flexible, context-aware rules that determine how and when incidents escalate to additional responders or teams.
term: Dynamic Escalation Policies
---
## What Are Dynamic Escalation Policies

Dynamic escalation policies are flexible, context-aware rules that determine how and when incidents escalate to additional responders or teams. Unlike static policies, dynamic ones adapt based on incident severity, time of day, service impact, and responder availability.

## Why Are Dynamic Escalation Policies Important

Dynamic escalation policies prevent critical incidents from being overlooked or delayed. They adapt to changing circumstances, ensuring the right level of response at the right time. This reduces mean time to resolution and minimizes service impact during outages.

## Example Of Dynamic Escalation Policies

A critical payment service outage automatically escalates to senior engineers after 10 minutes without acknowledgment. During peak business hours, this escalation happens after just 5 minutes and includes notifying the CTO due to increased business impact.

## How To Implement Dynamic Escalation Policies With Spike

- Create more than one escalation policy, such as one for urgent incidents and one for the rest.
- Use an alert routing rule to load the right policy based on severity, incident details, or time of day.
- Set a wait time at each level before Spike alerts the next person.
- Add on-call schedules to a policy so it always reaches whoever is on call.

Read more about [alert routing rules](https://docs.spike.sh/alerts/alert-rules). You can try it with a free [Spike](https://app.spike.sh/signup) trial.
