---
excerpt: "Gold, silver, and bronze command is a three-level structure for major incidents. See what each commander does, with an IT outage example."
term: Gold-Silver-Bronze Command Structure
related:
  - incident-command-system-ics
  - incident-commander
  - chain-of-command
---
## What Is Gold, Silver, And Bronze Command?

**Gold, silver, and bronze command is a three-level structure for running a major incident.** Gold sets the strategy, silver plans how to carry it out, and bronze does the work on the ground. It comes from the UK emergency services and is also used for large IT incidents.

The levels describe roles and not rank. A junior person with the right skills can act as a commander.

## What Does Each Level Do?

| Level | Also called | Main question | In an IT outage |
|---|---|---|---|
| Gold | Strategic | What are we trying to achieve? | CTO or another senior leader |
| Silver | Tactical | How will we do it? | Incident commander |
| Bronze | Operational | What do we do right now? | Team leads and engineers |

## What Is Gold Command?

The gold commander sets the goals and limits. One goal might be "protect customer data first, even if the site stays down". Gold approves major costs, speaks to the board, and is usually away from the scene. Gold does not direct engineers.

## What Is Silver Command?

The silver commander turns the goals into a plan. Silver coordinates the teams, sets priorities, and keeps gold informed. In an IT team, this is close to the role of an [incident commander](https://spike.sh/glossary/incident-commander/).

## What Is a Bronze Commander?

A bronze commander leads one team or area, such as databases or customer support. They carry out their part of the plan and report progress to silver. There can be several bronze commanders at the same time.

## Example In an IT Outage

A cloud region fails and takes an online bank offline. Gold decides that payments must come back before anything else. Silver plans a move to another region and assigns the work. One bronze lead moves the database, another redirects traffic, and a third updates customers. Payments return after 50 minutes.

## Gold-Silver-Bronze vs. Incident Command System

The [incident command system (ICS)](https://spike.sh/glossary/incident-command-system-ics/) comes from the United States. It has one incident commander with sections such as operations, planning, and logistics. Gold-silver-bronze splits the work by level of decision instead.

## When To Use It

It can suit an incident that affects several teams and needs decisions from senior leaders. For a smaller incident, one incident commander is usually enough. Three levels would slow things down.
