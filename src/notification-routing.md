---
excerpt: Notification routing is the process of directing incident alerts to the appropriate individuals or teams based on predefined rules and criteria.
term: Notification Routing
---
## What Is Notification Routing

Notification routing is the process of directing incident alerts to the appropriate individuals or teams based on predefined rules and criteria. It determines who receives notifications about specific incidents, through which channels, and with what priority level.

## Why Is Notification Routing Important

Effective notification routing reduces response times by alerting the right people immediately. It prevents alert fatigue by ensuring team members only receive relevant notifications and helps distribute workload evenly across support teams.

## Example Of Notification Routing

When a database server issue occurs, the notification system automatically routes alerts to the database administration team via their preferred channels (SMS for critical issues, email for non-critical). Meanwhile, network issues are routed to the network operations team.

## How To Implement Notification Routing With Spike

- Create an alert routing rule with conditions on the title, details, priority, or severity.
- Load the escalation policy that fits. The policy sets who is alerted and on which channels.
- Send the incident to another team when it belongs there.
- Add a second level to the policy so a backup is alerted if nobody acknowledges.

Read more about [alert routing rules](https://docs.spike.sh/alerts/alert-rules). You can try it with a free [Spike](https://app.spike.sh/signup) trial.
