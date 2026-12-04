---
workSlug: "gridnberg"
title: "Gridnberg"
subtitle: "Topography-aware pedestrian routing for New York City"
metaDescription: "Gridnberg enriches 313,184 New York City sidewalk and footpath segments with municipal elevation data to compare distance, comfort, and accessible routes."
dateModified: "2026-12-04"
order: 5
imageSrc: "projects/26gridnberg/gridnberg.jpeg"
themes:
  - "city-science"
  - "publication"
badges:
  - label: "arXiv preprint"
    link: "https://arxiv.org/abs/2607.22523"
  - label: "Web app"
    link: "https://relno.github.io/gridnberg/"
  - label: "Code"
    link: "https://github.com/RELNO/gridnberg"
  - label: "Data"
    link: "https://github.com/RELNO/gridnberg/tree/main/outputs"
  - label: "Source network"
    link: "https://doi.org/10.1038/s44284-025-00383-y"
credits:
  - label: "Year"
    value: "2026"
  - label: "Location"
    value: "New York City"
  - label: "Team"
    value: "Ariel Noyman"
  - label: "Collaborators"
    value: "City Science Center, MIT Media Lab"
  - label: "Publication"
    value: "Noyman, A. (2026). Gridnberg: A Topography-Aware Pedestrian Routing Dataset for New York City. arXiv:2607.22523."
  - label: "References"
    value: "Sevtsuk, A., Basu, R., Liu, L., Alhassan, A., & Kollar, J. (2026). Spatial distribution of foot traffic in New York City and applications for urban planning. Nature Cities, 3(2), 136–145.\nNew York City Office of Technology and Innovation (2024). NYC Planimetric Database: Elevation Points."
carouselItems:
  - type: "image"
    src: "projects/26gridnberg/gridnberg.jpeg"
    alt: "Gridnberg map comparing distance, accessibility-sensitive, and comfort-oriented pedestrian routes across New York City"
---
Cities are rarely flat, yet urban network models usually flatten streets into two-dimensional graphs, treating equal horizontal segments alike even when one climbs steeply. Gridnberg ("grid-n-berg," grid and mountain) is a topography-aware pedestrian routing dataset and web application for New York City that brings local elevation and directional slope penalties into citywide walkability analysis.

We enriched the 315,577-segment NYCWalks sidewalk, crosswalk, and footpath network with vertex-level elevations from the 2022 New York City Planimetric Database, filtering 1,471,855 raw records down to 387,566 roadbed spot and bridge points to avoid rooftop and water bias. For each geometry vertex, we averaged elevation observations within a 50-meter radius and retained only segments with complete vertex support, preserving 313,184 segments (99.24%) and 187,657 nodes spanning -0.33 to 121.09 meters in elevation.

Using direction-specific cumulative ascent and descent, we compute three routing costs for each directed edge: horizontal distance, a comfort-oriented slope score, and an accessibility-sensitive slope score with steeper penalties above 5% and 8.33% grade breakpoints. Across the released network, 40,064 segments (12.79%) contain a local grade of at least 5%, 21,430 (6.84%) reach 8.33% or higher, and 14,895 (4.76%) incur a directional slope penalty. Route comparisons in St. George and Morningside Heights show how detours of 2.3% to 5.5% in length can substantially cut cumulative climb and maximum grade, while also surfacing 470 extreme-grade artifacts where a 50-meter window mixes bridge decks and ground points or short steps amplify noise.

In the web application, a walk from the 181st Street A station to the Little Red Lighthouse in Washington Heights illustrates how route choice shifts while the endpoints stay fixed. Distance routing counts horizontal meters traveled, whereas the comfort and accessibility profiles favor longer, gentler approaches and change cost when the trip is reversed.
