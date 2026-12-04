---
workSlug: "cityio"
title: "cityI/O"
listTitle: "cityIO"
subtitle: "Cloud-Based Urban Data Platform"
metaDescription: "cityIO is the real-time spatial database and messaging server that synchronizes CityScope tabletop models, web interfaces, AR clients, and urban simulations."
dateModified: "2026-12-04"
order: 120
imageSrc: "projects/17cityio/0.png"
themes:
  - "city-science"
  - "talk"
badges:
  - label: "Thesis"
    link: "https://hdl.handle.net/1721.1/145128"
  - label: "MIT Media Lab project"
    link: "https://www.media.mit.edu/projects/cityio/overview/"
  - label: "Documentation"
    link: "https://cityscope.media.mit.edu/"
  - label: "Code"
    link: "https://github.com/CityScope/CS_cityIO_Frontend"
credits:
  - label: "Year"
    value: "2015–present"
  - label: "Team"
    value: "Yasushi Sakai, Nikita Samsonov, Ariel Noyman"
  - label: "Collaborators"
    value: "City Science Group, MIT Media Lab"
  - label: "Publications"
    value: "Noyman, A. (2022). CityScope: An Urban Modeling and Simulation Platform (Section 2.2.3). Doctoral dissertation, Program in Media Arts and Sciences, Massachusetts Institute of Technology.\nNoyman, A., Sakai, Y., & Larson, K. (2018). CityScopeAR: Urban design and crowdsourced engagement platform. CHI 2018 Conference on Human Factors in Computing Systems (arXiv:1907.08586)."
  - label: "Exhibition"
    value: "CityScope & CityIO Participatory Platforms, American Planning Association National Conference, Phoenix, 2016"
  - label: "Talks"
    value: "Digital Twins for City Planning, MIT Urban Science Panel, 2024\nFrom Smart Cities to Street Knowledge, Shenkar College of Engineering, Design and Art, Tel Aviv, 2021"
  - label: "Photos"
    value: "Ariel Noyman"
carouselItems:
  - type: "image"
    src: "https://cityscope.media.mit.edu/assets/images/cs_an-98816fb9a24173dcb29a59aa1ef5bdf3.jpg"
    caption: "CityScope tangible interface in Andorra."
  - type: "link"
    src: "https://i.ytimg.com/vi/o71Ab4cJ1uA/hqdefault.jpg"
    link: "https://www.youtube.com/watch?v=o71Ab4cJ1uA"
    caption: "CityScope overview video"
  - type: "image"
    src: "projects/17cityio/2.png"
    alt: "cityIO dashboard showing connected tables on a world map alongside model outputs."
  - type: "image"
    src: "projects/17cityio/1.png"
    alt: "System diagram connecting data sources through cityIO to local and remote applications."
---

Early [CityScope](/work/cityscope.html) installations coupled a single physical table directly to its own projector and local scripts, making every deployment a bespoke one-off. We built cityIO as the shared backend server and spatial database that decouples physical tables, browser interfaces, augmented-reality clients, and simulation modules so they can run anywhere and synchronize in real time.

Begun in 2015 to stream tabletop edits to handheld devices in [CityScopeAR](/work/cityscope-ar.html), cityIO evolved from a fast but lossy packet stream into a persistent web service supporting multi-user collaboration. Whenever a participant moves a block on a physical table or edits a parcel in [CityScope JS](/work/cityscope-js.html), cityIO stores the updated land-use grid, notifies listening analytics services, and distributes the resulting indicators back to every connected display.

To let independent teams build and reuse modules across cities, we organized the database around a shared CityScope Schema that separates a site’s fixed base geometry from its mutable land-use state and computed performance metrics. Using a unique state hash for each revision, remote workshops, handheld devices, and heavy backend simulations stay synchronized without colliding, turning CityScope into an extensible multi-user platform across the City Science Network.
