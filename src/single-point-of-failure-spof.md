---
excerpt: "A single point of failure (SPOF) is one part that stops the whole system if it fails. See common examples, how to find a SPOF, and how to fix it."
term: Single Point of Failure (SPOF)
related:
  - high-availability
  - backup
  - disaster-recovery-dr
---
## What Is a Single Point of Failure (SPOF)?

**A single point of failure (SPOF) is any part of a system that stops the whole system if it fails.** It has no backup to take over. It can be a server, a network link, a piece of software, a supplier, or a person.

## Single Point of Failure Examples

| Area | Single point of failure | A way to fix it |
|---|---|---|
| Servers | One database with no replica | Add a replica with automatic failover |
| Network | One internet provider | Add a second provider |
| Traffic | One load balancer | Run two in a pair |
| Location | One data center or region | Add a second region |
| DNS | One DNS provider | Add a secondary provider |
| Access | One expired certificate or key | Renew it automatically |
| People | One engineer who knows the system | Write a runbook and share the work |
| On-call | One person who gets every alert | Add a backup to the escalation policy |

The last two are easy to miss because they don't appear on a system diagram.

## How To Find Single Points of Failure

1. Draw the path that a user request takes through your system
2. For each part, ask what happens if it stops right now
3. Mark the parts with no backup
4. Check for shared parts, such as two servers on one power supply
5. Look at past incidents, because the same part often shows up again
6. Turn a part off in a test to confirm that the backup works

## How To Assess the Risk

A fix costs money, so not every SPOF is worth removing. Compare how likely the part is to fail with how much a failure would hurt. A payment database is worth a replica. An internal report server may not be.

## How To Remove a Single Point of Failure

- Add a second copy of the part, also known as redundancy
- Switch to the copy automatically with failover
- Spread the load, so each copy can handle all the traffic if needed
- Test the switch on a schedule, because an untested backup can fail too

## Example Of a Single Point of Failure

An online store runs three web servers but only one database. The web servers are safe because any one of them can fail. Then the database disk fills up and the whole store stops. A replica would have kept it open.
