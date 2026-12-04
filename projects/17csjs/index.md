---
workSlug: "cityscope-js"
title: "CityScope JS"
subtitle: "Browser-Based Urban Modeling and Simulation"
metaDescription: "CityScope JS is the open-source web interface for building, editing, and visualizing CityScope urban models in a browser or on a projection table."
dateModified: "2026-12-04"
order: 110
imageSrc: "projects/17csjs/0.jpg"
themes:
  - "city-science"
  - "publication"
  - "talk"
badges:
  - label: "Thesis"
    link: "https://dspace.mit.edu/handle/1721.1/145128"
  - label: "Code"
    link: "https://github.com/CityScope/CS_cityscopeJS"
  - label: "Documentation"
    link: "https://cityscope.github.io/"
credits:
  - label: "Year"
    value: "2017–present"
  - label: "Team"
    value: "Ariel Noyman, Yuke Zheng, Ronan Doorley, Luis Alonso, Arnaud Grignard, Yasushi Sakai, Markus ElKatsha, Kent Larson"
  - label: "Collaborators"
    value: "City Science Group, MIT Media Lab and the City Science Network"
  - label: "Publication"
    value: "Noyman, A. (2022). CityScope: An Urban Modeling and Simulation Platform (Section 2.2.7). Doctoral dissertation, Program in Media Arts and Sciences, Massachusetts Institute of Technology."
  - label: "Talk"
    value: "Urban Modeling and Simulation, Foster + Partners, London, 2023"
carouselItems:
  - type: "video"
    src: "projects/17csjs/csjs-corktown-reduced.mp4"
    mime: "video/mp4"
    poster: "projects/20corktown/corktown-poster.jpg"
    autoplay: true
    muted: true
    loop: true
    preload: "metadata"
    caption: "Interactive land-use modeling for Detroit's Corktown district."
  - type: "image"
    src: "projects/17csjs/0.jpg"
    alt: "A participant moves a building piece on a brightly projected CityScope table."
  - type: "image"
    src: "projects/17csjs/1.jpg"
    alt: "Cutaway of a CityScope installation showing the projector, tabletop and scanner below."
---

Physical [CityScope](/work/cityscope.html) tables make urban data tangible, yet custom projectors, cameras, and tabletop hardware are costly to build and hard to bring into every neighborhood. Beginning with browser prototypes in 2017 and accelerating during the [Grasbrook urban design competition](/work/cityscope-grasbrook.html) in 2019, we developed CityScope JS to bring the entire modeling, simulation, and feedback loop into a standard web browser.

The interface organizes CityScope workflows into three parts. A grid editor lets teams geo-locate an intervention site, define custom land-use and building typologies under the shared schema, and register a [cityIO](/work/cityio.html) endpoint. An interactive workspace then lets planners and residents paint land uses, building heights, open spaces, and transit corridors on a 3D map with simple gestures, sending each edit to backend modules and returning updated performance charts, accessibility heatmaps, and mobility flows. A projection mode renders those same live layers onto physical tabletop models without duplicating analysis code.

By decoupling visualization from specialized hardware, CityScope JS lowered the barrier for partner labs and municipalities to launch their own models. We deployed it across projects including [Corktown in Detroit](/work/corktown-urban-performance.html), Grasbrook in Hamburg, East Palo Alto, Ho Chi Minh City, Guadalajara, and Jerusalem, turning CityScope into a platform accessible from either a conference table or a phone.
