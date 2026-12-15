---
excerpt: "Automated triage uses rules or AI to sort alerts, set their priority, and send them to the right team. See how it works, its limits, and an example."
term: Automated Triage
related:
  - triage
  - ai-triage
  - alert-routing
---
## What Is Automated Triage?

**Automated triage uses rules or AI to sort incoming alerts, set their priority, and send them to the right team.** It is also called auto triage. A person no longer has to read each alert just to decide who should handle it.

## How Automated Triage Works

1. **Collect:** alerts arrive from monitoring, security, and support tools
2. **Group:** repeat alerts for the same problem become one incident
3. **Classify:** rules or a model set the priority and severity
4. **Route:** the incident goes to the team or escalation policy that owns it
5. **Filter:** known noise is suppressed, so nobody is alerted for it

## Rule-Based vs. AI Triage

Rules are predictable and easy to check: if the title contains "payments", alert the payments team. They only cover the cases you have thought of. [AI triage](https://spike.sh/glossary/ai-triage/) can handle alerts that don't match a rule, such as a new error message. Its decisions need review because it can be wrong. The two work well together.

## Automated Triage vs. Automated Remediation

Triage decides what an incident is and who should handle it. Remediation tries to fix it, perhaps with a restart or a rollback. Triage is usually the safer place to begin because a wrong label is easier to undo than a wrong fix.

## Example Of Automated Triage

A database server reports high CPU use. A rule sees that the server belongs to the checkout service, marks the incident as P1, and loads the database team's escalation policy. The same alert from a test server is marked as P5 and nobody gets a phone call.

## How To Set Up Automated Triage With Spike

Spike does this with alert routing rules. Each rule has conditions and actions:

- Conditions can use the incident's title, details, priority, severity, repeat count, time of day, or day of the week
- Actions can set priority or severity, load an escalation policy, reassign the incident, or send it to another team
- Rules can also ignore an incident, or resolve it after a set time

See [alert routing rules](https://docs.spike.sh/alerts/alert-rules) for every condition and action.
