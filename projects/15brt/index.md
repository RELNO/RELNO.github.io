---
workSlug: "brt-for-boston"
title: "Boston BRT"
listTitle: "BRT for Boston"
subtitle: "Multi-Scale Participatory Tools for Bus Rapid Transit Planning"
metaDescription: "Multi-scale physical models and interactive transit maps tested with Roxbury residents in six community workshops on Bus Rapid Transit in Boston."
dateModified: "2026-12-04"
order: 170
imageSrc: "projects/15brt/0.jpg"
themes:
  - "city-science"
badges:
  - label: "Project report (PDF)"
    link: "https://dam-prod.media.mit.edu/x/2019/08/28/Barr_Final_Report_vFinal2.pdf"
  - label: "MIT Media Lab project"
    link: "https://www.media.mit.edu/projects/CityscopeBostonBRT/overview/"
  - label: "Press: MIT News"
    link: "https://news.mit.edu/2015/interactive-platform-design-bus-rapid-transit-brt-systems-1007"
  - label: "Press: Bloomberg CityLab"
    link: "https://www.bloomberg.com/news/articles/2015-10-16/mit-s-new-interactive-lego-urban-tool-brings-transparency-to-transit-planning"
credits:
  - label: "Year"
    value: "2015–2016"
  - label: "Location"
    value: "Roxbury, Boston, Massachusetts"
  - label: "Team"
    value: "Chris Zegras, Ryan Chin, Ariel Noyman, Jeffrey Rosenblum, Anson Stewart, Phil Tinn, Ira Winder, Kuan Butts, Matt Conway, Trevor Gerhardt, Kevin Webb, Allentza Michel, Deborah Perrotta, Marcos Paulo Schlickmann, Kelly Blynn"
  - label: "Collaborators"
    value: "MIT DUSP Mobility Futures Collaborative, MIT Media Lab Changing Places Group, Nuestra Comunidad Community Development Corporation, Roxbury Innovation Center, Barr Foundation"
  - label: "Publications"
    value: "Mobility Futures Collaborative & Changing Places Group, MIT. (2016). Interactive Community Engagement Tools for Public Transport Planning: Final Report to the Barr Foundation.\nNoyman, A. (2022). CityScope: An Urban Modeling and Simulation Platform (Section 4.3: CityScope BRT). Doctoral dissertation, Program in Media Arts and Sciences, Massachusetts Institute of Technology."
carouselItems:
  - type: "link"
    src: "https://i.ytimg.com/vi/lFXMshEGBSk/hqdefault.jpg"
    link: "https://www.youtube.com/watch?v=lFXMshEGBSk"
    autoplay: false
    caption: "Boston BRT project video"
  - type: "image"
    src: "projects/15brt/brt-boston-overview.jpg"
    alt: "BRT for Boston corridor map and project overview"
    caption: "Corridor map and project overview"
  - type: "image"
    src: "projects/15brt/brt-cityvu-interface.jpg"
    alt: "CityVU interface showing Boston travel-time access and transit route scenarios"
    caption: "Participants compared stop and route choices by watching which destinations fell within the same travel time."
  - type: "video"
    src: "projects/15brt/cityvu-brt-demo.mp4"
    mime: "video/mp4"
    poster: "projects/15brt/cityvu-brt-demo-poster.jpg"
    autoplay: false
    loop: true
    preload: "metadata"
    caption: "Interactive street-design demonstration"
  - type: "image"
    src: "projects/15brt/1.jpg"
    alt: "CityScope installation concept with interactive city and street models"
    caption: "Multi-scale CityScope installation concept"
  - type: "image"
    src: "projects/15brt/brt-workshops-collage.jpg"
    alt: "Collage of BRT workshops with participants using interactive physical models and attending presentations"
    caption: "Roxbury workshops and debrief sessions"
  - type: "image"
    src: "projects/15brt/brt-street-model-participant.jpg"
    alt: "Participant adjusting elements on a projection-mapped street model"
    caption: "Testing bus lane and station layouts on the street model"
  - type: "image"
    src: "projects/15brt/brt-community-workshop.jpg"
    alt: "Community workshop participants gathered around a CityScope model"
    caption: "Community participants at the neighborhood model"
---

Surface transit improvements such as Bus Rapid Transit (BRT) bring real street-level tradeoffs, including dedicated bus lanes, pre-board payment stations, and signal priority competing with car lanes and parking, yet standard planning hearings rarely let residents test those choices or inspect the underlying assumptions. In 2015, after the Greater Boston BRT Study Group identified five candidate corridors, three of them converging at Dudley Square in Roxbury, we worked with MIT’s Department of Urban Studies and Planning, Nuestra Comunidad, and the Barr Foundation to test whether interactive multi-scale tools could support social learning in a historically underserved transit corridor.

## Tools

We built three stations linking regional, neighborhood, and street scales at the Roxbury Innovation Center next to Dudley Station. At the regional scale, CoAXs ran on a large horizontal touchscreen where participants bookmarked their own homes and workplaces, adjusted route frequencies and stops, and computed metropolitan job and service accessibility within given travel-time windows in seconds.

At the neighborhood scale, a LEGO [CityScope](/work/cityscope.html) model of Lower Roxbury, constructed with Boston high school students in the MLK Summer Scholars program, projected corridor alignments, station standards, ridership, and emissions from traffic simulations. At the street scale, a Washington Street segment modeled after the MBTA Silver Line let residents swap curb or median bus lanes, elevated pre-pay stations, bike lanes, and parking while watching vehicle flow, emissions, and [CityScopeAR](/work/cityscope-ar.html) station overlays update together.

## Workshops and Findings

In October 2015, 51 participants took part in six two-hour workshops led by trained facilitators from Nuestra Comunidad, followed by a March 2016 debrief; 45 participants completed both pre- and post-workshop surveys. About one third were transportation or planning professionals, 15 had attended no public planning meetings in the prior year, and roughly 20 percent were classified as planning skeptics.

Nearly three quarters of respondents reported learning a great deal, with non-experts gaining more than experts, and more than half scored 16 or higher out of 20 on our four-question open-dialogue index. On a BRT knowledge index weighted by the ITDP BRT Standard Scorecard, scores rose by nearly 7 points per person on average, led by recognition of platform-level boarding, off-board fare payment, and dedicated lanes. Over half of respondents indicated they would use transit more often if such corridors were built.

Participants rated the street-scale physical model easiest to understand (over 50 percent gave it the top usability score), while the regional touchscreen scored highest on personal relevance (nearly 50 percent top score) and credibility (nearly 90 percent rating 4 or 5) because riders could test trips from their own addresses. At the same time, the workshops did not increase participants’ belief that public meetings change municipal decisions, showing that interactive tools require a clear institutional mandate alongside better interfaces. The limited scenario set on these standalone physical tables also motivated our later networked architecture in [cityIO](/work/cityio.html) and [CityScope JS](/work/cityscope-js.html).
