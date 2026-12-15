---
excerpt: "Service restoration is the work of getting a service running normally again after an incident. See what it means, common methods, and an example."
term: Service Restoration
related:
  - service-degradation
  - mean-time-to-resolve-mttr
  - containment
---
## What Is Service Restoration?

**Service restoration is the work of getting a service back to normal after an incident.** The focus is on users being able to work again, even if the permanent fix comes later.

When a provider says "service restored", it means the service is available again. It does not always mean that the cause has been fixed.

## Restoration vs. Resolution

| | Restoration | Resolution |
|---|---|---|
| Goal | Get users working again | Remove the cause |
| Method | Often a temporary fix | A permanent change |
| Timing | As soon as possible | Hours, days, or longer |

In ITIL, restoring service is the job of incident management. Finding and removing the cause belongs to problem management.

## Common Ways To Restore Service

- Roll back the last release or configuration change
- Restart the failed service
- Fail over to a standby server or another region
- Turn off the feature that causes the problem
- Restore data from a backup

## Example Of Service Restoration

A new release causes database errors at 3:10 PM. The team rolls back at 3:25 and the application works again at 3:30. Service is restored after 20 minutes. The faulty query is corrected and released two days later, which resolves the issue.

## How To Confirm That Service Is Restored

- Error rate and response time are back to their usual range
- A key user action, such as login or checkout, works in a live test
- Queues and delayed jobs have caught up
- The numbers stay stable for an agreed period before the incident is marked as resolved

Once these checks pass, it is time to update the [status page](https://spike.sh/glossary/status-page/) and plan the [post-incident review](https://spike.sh/glossary/post-incident-review-pir/).
