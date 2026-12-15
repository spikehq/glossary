---
excerpt: "Containment is the act of limiting an incident so it does not spread or cause more damage. See what containment actions are, the main types, and examples."
term: Containment
related:
  - initial-response
  - service-restoration
  - triage
---
## What Is Containment In Incident Response?

**Containment is the act of limiting an incident so it does not spread or cause additional damage.** It comes after detection and before the full fix. The problem still exists, but it stops getting bigger.

## What Is a Containment Action?

A containment action is a step that limits the damage while the team looks for the cause. An immediate containment action is one you can take within minutes, such as a rollback or a blocked IP address. It is not meant to be the permanent solution.

## Short-Term vs. Long-Term Containment

- **Short-term containment** stops the damage now, such as taking an infected laptop off the network
- **Long-term containment** keeps the business running until the real fix is ready, such as a patched temporary server

## Containment Action Examples

| Incident | Containment action |
|---|---|
| A bad release causes errors | Roll back, or turn the feature off |
| Traffic overloads an API | Apply rate limits |
| An account is compromised | Disable the account and end its sessions |
| Malware on one device | Isolate the device from the network |
| One server fails | Remove it from the load balancer |

## Containment vs. Eradication vs. Recovery

Containment limits the damage. Eradication removes the cause, such as the malware or the faulty code. Recovery brings systems back to normal. These three are often listed together as one phase in security incident response plans.

## Example Of Containment

A company sees a flood of unusual requests to its API. The on-call engineer applies rate limits and turns off two features that aren't essential. Customers can still use the main product. The team then traces the traffic to one leaked API key and revokes it.

## Tips For Better Containment

- Write down containment steps for your common incidents in a runbook
- Check the side effects first, because a shutdown can hurt more than the incident
- In a security incident, save logs and evidence before you wipe or restart anything
- Record each action and its time for the [post-incident review](https://spike.sh/glossary/post-incident-review-pir/)
