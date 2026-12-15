---
excerpt: "Alert suppression stops alerts that need no action, such as repeats or alerts during maintenance. See how it works, examples, and common mistakes."
term: Alert Suppression
related:
  - suppression-rules
  - alert-deduplication
  - alert-fatigue
---
## What Is Alert Suppression?

**Alert suppression means that a system holds back alerts that do not need action.** The event is usually still recorded, but nobody is notified. It is used for repeat alerts, planned maintenance, and known issues.

To "suppress an alert" or "suppress a notification" means to stop it from reaching people. It does not mean that the problem is fixed.

## Types Of Alert Suppression

| Type | What it holds back |
|---|---|
| Repeat | More alerts for an incident that is already open |
| Maintenance | Alerts from systems that are being worked on |
| Dependency | Alerts from services that fail because another one is down |
| Time-based | Low-priority alerts outside work hours |
| Manual | A known issue that someone mutes for a set time |

## Suppression vs. Deduplication vs. Filtering

- **Suppression** holds back an alert for a time or under a condition
- **[Deduplication](https://spike.sh/glossary/alert-deduplication/)** merges copies of the same alert into one
- **[Filtering](https://spike.sh/glossary/alert-filtering/)** drops alerts that match a rule, so they never reach the team

## Example Of Alert Suppression

A team plans a two-hour database migration. They suppress database connection alerts for that window only. Alerts for the website and payments stay on. The migration ends early and the team turns the alerts back on by hand.

## Common Mistakes

- **No end time.** A suppression that nobody remembers can hide a real outage.
- **Too wide a rule.** Match one service or title and not the whole system.
- **No record.** Keep a log of suppressed alerts, so you can check what was missed.
- **A cover for bad alerts.** If an alert is never useful, it is better to fix or delete it.

## How Alert Suppression Works In Spike

- Spike holds back repeat alerts while an incident is open and shows the suppressed count.
- You can mute an incident for a set time, from one hour to one month or forever.
- If the same incident triggers 20 or more times within 60 seconds, Spike rate-limits it for one minute.
- An alert routing rule can ignore incidents by title, details, or time of day.
- A rule can also act if an incident is suppressed too often, such as by loading another escalation policy.

See [alert routing rules](https://docs.spike.sh/alerts/alert-rules) and [muting alerts](https://docs.spike.sh/incidents/mute-alerts).
