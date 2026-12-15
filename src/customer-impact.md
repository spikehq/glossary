---
excerpt: "Customer impact is how an incident affects the people who use your service. See how to measure it, impact levels, and how to describe it in an update."
term: Customer Impact
related:
  - user-impact
  - service-impact
  - business-impact-analysis-bia
---
## What Is Customer Impact?

**Customer impact is the effect an incident has on the people who use your service.** It covers how many customers are affected, what they can no longer do, and how long it lasts.

A "customer-impacting" incident is one that customers can notice. A failed backup server is an incident too, but it has no customer impact if the main server still works.

## How To Measure Customer Impact

| Question | What to look at |
|---|---|
| How many? | Number or share of affected customers |
| What is broken? | Core action, such as payment, or a minor feature |
| How long? | Time from the first error to the fix |
| Who? | All customers, one region, or one plan |
| Is there a workaround? | Yes, partly, or no |
| What did it cost? | Lost orders, refunds, or SLA credits |

## Customer Impact Levels

| Level | What customers see | Typical priority |
|---|---|---|
| High | A core action fails for a large share of customers | [P1](https://spike.sh/glossary/p1-priority-one/) |
| Medium | A feature fails or the service is slow | [P2](https://spike.sh/glossary/p2-priority-two/) |
| Low | A small issue with a workaround | [P3](https://spike.sh/glossary/p3-priority-three/) |
| None | Nothing | P4 or lower |

Each company sets its own limits. Clear numbers such as "over 10% of customers" make the choice quicker during an incident.

## Customer Impact vs. Business Impact

Customer impact is what your customers go through. Business impact is what it means for your company, such as lost revenue or a broken contract. One often leads to the other. A ten-minute login issue at 3 AM can affect few customers and still break an SLA with a large one.

## Example Of Customer Impact

A payment service fails for 40 minutes. About 15,000 customers try to pay and can't. Browsing and login still work. The team rates the impact as high, because payment is a core action with no workaround.

## How To Describe Customer Impact In an Update

A useful update says who is affected, what they can't do, and what still works:

> "Since 14:05 UTC, about 20% of customers in Europe can't complete card payments. Bank transfers still work. We have found the cause and expect a fix by 15:00."

Avoid technical terms such as "elevated 5xx errors". A [status page](https://spike.sh/glossary/status-page/) is a good place to post it, because customers check there first.

## How To Reduce Customer Impact

- Detect issues before customers report them
- Roll back first and look for the cause later
- Turn off the broken feature so the rest keeps working
- Tell customers early, even if you don't have the full answer
