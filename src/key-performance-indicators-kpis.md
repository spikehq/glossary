---
excerpt: "Incident management KPIs show how quickly and reliably a team detects, responds to, and resolves incidents. See the main KPIs, formulas, and an example."
term: Key Performance Indicators (KPIs)
related:
  - mean-time-to-acknowledge-mtta
  - mean-time-to-resolve-mttr
  - mean-time-to-detect-mttd
---
## What Are Incident Management KPIs?

**Incident management KPIs (key performance indicators) are the numbers that show how well a team detects, responds to, and resolves incidents.** A metric is any number you can measure. A KPI is a metric you have tied to a goal, such as "acknowledge P1 incidents within five minutes".

## Main KPIs For Incident Management

| KPI | What it tells you | How to calculate it |
|---|---|---|
| [Mean time to detect (MTTD)](https://spike.sh/glossary/mean-time-to-detect-mttd/) | How long problems go unnoticed | Total detection time / number of incidents |
| [Mean time to acknowledge (MTTA)](https://spike.sh/glossary/mean-time-to-acknowledge-mtta/) | How quickly someone responds | Total time from alert to acknowledgment / number of incidents |
| [Mean time to resolve (MTTR)](https://spike.sh/glossary/mean-time-to-resolve-mttr/) | How long incidents last | Total time from detection to resolution / number of incidents |
| Incident volume | How often things break | Incidents per week or month |
| Repeat incident rate | Whether fixes last | Repeat incidents / total incidents x 100 |
| Escalation rate | How often the first responder needs help | Escalated incidents / total incidents x 100 |
| Uptime | What customers experience | Time available / total time x 100 |

## Example Of Incident Management KPIs

A team handles four incidents in a month. They take 20, 30, 40, and 70 minutes to resolve, which adds up to 160 minutes. MTTR is 160 / 4 = 40 minutes. The goal is 45 minutes, so the team met it. The 70-minute incident still deserves a closer look because the average hides it.

## KPIs For Problem Management

Problem management looks at causes rather than single incidents. Useful KPIs here are the number of open problems, the average time to find a root cause, and the share of incidents linked to a known problem.

## How To Choose KPIs

- Three to five is usually enough
- Split the numbers by priority, because a P1 and a P4 should not share an average
- Look at trends over months instead of a single week
- Use KPIs to improve the process and not to rank people

## How To Track KPIs With Spike

Spike's MCP server can return MTTA, MTTR, and the integrations with the highest number of incidents for any time window. You can ask for them in plain language from an AI assistant. See the [Spike MCP docs](https://docs.spike.sh/mcp/remote-mcp-server).
