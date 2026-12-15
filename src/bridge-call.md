---
excerpt: "A bridge call is a live conference call where responders work on an incident together. See who joins, how it runs, and how it differs from a war room."
term: Bridge Call
related:
  - war-room
  - incident-commander
  - initial-response
---
## What Is a Bridge Call?

**A bridge call is a live conference call where the people fixing an incident work together in real time.** In incident management, it is also called an incident bridge or a bridge line. Responders join one call, share what they see, and agree on the next step.

The name comes from telephone conferencing, where a "bridge" connects several phone lines into a single call. Today it is usually a Google Meet, Zoom, or Microsoft Teams link.

## Bridge Call vs. War Room

A bridge call is the call itself. A [war room](https://spike.sh/glossary/war-room/) is the wider space for the incident, which can include a call, a chat channel, dashboards, and a physical room. A virtual war room usually has a bridge call inside it.

## When Do You Need a Bridge Call?

- The incident affects customers and has no clear cause yet
- More than one team has to act
- Updates in chat are too slow or hard to follow

A single engineer with a known fix rarely needs one.

## Who Joins a Bridge Call?

- **[Incident commander](https://spike.sh/glossary/incident-commander/):** runs the call and makes decisions
- **Subject matter experts:** investigate and apply the fix
- **Scribe:** writes down the timeline, decisions, and owners
- **Communications lead:** updates customers and stakeholders

## Example Of a Bridge Call

Checkout fails for customers in two regions. The incident commander opens a bridge call with the database, network, and support teams. The database engineer finds that the connection limit has been reached and raises it. Support posts an update while the scribe records each step. The call ends once error rates are back to normal.

## Tips For a Good Bridge Call

- Use the same link or a link created from the incident, so nobody has to search for it
- Open with a short summary: what is affected, since when, and who is leading
- Give each task to one named person
- Let people leave when their part is done
- Keep the discussion of causes and lessons for the [post-incident review](https://spike.sh/glossary/post-incident-review-pir/)

## How To Start a Bridge Call With Spike

Spike creates a Google Meet link from the incident page. You can invite the current responders, escalation members, or the whole team. A personal room link works too. See [how war rooms work in Spike](https://docs.spike.sh/collaboration/war-rooms).
