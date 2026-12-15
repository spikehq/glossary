---
excerpt: "AI-assisted incident response uses AI to help people handle incidents faster. See what AI can do, where humans stay in charge, and an example."
term: AI-Assisted Incident Response
related:
  - ai-triage
  - human-in-the-loop-ai-for-incident-response
  - generative-ai-for-incident-response
---
## What Is AI-Assisted Incident Response?

**AI-assisted incident response uses AI to help people find, understand, and fix incidents faster.** The AI gathers context, suggests likely causes, and handles routine steps. A person still makes the important decisions.

## What Can AI Do During an Incident?

| Stage | How AI can help |
|---|---|
| Detection | Spot unusual patterns in metrics and logs |
| [Triage](https://spike.sh/glossary/ai-triage/) | Group related alerts and suggest a priority |
| Investigation | Summarize logs, recent changes, and similar past incidents |
| Communication | Draft status updates and handover notes |
| Review | Build a timeline and a first draft of the post-mortem |

## How AI Reduces Cognitive Load

During an incident, a responder has to read dashboards, answer questions, and remember the steps all at once. AI takes over some of the searching and writing. The responder can then focus on the decision, which is the part that needs experience.

## AI-Assisted vs. Automated Response

| | AI-assisted | [Automated](https://spike.sh/glossary/automated-response/) |
|---|---|---|
| Who decides | A person, with suggestions from AI | A rule that was set earlier |
| Best for | New or unclear incidents | Known and repeatable ones |
| Main risk | A wrong suggestion sounds convincing | A rule runs in the wrong situation |

## Example Of AI-Assisted Incident Response

Checkout errors go up at 4 PM. The on-call engineer asks an AI assistant what changed in the last hour. It finds one release and two similar incidents from last month, both fixed with a rollback. The engineer checks the release, agrees, and rolls it back.

## Where Humans Should Stay In Charge

- Changes to production systems
- Anything that deletes data
- Messages to customers
- Decisions that rest on business context the AI cannot see

AI can be wrong with confidence. It helps to ask for the source of each suggestion, such as the log line or the past incident.

## How To Use AI For Incidents With Spike

- `@Spike` in Slack can create an incident from a thread, add responders, show who is on call, and answer questions about your account.
- Spike's MCP server connects assistants such as Claude, ChatGPT, and Cursor. They can look up incidents, report MTTA and MTTR, and acknowledge or resolve incidents.
- The MCP server cannot delete or archive anything.

See the [Spike MCP docs](https://docs.spike.sh/mcp/remote-mcp-server) and the [Slack app docs](https://docs.spike.sh/alerts/slack).
