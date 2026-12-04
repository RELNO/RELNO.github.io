---
workSlug: "cityscope-ar"
title: "CityScopeAR"
listTitle: "CityScope AR"
subtitle: "Mixed-Reality Interface for Collaborative Urban Design"
metaDescription: "CityScopeAR pairs physical CityScope tables with mobile augmented reality and cityIO so local and remote participants can inspect 3D proposals and leave geo-located feedback."
dateModified: "2026-12-04"
order: 130
imageSrc: "projects/16csar/0.jpg"
themes:
  - "city-science"
badges:
  - label: "Paper (PDF)"
    link: "/projects/16csar/csar.pdf"
  - label: "arXiv preprint"
    link: "https://arxiv.org/abs/1907.08586"
  - label: "Code"
    link: "https://github.com/CityScope/CS_CityScopeAR"
  - label: "MIT Media Lab: cityIO"
    link: "https://www.media.mit.edu/projects/cityio/overview/"
credits:
  - label: "Year"
    value: "2016–2018"
  - label: "Team"
    value: "Ariel Noyman, Yasushi Sakai, Kent Larson"
  - label: "Collaborators"
    value: "City Science Group, MIT Media Lab"
  - label: "Publication"
    value: "Noyman, A., Sakai, Y., & Larson, K. (2018). CityScopeAR: Urban design and crowdsourced engagement platform. CHI 2018 Conference on Human Factors in Computing Systems (arXiv:1907.08586)."
  - label: "Exhibition"
    value: "Andorra CityScope (AndorrAR), Smart City Expo World Congress, Barcelona, 2016"
carouselItems:
  - type: "image"
    src: "projects/16csar/2.jpeg"
    alt: "A tablet held over a CityScope model overlays building outlines and data labels on the streets."
    caption: "The tablet registers its view to the model, so a participant can inspect an individual building at the table."
  - type: "link"
    src: "https://i.ytimg.com/vi/sM0wOiK4X9A/hqdefault.jpg"
    link: "https://www.youtube.com/watch?v=sM0wOiK4X9A"
    autoplay: false
    caption: "Examples of cityIO applications"
  - type: "link"
    src: "https://i.ytimg.com/vi/_5cQb8gAR_M/hqdefault.jpg"
    link: "https://www.youtube.com/watch?v=_5cQb8gAR_M"
    autoplay: false
    caption: "Boston bus rapid transit study"
  - type: "link"
    src: "https://i.ytimg.com/vi/Rf2YCoqJY0I/hqdefault.jpg"
    link: "https://www.youtube.com/watch?v=Rf2YCoqJY0I"
    autoplay: false
    caption: "Exploring cityIO data analysis tools"
  - type: "link"
    src: "https://i.ytimg.com/vi/CFnz-hwzQ8I/hqdefault.jpg"
    link: "https://www.youtube.com/watch?v=CFnz-hwzQ8I"
    autoplay: false
    caption: "HafenCity University workshop in Hamburg"
  - type: "link"
    src: "https://i.ytimg.com/vi/Qo5caNnnvQM/hqdefault.jpg"
    link: "https://www.youtube.com/watch?v=Qo5caNnnvQM"
    autoplay: false
    caption: "CityScope in Andorra"
---

Physical [CityScope](/work/cityscope.html) tables ground group discussions in tangible models, but overhead projection onto flat blocks cannot render vertical facades, gets blocked by participants' hands, forces everyone at the table to view the same data layer, and offered no built-in way to record public comments. We built CityScopeAR to register handheld augmented-reality views onto the physical model so multiple participants can inspect different three-dimensional layers and contribute geo-located feedback.

First prototyped in 2015 with marker tracking on laptops and tablets, CityScopeAR soon drove the creation of [cityIO](/work/cityio.html), a bidirectional server linking tabletop edits to mobile devices in real time. Using cityIO, both nearby workshop participants and remote users could scrub through design history and attach comments or likes to specific buildings, parks, and streets. Hardware evolved from dedicated depth-sensing tablets, which handled projection lighting reliably at the cost of specialized equipment, toward mainstream mobile devices.

We tested CityScopeAR across five public deployments. In [Boston BRT](/work/brt-for-boston.html) (2015), tablets overlaid trip times, congestion, construction costs, and 3D bus stations onto the street model. In [Andorra](/work/cityscope-andorra.html) (2016–2017), AndorrAR combined satellite terrain, telecom-derived population simulations, and live downtown proposals at Smart City Expo Barcelona, recording nearly 200 visitor comments per day before permanent installation in Caldea. Subsequent versions ran in Hamburg’s Rothenburgsort district (2016), Cambridge’s Volpe site (2017), and Shanghai’s Tongji University (2017).

While mixed reality extended tabletop collaboration to remote viewers and structured public feedback, we also found that holding individual screens around a table can disrupt face-to-face conversation compared with an unobstructed physical model. Those lessons guided our later shift toward shared browser interfaces in [CityScope JS](/work/cityscope-js.html).
