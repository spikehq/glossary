---
excerpt: "A P2 incident is a high-priority issue that limits a service but does not stop it. See what P2 means, how it compares with P1 and P3, and examples."
term: P2 (Priority Two)
related:
  - p1-priority-one
  - p3-priority-three
  - severity
---
## What Is a P2 Incident?

**A P2 (priority two) incident is a serious issue that limits a service without taking it down.** A feature may be broken for a group of users, or the service may be much slower than usual. It needs attention soon, usually within hours.

## P1 vs. P2 vs. P3

| Priority | What it means | Typical response |
|---|---|---|
| [P1](https://spike.sh/glossary/p1-priority-one/) | A core service is down or badly affected | Right away, day or night |
| P2 | A service is limited or a workaround exists | Within hours |
| [P3](https://spike.sh/glossary/p3-priority-three/) | A minor issue with little impact | During working hours |

These are common meanings, not a fixed standard. Each company sets its own definitions and response times, so check the policy your team uses.

## P2 Incident Examples

- Reports fail to export, but the data is still visible in the app
- One region sees slow page loads while others are fine
- A backup server is down and the main server still works
- A database is running low on storage

## When Does a P2 Become a P1?

A P2 usually moves up when the workaround stops working, when more users are affected, or when a core action such as login or payment starts to fail. It helps to write these conditions down before an incident triggers.

## Priority vs. Severity

Priority is how urgently an incident needs a fix. [Severity](https://spike.sh/glossary/severity/) is how much damage it causes. A broken page that only your own staff use can be high severity and still be a P2 or P3.

## How To Handle P2 Incidents With Spike

Spike has five priorities, P1 to P5, and P2 stands for "High". An alert routing rule can mark an incident as P2 from its title or details and load the escalation policy you want. See [priority and severity in Spike](https://docs.spike.sh/incidents/priority-and-severity).
