---
workSlug: "reasoning-networks"
workAliases:
  - "beyond-the-rulebook"
title: "Reasoning networks"
subtitle: "Decision models guiding pedestrians at spatial network nodes"
seoTitle: "Reasoning networks | Ariel Noyman"
metaDescription: "Node-level decision models guide 500 campus pedestrians and handle subway information-desk requests across varied mobility needs."
dateModified: "2026-12-04"
order: 3
imageSrc: "projects/26agents/campus-simulation-cover.jpg"
stylesheet: "projects/26agents/reasoning-networks.css"
themes:
  - "city-science"
  - "architecture"
  - "urbanism"
keywords:
  - "Network reasoning"
  - "Agent-based modeling"
  - "Pedestrian accessibility"
credits:
  - label: "Year"
    value: "2026"
  - label: "Team"
    value: "Ariel Noyman"
  - label: "Collaborators"
    value: "City Science Center, MIT Media Lab"
  - label: "Publication"
    value: "Noyman, A. (2026). What if Networks Could Reason? Agent Guidance by Decision Models at Spatial Nodes. GAMA Days 2026 Book of Abstracts, p. 90."
badges:
  - label: "Book of abstracts"
    link: "https://gama-platform.org/gama-days-2026/book/"
carouselItems:
  - type: "video"
    src: "projects/26agents/campus-simulation-header.mp4"
    mime: "video/mp4"
    poster: "projects/26agents/campus-simulation-poster.jpg"
    autoplay: true
    muted: true
    loop: true
    preload: "metadata"
    alt: "Campus simulation showing pedestrians receiving directions at junctions"
  - type: "link"
    src: "projects/26agents/campus-decisions.webp"
    link: "projects/26agents/campus-decisions.webp"
    width: 1440
    height: 960
    caption: "Directions for pedestrians with different access needs."
  - type: "image"
    src: "projects/26agents/campus-view.jpg"
    alt: "Aerial view of the MIT Media Lab campus with the proposed ramp"
    caption: "The campus layout used in the simulation."
  - type: "link"
    src: "projects/26agents/station-isometric.webp"
    link: "projects/26agents/station-isometric.webp"
    width: 1200
    height: 1500
    caption: "Isometric station model showing the information desk, ramp, and lift."
  - type: "link"
    src: "projects/26agents/station-results.webp"
    link: "projects/26agents/station-results.webp"
    width: 1200
    height: 1500
    caption: "Response times and accuracy for 30 passenger requests."
---
Most pedestrian movement along a street or concourse is routine, with real choices concentrated at intersections, stairs, and transit desks. In [TravelAgent](/work/travelagent.html), each pedestrian queries a language model at every step to interpret first-person views and decide where to walk. Here we moved reasoning into the network itself: agents follow standard walking rules along links and consult a node-level decision model only when they arrive at a junction or finish checking local signage. Each node selects the next action from the pedestrian's destination, access needs, and recent path, weighed against nearby stairs, ramps, lifts, and signs.

## Campus accessibility

We simulated 500 pedestrians navigating around the MIT Media Lab campus, representing wheelchair users alongside travelers with low vision, limited mobility, or no access constraints. The test layout paired existing stairs with a proposed exterior ramp and an assumed internal lift connection across six decision nodes.

All 500 pedestrians reached their destinations within 5,320 timesteps, requiring 1,724 node-level decisions, an average of 3.45 calls per pedestrian with a median client-measured response latency of 159.3 ms. Wheelchair users relied on the lift for all 41 level changes, whereas eight agents with limited mobility still took stairs despite a stated preference to avoid them.

## Subway information desk

In a second study, we simulated 300 subway passengers and replayed recorded decisions for the 30 travelers who stopped at an information desk with natural-language requests, such as reaching a platform without stairs or finding the airport train. Shared routing rules translated each model response into route guidance or a follow-up clarification.

Comparing a smaller local model against a larger frontier model, median API latency was 223.6 ms versus 1,510.8 ms, a 6.76-fold difference for this task. Initial interpretations were accurate for 28 of 30 requests with the smaller model and 29 of 30 with the larger model, and both yielded identical final route assignments after clarification.

<figure class="project-gallery-item project-video"><video controls muted loop playsinline preload="none" poster="/projects/26agents/comparison-poster.jpg" aria-label="Recorded Jev and GPT-6 Luna station comparison"><source src="/projects/26agents/comparison-horizontal.mp4" type="video/mp4" /><a href="/projects/26agents/comparison-horizontal.mp4">Watch the station comparison.</a></video><figcaption>Train station simulation replaying recorded responses to identical requests under shared routing rules.</figcaption></figure>

## Updating guidance at the node

Placing decision models at spatial junctions lets infrastructure hold short-term memory: a node can record a lift outage once and update directions for every arriving pedestrian. Both studies used simplified layouts and walking heuristics; reported timings reflect API response latency, and the campus experiment did not include an independent accuracy benchmark.
