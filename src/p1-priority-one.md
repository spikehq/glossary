---
excerpt: "A P1 incident is an urgent issue where a core service is down or badly affected. See what P1 means, how it compares with P0 and P2, and examples."
term: P1 (Priority One)
related:
  - p0-priority-zero
  - p2-priority-two
  - severity
---
## What Is a P1 Incident?

**A P1 (priority one) incident is an urgent problem that takes down or badly affects a core service.** A large share of users can't do something important, and there is no good workaround. Someone should start on it right away, at any hour.

## P0 vs. P1 vs. P2

| Priority | What it means | Typical response |
|---|---|---|
| [P0](https://spike.sh/glossary/p0-priority-zero/) | Everything is down, or there is a severe security threat | Right away, with all hands |
| P1 | A core service is down or badly affected | Right away, day or night |
| [P2](https://spike.sh/glossary/p2-priority-two/) | A service is limited or a workaround exists | Within hours |

Not every company uses P0. Where the scale begins at P1, a full outage is a P1. Your own incident policy has the final say.

## P1 Incident Examples

- Checkout fails for a large share of customers
- Nobody can log in to the application
- The main API returns errors for half of all requests
- A billing service is down

## What Happens In a P1 Incident?

1. The on-call engineer gets an alert, usually by phone call
2. If nobody responds within a few minutes, the alert escalates to the next person
3. An [incident commander](https://spike.sh/glossary/incident-commander/) takes the lead and opens a [bridge call](https://spike.sh/glossary/bridge-call/)
4. Customers get a first update on the [status page](https://spike.sh/glossary/status-page/)
5. The team restores service, then holds a [post-incident review](https://spike.sh/glossary/post-incident-review-pir/)

A "P1 call" usually means the bridge call in step three.

## How To Handle P1 Incidents With Spike

In Spike, priorities run from P1 to P5 and P1 stands for "Urgent". An alert routing rule can mark matching incidents as P1 and load an escalation policy with phone calls. See [priority and severity in Spike](https://docs.spike.sh/incidents/priority-and-severity).
