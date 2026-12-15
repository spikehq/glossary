---
excerpt: Alert Enrichment is the process of automatically adding relevant context and information to alerts before they reach responders.
term: Alert Enrichment
---
## What Is Alert Enrichment

Alert Enrichment is the process of automatically adding relevant context and information to alerts before they reach responders. It pulls in data from various sources to provide a more complete picture of the issue and its potential impact.

## Why Is Alert Enrichment Important

Alert Enrichment gives responders the context they need to understand and address issues quickly. It reduces time spent gathering basic information, helps with accurate prioritization, and provides insights that might not be obvious from the alert alone.

## Example Of Alert Enrichment

A basic "disk space critical" alert gets enriched with information about which services run on that server, recent changes that might have caused the issue, contact details for the application owner, and links to relevant runbooks.

## How To Implement Alert Enrichment With Spike

- Title Remapper builds a clear incident title from the payload your monitoring tool sends.
- Alert routing rules can set the priority and severity when the incident is created.
- Playbooks can add links, such as a runbook or a pull request.
- The incident page shows how often the incident has repeated and how it was resolved before.

Read more about [Title Remapper](https://docs.spike.sh/alerts/title-remapper). You can try it with a free [Spike](https://app.spike.sh/signup) trial.
