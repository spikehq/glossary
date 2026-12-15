---
excerpt: "Service degradation means a service still works but performs worse than normal. See what causes it, how it differs from an outage, and an example."
term: Service Degradation
related:
  - outage
  - widespread-outage
  - service-restoration
---
## What Is Service Degradation?

**Service degradation means a service is still running but performs worse than normal.** Pages load slowly, requests fail now and then, or one feature stops working while the rest stays up. Users can still get in, but the experience falls below what they expect.

You will often see the same idea on status pages as "degraded performance" or "partially degraded service".

## Service Degradation vs. Outage

The difference is whether people can still use the service.

| | Service degradation | Outage |
|---|---|---|
| Availability | Up, but slower or limited | Down for some or all users |
| What users notice | Delays, errors, missing features | Nothing loads or works |
| How it is found | Latency and error rate alerts | Uptime checks and user reports |
| Common priority | P2 or P3 | P0 or P1 |

A degraded service can turn into an [outage](https://spike.sh/glossary/outage/) if the cause keeps growing, so it is worth an alert of its own.

## What Causes Service Degradation?

- A traffic spike that uses up CPU, memory, or database connections
- A slow or failing third-party service, such as a payment provider
- A recent deployment or configuration change
- A slow database query or a full disk
- A network problem in one region

## Example Of Service Degradation

An online store runs a flash sale. The site stays up, but search times out and checkout takes 20 seconds instead of two. Orders still go through at a lower rate. The team marks the checkout service as degraded on its [status page](https://spike.sh/glossary/status-page/), adds database capacity, and watches response times return to normal.

## How To Detect Service Degradation

Uptime checks alone can miss it because the service still responds. These signals are more useful:

- Response time at the 95th or 99th percentile, not only the average
- Error rate as a share of all requests
- Queue length and database connection use
- Business numbers such as completed checkouts per minute
