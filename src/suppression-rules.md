---
excerpt: Suppression Rules are conditions that prevent alerts from being generated or sent to responders when certain criteria are met.
term: Suppression Rules
---
## What Are Suppression Rules

Suppression Rules are conditions that prevent alerts from being generated or sent to responders when certain criteria are met. They help reduce alert noise by filtering out known issues, expected behaviors, or duplicate notifications that don't require immediate attention.

## Why Are Suppression Rules Important

Suppression Rules combat alert fatigue by reducing the volume of non-actionable notifications. They help incident teams focus on genuine problems that need attention. By filtering out noise, these rules improve response times for critical issues and prevent responder burnout.

## Example Of Suppression Rules

During a planned database maintenance window, the monitoring system would normally generate dozens of connectivity alerts. A suppression rule temporarily blocks these expected alerts during the maintenance period, allowing the team to focus on any unexpected issues that might arise.

## How To Implement Suppression Rules With Spike

- Spike groups repeats under the open incident without any setup.
- Rate limiting is automatic too. It starts when the same incident triggers 20 or more times within 60 seconds.
- An alert routing rule can ignore incidents that match a title or detail you set.
- Time conditions let a rule apply only at certain hours or on certain days.
- You can also mute a single incident for a set time.

Read more about [alert routing rules](https://docs.spike.sh/alerts/alert-rules). You can try it with a free [Spike](https://app.spike.sh/signup) trial.
