---
excerpt: Severity Automation is the process of using predefined rules and algorithms to automatically assign severity levels to incidents based on their characteristics.
term: Severity Automation
---
## What Is Severity Automation

Severity Automation is the process of using predefined rules and algorithms to automatically assign severity levels to incidents based on their characteristics. It evaluates factors like service impact, number of affected users, and business criticality to determine how urgent an incident is without manual intervention.

## Why Is Severity Automation Important

Severity Automation speeds up incident triage and ensures consistent severity classification. It removes subjective human judgment that might lead to inconsistent prioritization. This automation helps teams focus on the most critical issues first and allocate resources appropriately.

## Example Of Severity Automation

An e-commerce platform experiences a partial outage. The severity automation system detects that the issue affects the checkout process during a major sales event. It automatically assigns a "Critical" severity level and triggers immediate notifications to the senior response team.

## How To Implement Severity Automation With Spike

- Spike has three severities: SEV1 (high), SEV2 (medium), and SEV3 (low).
- An alert routing rule can set severity from the incident title, a value in the details, or the repeat count.
- A second rule can load a stronger escalation policy for SEV1 incidents.
- Playbooks can set severity as one of their steps.

Read more about [priority and severity in Spike](https://docs.spike.sh/incidents/priority-and-severity). You can try it with a free [Spike](https://app.spike.sh/signup) trial.
