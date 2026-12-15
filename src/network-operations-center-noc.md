---
excerpt: "A network operations center (NOC) is the team that watches networks and systems around the clock. See what a NOC does, its tiers, and NOC vs. SOC."
term: Network Operations Center (NOC)
related:
  - level-1-support-l1
  - incident-monitoring
  - network-monitoring
---
## What Is a Network Operations Center (NOC)?

**A network operations center (NOC) is the team and place that monitors an organization's networks and systems around the clock.** When something breaks, the NOC is usually the first to see it. It fixes what it can and passes the rest to a specialist.

A NOC does not have to be a room full of screens. It can also be a remote team or an outside provider.

## What Does a NOC Do?

- Watches network devices, servers, and cloud services
- Checks alerts and decides which ones need action
- Fixes known issues with a [runbook](https://spike.sh/glossary/runbook/)
- Escalates complex issues to the right engineer
- Handles patches, backups, and planned maintenance
- Keeps a record of each incident

## NOC Support Tiers

| Tier | What it handles |
|---|---|
| [Level 1](https://spike.sh/glossary/level-1-support-l1/) | Watches alerts and fixes known issues |
| Level 2 | Investigates issues that a runbook does not solve |
| Level 3 | Works on deep technical problems, often with vendors |

## NOC vs. SOC

| | NOC | SOC |
|---|---|---|
| Stands for | Network operations center | Security operations center |
| Focus | Uptime and performance | Security threats |
| Typical alert | A router is down | A login from an unusual location |

The two often work together. A traffic spike can look like a performance issue to the NOC and turn out to be an attack.

## What Are NOC Services?

NOC services, or "NOC as a service", means an outside provider does the monitoring for you. It can suit a company that needs cover at night but does not want to hire a full shift team. The trade-off is that the provider knows less about your systems, so clear runbooks matter.

## Example Of a NOC At Work

A router fails in a data center at 2 AM. A Level 1 analyst sees the alert, confirms that traffic has moved to the backup link, and follows the runbook. The restart does not help, so the analyst escalates to a Level 2 engineer. The router is replaced before the office opens.

## How To Alert a NOC Team With Spike

Spike creates incidents from your monitoring tools and alerts the team through an escalation policy. Each support tier can be a level in that policy. If Level 1 does not acknowledge the incident in time, Level 2 is alerted. See [escalation policies in Spike](https://docs.spike.sh/escalations/introduction-to-escalations).
