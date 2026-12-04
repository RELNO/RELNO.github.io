---
workSlug: "hamburg-port-city-model"
title: "Hamburg Port City Model"
subtitle: "Agent-based simulation of cruise passenger transfers in Hamburg"
metaDescription: "We developed an interactive agent-based simulation with HafenCity University and the Hamburg Port Authority to test cruise passenger transfers in Hamburg."
dateModified: "2026-12-04"
order: 56
imageSrc: "projects/20portcity/passenger-agents.jpg"
themes:
  - "city-science"
  - "urbanism"
  - "publication"
badges:
  - label: "Paper: Springer 2020"
    link: "https://doi.org/10.1007/978-3-030-38028-1_7"
  - label: "Paper: ESSA 2021"
    link: "https://doi.org/10.1007/978-3-030-61503-1_55"
  - label: "Chapter: JOVIS 2021"
    link: "https://forschungsportal.hcu-hamburg.de/en/publications/optimising-cruise-passenger-flow-using-abm-first-steps-towards-an/"
  - label: "HCU record"
    link: "https://forschungsportal.hcu-hamburg.de/de/publications/mobility-solutions-for-cruise-passenger-transfer-an-exploration-o-4/"
credits:
  - label: "Year"
    value: "2017–2021"
  - label: "Location"
    value: "Hamburg, Germany"
  - label: "Team"
    value: "Jesús López Baeza, Jörg Rainer Noennig, Vanessa Weber, Arnaud Grignard, Ariel Noyman, Kent Larson, Tri Nguyen-Huu, Sebastian Saxe, Ulrich Baldauf"
  - label: "Collaborators"
    value: "CityScienceLab at HafenCity University Hamburg, Hamburg Port Authority, MIT Media Lab City Science, IRD/UMMISCO"
  - label: "Publications"
    value: "López Baeza, J., Noennig, J. R., Weber, V., Grignard, A., Noyman, A., Larson, K., Nguyen-Huu, T., Saxe, S., & Baldauf, U. (2021). Optimising Cruise Passenger Flow Using ABM: First Steps towards an Urban Digital Twin. In R. Schwegmann, G. Ziemer, & J. R. Noennig (Eds.), Digital City Science: Researching New Technologies in Urban Environments (Perspectives in Metropolitan Research, Vol. 6, pp. 30–43). Berlin: JOVIS.\nLópez Baeza, J., Noennig, J. R., Weber, V., Grignard, A., Noyman, A., Larson, K., Nguyen-Huu, T., Saxe, S., & Baldauf, U. (2021). Testing Optimization Scenarios of Cruise Passenger Ground Transportation Using Agent-Based Models and Crowd-Sourced Data. In P. Ahrweiler & M. Neumann (Eds.), Advances in Social Simulation (ESSA 2019, Springer Proceedings in Complexity, pp. 583–588). Springer, Cham.\nLópez Baeza, J., Noennig, J. R., Weber, V., Grignard, A., Noyman, A., Larson, K., Saxe, S., & Baldauf, U. (2020). Mobility Solutions for Cruise Passenger Transfer: An Exploration of Scenarios Using Agent-Based Simulation Models. In B. Müller & G. Meyer (Eds.), Towards User-Centric Transport in Europe 2 (Lecture Notes in Mobility, pp. 89–101). Springer, Cham."
carouselItems:
  - type: "image"
    src: "projects/20portcity/terminal-simulation.jpg"
    alt: "Hamburg cruise terminal simulation with passenger movements on a map and charts for check-in and boarding"
    caption: "Terminal-level simulation tracking passenger arrival, check-in, and boarding queues."
  - type: "image"
    src: "projects/20portcity/city-scale-simulation.webp"
    alt: "Overhead simulation view showing agents moving across Hamburg’s street network"
    caption: "Simulated passengers on the streets around Hamburg Central Station."
  - type: "video"
    src: "projects/20portcity/passenger-transfer-simulation.mp4"
    poster: "projects/20portcity/terminal-dashboard.webp"
    caption: "The simulation dashboard tracks passenger activity and boarding."
---

A large share of cruise tourists visiting Hamburg arrive through Hamburg Central Station, turning the station and surrounding streets into a multimodal bottleneck where wayfinding and ground transfers strain both the city and port operations. Working with the CityScienceLab at HafenCity University and the Hamburg Port Authority, we developed the Port City Model, an interactive agent-based simulation platform conceived as a first step toward an urban digital twin for the port-city system, alongside related Hamburg collaborations such as [CityScope Grasbrook](/work/cityscope-grasbrook.html).

To capture passenger movement from the perspective of comfort and transfer efficiency, we combined telecom tracking records, geo-located social media posts, person-counting sensors, and vehicle parking data inside a spatial agent-based simulation linked to a [CityScope](/work/cityscope.html) interactive display. The model follows individual passenger agents along streets, transit stops, and transfer corridors between Central Station and the city’s cruise terminals, then tracks check-in, queuing, and boarding flows inside the terminal.

Port planners and municipal stakeholders used the interface to test alternative ground-transport schedules, shuttle routings, and terminal queuing configurations side by side. By connecting city-scale street movement directly to terminal-scale boarding dynamics, the platform gave diverse agencies a shared medium to diagnose spatial orientation bottlenecks and compare transfer interventions before operational deployment.
