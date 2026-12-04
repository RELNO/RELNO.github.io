---
workSlug: "travelagent"
title: "TravelAgent"
subtitle: "Generative Agents for Urban Design"
metaDescription: "TravelAgent places eye-level generative pedestrian agents inside 3D architectural and urban scenes to test wayfinding, spatial legibility, and navigation."
dateModified: "2026-12-04"
order: 20
imageSrc: "projects/24travelagent/0.jpg"
themes:
  - "city-science"
  - "publication"
  - "talk"
badges:
  - label: "Paper"
    link: "https://doi.org/10.1177/23998083251360458"
  - label: "arXiv preprint"
    link: "https://arxiv.org/abs/2412.18985"
  - label: "Project page"
    link: "https://relno.github.io/travelAgent/"
  - label: "Code"
    link: "https://github.com/RELNO/travelAgent.git"
  - label: "Video"
    link: "https://www.youtube.com/watch?v=ZabGk8Zl2QM"
  - label: "Talk video"
    link: "https://www.youtube.com/watch?v=1y7Oa1Kv7bI"
  - label: "Podcast"
    link: "https://www.youtube.com/watch?v=vPMkZWntUf8"
  - label: "LinkedIn post"
    link: "https://www.linkedin.com/posts/arielnoyman_urbandesign-ai-generativeagents-activity-7280652464071094272-R3ux"
credits:
  - label: "Year"
    value: "2024–2026"
  - label: "Team"
    value: "Ariel Noyman, Kai Hu, Kent Larson"
  - label: "Collaborators"
    value: "City Science Center, MIT Media Lab"
  - label: "Publications"
    value: "Noyman, A., Hu, K., & Larson, K. (2026). TravelAgent: Generative Agents in the Built Environment. Environment and Planning B: Urban Analytics and City Science, 53(2), 377–397.\nNoyman, A., Hu, K., & Larson, K. (2024). Generative-Agents Simulator for Human Behavior Analysis in Design Environments. GAMA Days Conference."
  - label: "Talks"
    value: "Generative Agents in the Built Environment, Urban Tech Summit, Cornell Tech, Cornell University, New York, NY, 2025\nGenerative Agents in the Built Environment, NYU Tandon School of Engineering, New York, NY, 2025\nAI Agents and Urban Planning, Urban AI Conversation #22, Urban AI, 2025\nGenerative ABM (Keynote), GAMA Days Conference, 2024"
carouselItems:
  - type: "link"
    src: "https://i.ytimg.com/vi/ZabGk8Zl2QM/hqdefault.jpg"
    link: "https://www.youtube.com/watch?v=ZabGk8Zl2QM"
    caption: "Watch TravelAgent video"
  - type: "image"
    src: "https://relno.github.io/travelAgent/static/figs/ta-scheme.png"
    caption: "TravelAgent system scheme"
  - type: "link"
    src: "https://i.ytimg.com/vi/vPMkZWntUf8/hqdefault.jpg"
    link: "https://www.youtube.com/watch?v=vPMkZWntUf8"
    caption: "Watch TravelAgent podcast"
  - type: "link"
    src: "https://www.youtube.com/watch?v=1y7Oa1Kv7bI"
    autoplay: false
    caption: "AI Agents and Urban Planning"
  - type: "image"
    src: "https://relno.github.io/travelAgent/static/figs/ta-path-3D.png"
    caption: "Path visualization in the 3D experiment environment"
  - type: "image"
    src: "https://relno.github.io/travelAgent/static/figs/ta-paths-all-scenarios.png"
    caption: "Agent paths and decision points across scenarios"
  - type: "image"
    src: "https://relno.github.io/travelAgent/static/figs/ta-top-words.png"
    caption: "Term frequency analysis of agent planning streams"
  - type: "image"
    src: "https://relno.github.io/travelAgent/static/figs/ta-sentiment.png"
    caption: "Sentiment analysis across agent paths"
---
Traditional pedestrian models move crowds along shortest paths using fixed rules, while field observations and user surveys can only study spaces after they are built. We built TravelAgent to test how eye-level generative agents perceive, navigate, and react to proposed architectural and urban spaces before construction.

## Method

Early trials taught us what an autonomous pedestrian needs in order to orient itself. When we tested agents on existing street-level photography in Kendall Square, viewpoints sat in the middle of the roadway rather than on sidewalks and could not represent unbuilt designs or shifting weather. In a 3D laboratory interior, agents relying solely on immediate camera views repeatedly wandered into corners and revisited corridors they had already checked.

We replaced street photography with lightweight, semantically segmented 3D massing models paired with generated first-person streetscapes. At each step, an agent receives its eye-level view, object-distance and collision warnings, an optional compass cue, and a "discovery map" showing where it has already walked alongside a running text memory. Using structured reasoning, the agent describes what it sees, plans its next move in natural language, issues a step or stop command, and updates its memory.

## Findings

To test how environmental cues and personas shape wayfinding, we ran 100 simulations totaling 1,898 agent steps across a virtual commute to a subway station, followed by open-ended subtasks such as finding a coffee shop or meeting a friend when train service was unavailable. Scenarios varied season, lighting, and location across summer mornings, snowy winter mornings, summer nights in Kendall Square, and a Tokyo streetscape, with varied male and female personas.

Overall, 76% of agents reached the subway station within the step limit. Nighttime runs had the highest failure rate and the widest scatter of decision points under low visibility, while winter runs produced tighter paths that converged earlier. Across 91,340 words of plans, 156,663 words of memory, and 219,742 words of observations, agents frequently noted architectural cues and materials such as "bricks," "glass," "building," and "obstacle." Yet even when detours and shortcuts were available, agents tended to remain on the main road, reflecting strong sensitivity to initial instructions.

Sentiment scoring of the agents' logs showed that failed runs clustered around repeated search loops and negative phrasing, pinpointing dark or ambiguous street segments. In urban design, those failed trajectories are often more informative than successful ones, exposing where signage, lighting, or sightlines break down. We later extended this line of work to unbuilt historic masterplans in [Saint-Dié Reimagined](/work/saint-die-reimagined.html) and shifted reasoning from individual pedestrians to network junctions in [Reasoning networks](/work/reasoning-networks.html).
