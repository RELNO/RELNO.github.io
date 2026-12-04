---
workSlug: "cityscope-volpe"
title: "CityScope Volpe"
subtitle: "Real-time performance analytics for the Volpe site in Kendall Square"
metaDescription: "An interactive tabletop model of Kendall Square that evaluated density, diversity, proximity, energy, and social interaction across redevelopment scenarios for the 14-acre Volpe parcel."
dateModified: "2026-12-04"
order: 93
imageSrc: "projects/18volpe/volpe-table.jpg"
themes:
  - "city-science"
  - "urbanism"
  - "publication"
badges:
  - label: "Paper: ICCS 2018 (DOI)"
    link: "https://doi.org/10.1007/978-3-319-96661-8_27"
  - label: "Paper: ICCS 2018 (MIT Media Lab)"
    link: "https://www.media.mit.edu/publications/cityscope-a-data-driven-interactive-simulation-tool-for-urban-design-use-case-volpe-1/"
  - label: "MIT Media Lab project"
    link: "https://www.media.mit.edu/projects/cityscope-volpe/overview/"
  - label: "Related: Mobility Choice"
    link: "/work/mobility-choice.html"
credits:
  - label: "Year"
    value: "2016–2018"
  - label: "Location"
    value: "Volpe site, Kendall Square, Cambridge, Massachusetts"
  - label: "Team"
    value: "Luis Alberto Alonso Pastor, Yan Ryan Zhang, Arnaud Grignard, Ariel Noyman, Yasushi Sakai, Markus ElKatsha, Ronan Doorley, Kent Larson, Dalma Foldesi, Jung In Seo"
  - label: "Collaborators"
    value: "MIT Media Lab City Science"
  - label: "Publication"
    value: "Alonso, L., Zhang, Y. R., Grignard, A., Noyman, A., Sakai, Y., ElKatsha, M., Doorley, R., & Larson, K. (2018). CityScope: A data-driven interactive simulation tool for urban design. Use case Volpe. In Unifying Themes in Complex Systems IX: Proceedings of the Ninth International Conference on Complex Systems (ICCS), 253–261."
carouselItems:
  - type: "image"
    src: "projects/18volpe/volpe-table.jpg"
    alt: "Illuminated CityScope physical model of Kendall Square with a person changing blocks on the table"
    caption: "Participants rearrange land-use tiles on the 1-square-kilometer Kendall Square model."
  - type: "image"
    src: "projects/18volpe/volpe-analytics.webp"
    alt: "CityScope Volpe dashboard showing maps and charts alongside the projected district model"
    caption: "Real-time performance indicators displayed beside the projected Volpe redevelopment site."
---

Kendall Square's rapid growth as a technology hub produced a stark mismatch between jobs and housing: with residential density around 3,000 people per square kilometer, high land values, restrictive zoning, and scarce daily amenities, most workers commuted long distances into the district. When the 14-acre U.S. Department of Transportation Volpe parcel in Cambridge became slated for redevelopment, we built a tabletop simulator to test how different densities, housing mixes, and street layouts would perform before detailed design began.

## Method

Extending our earlier zoning table ([Power/Structures](/work/power-structures.html)), we constructed a 1:762 physical model covering roughly one square kilometer of Kendall Square around an interactive core representing the Volpe site. Participants placed tagged blocks for roads, parks, housing, offices, and neighborhood amenities, while physical sliders and toggles adjusted building heights and shifted travel assumptions between private cars and shared mobility.

As blocks moved, the platform recomputed six urban performance indicators in real time: **density** across residential, employment, and amenity uses; **diversity**, measured via a Shannon entropy index across land-use types; **proximity** to parks, transit, housing, jobs, and schools; **mobility energy** per trip from an agent-based population simulation; **building energy** efficiency based on envelope, height, orientation, and solar gain; and **collision potential**, estimating how often simulated residents and workers from different demographic groups would cross paths in shared spaces.

## Impact

CityScope Volpe unified physical interaction, spatial analytics, and agent-based simulation inside a single live feedback loop, establishing the modular data pipeline later adapted for deployments in Hamburg, Shanghai, and [Andorra](/work/cityscope-andorra.html). It also exposed the limits of studying a 14-acre parcel in isolation, which led directly to [Mobility Choice](/work/mobility-choice.html) to connect site-level land-use changes with metropolitan commuting behavior across Greater Boston.
