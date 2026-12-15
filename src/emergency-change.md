---
excerpt: "An emergency change is an urgent IT change made to fix or prevent a major incident. See examples, the process, and how it differs from a normal change."
term: Emergency Change
related:
  - emergency-change-advisory-board-ecab
  - change-management
  - hotfix
---
## What Is an Emergency Change?

**An emergency change is a change to an IT system that cannot wait for the usual approval process.** It is made to fix a major incident or to stop one that is about to happen. The approval is faster, but the change is still approved and recorded.

## Emergency Change Examples

- A security patch for a flaw that attackers are already using
- A [hotfix](https://spike.sh/glossary/hotfix/) for a bug that stops customers from paying
- A replacement for a failed database server
- A firewall rule that blocks an ongoing attack
- The renewal of a certificate that has expired

Emergency patching is a common type. A routine patch can wait for the next maintenance window, while an emergency patch cannot.

## Standard vs. Normal vs. Emergency Change

These are the three change types in ITIL:

| Type | Risk | Approval |
|---|---|---|
| Standard | Low and well known | Approved in advance |
| Normal | Varies | Reviewed before the change |
| Emergency | High if you wait | Fast approval by a small group |

## Emergency Change Process

1. **Confirm that it is urgent.** Check the impact of waiting for the normal process.
2. **Get a fast approval.** This often comes from an [emergency change advisory board (ECAB)](https://spike.sh/glossary/emergency-change-advisory-board-ecab/) or one named person.
3. **Test what you can.** Even a short test on staging can catch a mistake.
4. **Prepare a rollback.** Write down how to undo the change.
5. **Make the change and watch.** Keep an eye on error rates and user reports.
6. **Complete the record.** Add the details that were skipped during the rush.
7. **Review it.** Ask why the change was urgent and how to avoid the next one.

## When Is a Change Not an Emergency?

A missed deadline or poor planning does not make a change an emergency. If the share of emergency changes keeps going up, it can be a sign that the normal process is too slow or that people use this route to skip the queue.

## Emergency Changes During a Blackout Period

A [blackout period](https://spike.sh/glossary/blackout-period/) stops planned changes. Emergency changes are usually the exception, with approval from a senior person.
