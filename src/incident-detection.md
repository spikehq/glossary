---
excerpt: "Incident detection is how a team finds out that something is wrong. See the main methods, detection vs. response, and how to detect issues sooner."
term: Incident Detection
related:
  - mean-time-to-detect-mttd
  - incident-identification
  - anomaly-detection
---
## What Is Incident Detection?

**Incident detection is how a team finds out that a system is failing, slow, or under attack.** The signal can come from a monitoring tool, a security tool, or a customer who writes to support. Detection is the first step, so every minute saved here makes the whole incident shorter.

## How Incidents Are Detected

| Method | What it catches | Weak spot |
|---|---|---|
| Uptime checks | A site or API that does not respond | Misses slow or partly broken features |
| Metric thresholds | High CPU, errors, or response time | Needs tuning to avoid noise |
| Log monitoring | Error messages and failed logins | Needs clear log messages |
| [Anomaly detection](https://spike.sh/glossary/anomaly-detection/) | Unusual patterns with no fixed limit | Can flag normal changes |
| Synthetic tests | Broken steps, such as login or checkout | Covers only the steps you script |
| User reports | Anything your tools do not see | Users are already affected |

## Incident Detection And Response

Detection finds the problem. Response fixes it. The steps in between are easy to overlook:

1. **Detect:** a tool or person sees a signal
2. **Alert:** the right person is told
3. **Confirm:** they check that it is real
4. **Respond:** the team contains and fixes the issue
5. **Learn:** the team improves the checks

In security, "detection and response" also refers to tools and services that look for attacks and act on them.

## How To Measure Detection

[Mean time to detect (MTTD)](https://spike.sh/glossary/mean-time-to-detect-mttd/) is the average time from the start of an incident to the moment it is found. It is also useful to count how often customers report an issue before your tools do.

## Example Of Incident Detection

A release makes the search page slow. The uptime check still passes because the page loads. Two minutes later a response time alert fires, and the on-call engineer rolls the release back. Without that second check, the first signal would have been a support ticket.

## How To Detect Incidents Sooner

- Watch errors and speed as well as server health
- Add a check for each step that earns money, such as signup and payment
- Send alerts to a person and not only to a dashboard
- After each incident, ask which signal came first and whether you had an alert for it

## Where Spike Fits In

Spike does not monitor your systems. It connects to the tools that do, with 180+ integrations, and turns their alerts into incidents. It then alerts the on-call person by phone, SMS, Slack, and other channels. See [how to set up an integration](https://docs.spike.sh/integrations-guideline/create-integration-and-service-on-dashboard).
