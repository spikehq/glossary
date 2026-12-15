---
excerpt: "Automated incident response runs set actions when an incident triggers, without waiting for a person. See examples, what to automate, and the risks."
term: Automated Response
related:
  - response-automation
  - automated-remediation
  - runbook
---
## What Is Automated Incident Response?

**Automated incident response means that set actions run on their own when an incident triggers.** The system can alert the right person, create a ticket, collect logs, or restart a service. Each action follows a rule that someone wrote earlier.

The same idea is used in security, where it is often called automated threat response.

## What Can You Automate?

| Stage | Example action | Risk |
|---|---|---|
| Alerting | Call the on-call engineer | Low |
| Triage | Set priority from keywords | Low |
| Teamwork | Open a war room and a ticket | Low |
| Diagnosis | Collect logs and recent changes | Low |
| Updates | Post to the status page | Medium |
| [Remediation](https://spike.sh/glossary/automated-remediation/) | Restart a service or roll back a release | Higher |

Low-risk steps are a good place to start. They save time on every incident and do little harm if a rule is wrong.

## Example Of Automated Incident Response

A payment service stops responding. Within seconds, the system creates an incident, marks it P1, calls the on-call engineer, and opens a ticket. It also runs a script that restarts the service. The engineer joins, sees that payments work again, and looks for the cause.

## How To Automate Incident Response

1. List the steps your team repeats in each incident
2. Pick the ones that are the same each time
3. Write the conditions that should start each step
4. Test on a low-priority service
5. Record every automated action, so people can see what ran
6. Review the rules after each major incident

## When Not To Automate

- The cause is not clear and a restart could hide it
- The action could delete data or affect other services
- The fix has not worked by hand several times before

It is also wise to limit how often an action can run. A service that restarts in a loop can be worse than one that stays down.

## How To Automate Incident Response With Spike

- [Alert routing rules](https://docs.spike.sh/alerts/alert-rules) can set priority and severity, load an escalation policy, send an incident to another team, or ignore it.
- [Playbooks](https://docs.spike.sh/playbooks/introduction-to-playbooks) run steps in order, such as adding responders, starting a war room, creating a ticket, or updating a status page.
- An outbound webhook can trigger your own scripts.
- Resolve by Timer closes an incident after a set time.
