---
workSlug: "emergence"
title: "Emergence"
subtitle: "Emerging technologies in emerging emergencies: Can cities respond while a crisis is still unfolding?"
order: 2
imageSrc: "projects/26emergence/living-systems.jpg"
metaDescription: "Ariel Noyman on what CityScope, crisis informatics, and AI-assisted development tell us about building urban tools during emergencies."
dateModified: "2026-12-04"
themes:
  - "writing"
  - "publication"
  - "talk"
  - "city-science"
keywords:
  - "Emergence"
  - "Situational urban digital twins"
  - "Emergency response"
  - "Agentic interfaces"
badges:
  - label: "MIT Media Lab project"
    link: "https://www.media.mit.edu/projects/city-science-emergence/overview/"
credits:
  - label: "Date"
    value: "December 1, 2026"
  - label: "Talk"
    value: "Emergence: Emergency Response Platforms for Cities Under Stress, City Science Summit, Donostia–San Sebastián, Spain, November 2026"
carouselItems:
  - type: "image"
    src: "projects/26emergence/living-systems.jpg"
    alt: "Clusters of orange symbols spread across a dark grid"
---

In 2016, our team at MIT and HafenCity University adapted CityScope, a sociotechnical platform for urban planning, to a question Hamburg had to answer quickly. Where could the city accommodate thousands of newly arrived refugees? The question changed what we needed to model, who needed to be in the room, and what people needed to be able to do with the model. FindingPlaces brought municipal land data, planning constraints, and local knowledge together around an interactive table where residents and officials could examine possible sites. ([Noyman et al., 2017](https://arxiv.org/abs/1811.10123))

I keep coming back to the timing of that work. Much of the technical capacity was already in place when the question arrived, and the tools took shape in response to it. A decade later, faster AI systems are changing how much work it takes to build and revise software. If cities can draw on usable data and people who understand it, how much of the next tool could they build while the emergency is still unfolding?

<figure class="project-video">
  <video muted loop playsinline preload="none" width="1440" height="810" poster="/projects/26emergence/living-systems.jpg" aria-label="Clusters of symbols form and disperse across a grid"><source src="/projects/26emergence/living-systems.mp4" type="video/mp4" /></video>
</figure>

## Building Takes Time

Crisis informatics has examined how information systems take shape under the time pressures of an emergency. In their study of mapping after the 2015 Nepal earthquake, Soden and Palen traced how humanitarian organizations and government agencies shared spatial data and developed new working relationships in the course of the response. An emergency can change the arrangements through which information is collected and used, even as the people involved are trying to make sense of what happened. ([Soden and Palen, 2016](https://doi.org/10.1145/2858036.2858545))

Writing software has often required more lead time than an emergency allows. That is one reason response teams prepare tools such as flood models, earthquake simulations, and pandemic response applications in advance. Faster AI-assisted development makes a different sequence possible for some of these tasks. A need becomes apparent, a team builds a first version around it, and responders help revise the tool while the decision is still open.

<figure class="project-video">
  <video muted loop playsinline preload="none" width="1152" height="648" poster="/projects/26emergence/emerging-systems.webp" aria-label="Action words pulse through a field of symbols"><source src="/projects/26emergence/emerging-systems.mp4" type="video/mp4" /></video>
</figure>

## Modeling a Situation

In my research, I examined how a model could become something people work on together. A planner could change a proposal, run a simulation, and make the result available for others to question. A **Situational Urban Digital Twin** applies that approach to a bounded decision. In a flood, for example, the model might consist of a road network, a record of known closures, and a list of health facilities whose status is being updated. The decision at hand determines which parts of the city the model needs to represent. ([Noyman, 2022](https://www.media.mit.edu/publications/cityscope/), [MIT City Science research overview](https://www.media.mit.edu/projects/city-science-emergence/overview/))

Shared data models make it easier to connect records held by different agencies. A closure report and a transport map have to refer to the same road segment before they can be used together for routing. An agentic interface can use those relationships to translate a question into a series of queries or calls to analytical tools. Boston has piloted a way for AI assistants to find and query datasets through its open data portal using the Model Context Protocol. ([Fast Company, 2026](https://www.fastcompany.com/91504876/boston-cio-santi-garces-on-ai-agents-mcp-open-data))

Asked which clinics are still reachable from a neighborhood during a flood, an agent could query the facility register, retrieve the latest closures, and run a routing analysis. The resulting map should show when the inputs were updated, which closures were confirmed, and where the model had to make an assumption. A route may look passable because the agency responsible for it has yet to report a closure. Someone with local knowledge needs to be able to see that uncertainty and correct the record.

<figure class="project-video">
  <video muted loop playsinline preload="none" width="1280" height="720" poster="/projects/26emergence/urban-pulse.webp" aria-label="Signals ripple across a city rendered in text"><source src="/projects/26emergence/urban-pulse.mp4" type="video/mp4" /></video>
</figure>

## Planning for Emergence

In Conway’s Game of Life, introduced in 1970, simple rules applied locally produce structures that move and interact across a grid. In cities, wider patterns arise from many decisions made in particular places. When a bridge closes, people change their routes, demand shifts to other facilities, and a neighborhood that appeared well served can lose access. The emergency changes both the relationships the model was built to describe and the questions people bring to it. I have written before about what planning can teach us about governing systems whose behavior is only partly legible. A crisis makes that problem immediate. ([A Computer Might Be a City](/work/a-computer-might-be-a-city.html))

<figure class="project-video">
  <video muted loop playsinline preload="none" width="960" height="540" poster="/projects/26emergence/game-of-life.webp" aria-labelledby="emergence-life"><source src="/projects/26emergence/game-of-life.mp4" type="video/mp4" /></video>
  <figcaption id="emergence-life">Conway’s Game of Life.</figcaption>
</figure>

## What the Cases Show

Over a decade of work with our City Science Network, we have seen how different cities respond to crises. Some questions could be answered by redirecting an existing data pipeline. Others required collecting new evidence, making a planning assumption explicit, or designing an interface through which people could evaluate alternatives together. These projects show where faster software development might make a difference and where the work depends on knowledge and relationships that take time to build.

<figure class="project-video">
  <video muted loop playsinline preload="none" width="1280" height="720" poster="/projects/26emergence/urban-planning-themes.webp" aria-label="An animation connects emergent emergencies, urban and territorial planning, and emergent technologies"><source src="/projects/26emergence/urban-planning-themes.mp4" type="video/mp4" /></video>
</figure>

### Hamburg · FindingPlaces

In Hamburg, we redirected work on a proposed innovation district to help the city identify sites for refugee housing. We mapped vacant land and built two interactive tables. One gave participants a citywide view of existing accommodations. At the other, they could place LEGO markers on a district map, check zoning and estimated capacity, and record comments. By September 2016, participants had identified more than 150 potential sites, and city officials had begun expedited review of 40. ([Shifting Priorities, Finding Places](/work/shifting-priorities-finding-places.html))

### Andorra · COVID-19 mobility monitoring

During the pandemic, a mobility observatory initially developed for tourism and urban research was repurposed to support a country-scale study of movement and infection. We compared several measures of mobility with transmission over time. The existing observatory gave us a way to ask a new question of data we already knew how to work with. ([Doorley et al., 2022](https://pubmed.ncbi.nlm.nih.gov/34665749/))

### Chile · Wildfire response

During the fires in Biobío and Ñuble, City Lab Biobío supported the regional government with daily satellite analysis and helped launch a public viewer. Fire detections could be read alongside information about settlements, schools, hospitals, and road disruptions. The work gave agencies and the public a common view of what the fires might affect as conditions changed. ([Wildfire data viewer](https://reporteincendios.citylabbiobio.cl/))

### Kharkiv · Reconstruction planning

In Kharkiv, the question was how to support discussion of reconstruction proposals while the consequences of war were still unfolding. The CityScope platform gave local agencies and international partners a shared way to examine what the proposed masterplan would mean for walkability and access to green space. ([Kharkiv Masterplan Visualization Tool](https://www.media.mit.edu/projects/kharkiv-masterplan-visualization-tool/overview/))

### Negev · The Right to Shelter

In the eastern Negev, the team used building footprints, shelter inventories, and community input to estimate shelter access in Bedouin communities during conflict. Users could change the assumed distance to a shelter and see how that affected estimated coverage and the placement of additional shelters. Distance here is an analytical proxy. Capacity, the condition of shelters, and the routes people can actually take require other evidence. ([The Right to Shelter](/work/the-right-to-shelter.html))

## Anticipate, Respond, Recover

To **anticipate** is to make the underlying data and institutional relationships usable before a crisis. To **respond** is to assemble and test a tool against the situation people are actually facing. To **recover** is, in part, to keep what the response taught us. Which records turned out to be incomplete? Which assumptions broke down? What did residents know that our models missed?

I would judge a city’s preparedness in part by what happens when a question falls outside the plan. How quickly can the people who need an answer assemble the evidence, build something they can examine together, and revise it while there is still time for the result to change a decision? In this era of emerging technologies and emerging emergencies, we can rethink what response looks like and what it takes to be ready for the next question.

<figure class="project-video">
  <video muted loop playsinline preload="none" width="1280" height="720" poster="/projects/26emergence/anticipate-respond-recover.webp" aria-labelledby="emergence-response"><source src="/projects/26emergence/anticipate-respond-recover.mp4" type="video/mp4" /></video>
  <figcaption id="emergence-response">Emergency response as a cycle of anticipation, response, and recovery.</figcaption>
</figure>

<script defer src="/projects/26emergence/playback.js"></script>
