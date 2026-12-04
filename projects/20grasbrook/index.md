---
workSlug: "cityscope-grasbrook"
title: "CityScope Grasbrook"
subtitle: "Real-time analysis in a Hamburg design competition"
metaDescription: "We adapted CityScope to give designers and jurors real-time noise, stormwater, walkability, and floor-area analysis in Hamburg’s Grasbrook competition."
dateModified: "2026-12-04"
order: 48
imageSrc: "projects/20grasbrook/grasbrook-proposals.jpg"
stylesheet: "projects/20grasbrook/grasbrook.css"
themes:
  - "city-science"
  - "urbanism"
  - "publication"
badges:
  - label: "Paper"
    link: "https://doi.org/10.4018/IJEPR.20211001.oa8"
  - label: "HCU repository"
    link: "https://repos.hcu-hamburg.de/handle/hcu/722?locale=en"
credits:
  - label: "Year"
    value: "2018–2021"
  - label: "Location"
    value: "Grasbrook, Hamburg, Germany"
  - label: "Team"
    value: "Jesús López Baeza, Julia L. Sievert, André Landwehr, Jonas Luft, Philipp Preuner, Jürgen Bruns-Berentelg, Ariel Noyman, Jörg Rainer Noennig"
  - label: "Collaborators"
    value: "CityScienceLab at HafenCity University Hamburg, HafenCity Hamburg GmbH, MIT Media Lab City Science"
  - label: "Publication"
    value: "López Baeza, J., Sievert, J. L., Landwehr, A., Luft, J., Preuner, P., Bruns-Berentelg, J., Noyman, A., & Noennig, J. R. (2021). CityScope Platform for Real-Time Analysis and Decision-Support in Urban Design Competitions. International Journal of E-Planning Research (IJEPR), 10(4), 121–137."
carouselItems:
  - type: "video"
    src: "projects/20grasbrook/grasbrook-header.mp4"
    poster: "projects/20grasbrook/grasbrook-proposals.jpg"
    autoplay: true
    muted: true
    loop: true
    preload: "metadata"
    alt: "CityScope demonstration comparing designs for Grasbrook"
    caption: "Comparing Grasbrook competition schemes inside the CityScope interface."
  - type: "image"
    src: "projects/20grasbrook/competition-proposal.webp"
    alt: "Aerial rendering of a Grasbrook competition entry with buildings and green spaces along the waterfront"
    caption: "A competition proposal for the Grasbrook waterfront."
  - type: "image"
    src: "projects/20grasbrook/evaluation-criteria.webp"
    alt: "Four criteria used to compare proposals: noise, stormwater, walkability, and gross floor area"
    caption: "Four target criteria evaluated across submissions: noise, stormwater runoff, walkability, and gross floor area."
  - type: "link"
    src: "projects/20grasbrook/noise-comparison.webp"
    link: "projects/20grasbrook/noise-comparison.webp"
    width: 1932
    height: 957
    alt: "Map comparing the CityScope noise model with the expert assessment"
    caption: "CityScope noise estimates compared with the expert assessment."
  - type: "link"
    src: "projects/20grasbrook/stormwater-runoff.webp"
    link: "projects/20grasbrook/stormwater-runoff.webp"
    width: 1954
    height: 957
    alt: "Stormwater runoff by surface type, shown on a site map and in a chart"
    caption: "Estimated stormwater runoff by surface type."
  - type: "link"
    src: "projects/20grasbrook/walkability.webp"
    link: "projects/20grasbrook/walkability.webp"
    width: 1950
    height: 957
    alt: "Walking distances to cultural institutions, with options for different mobility needs"
    caption: "Walking time to cultural institutions."
---

Grasbrook sits across the Elbe from HafenCity, next to an active port, major roads, and rail lines. In 2019, HafenCity Hamburg GmbH launched an EU-wide Competitive Dialogue tender inviting twelve urban-design and landscape-design offices (merged into three multidisciplinary teams in the second phase) to propose a new residential and business district. In conventional competitions, inconsistent submission formats make side-by-side comparison difficult, and technical assessments by outside consultants arrive long after schematic concepts are fixed.

## Method

Working with HafenCity University’s CityScienceLab and HafenCity Hamburg GmbH, we deployed an online, password-protected [CityScope](/work/cityscope.html) platform built on a standardized 16-by-16 meter spatial grid ([CityScope JS](/work/cityscope-js.html) and [cityIO](/work/cityio.html)). Competing teams used the tool during schematic design to test how massing and land-use changes altered performance in real time, and the competition jury used the same platform to compare submissions on four common indicators: traffic and port noise propagation, annual stormwater runoff by surface permeability, five-minute walking accessibility (calculated separately for adults, children, and wheelchair users), and gross floor area (GFA).

## Findings

Comparing CityScope’s rapid modules against accredited external consultancy reports across the competition entries showed close agreement on core patterns alongside clear grid trade-offs. On acoustic propagation (comparing CityScope’s NMPB-08 implementation with the consultants’ RLS-90 daytime maps), 53% of the site area matched within 5 dB, 39.5% differed by 5 to 10 dB, and under 7.5% differed by more than 10 dB, well within the 10 to 15 dB spread typical across national noise standards. Across eight GFA checks, seven entries differed from expert calculations by 1% to 27% (14% mean absolute difference), while one freeform mixed-use entry diverged by 170% in special-use area because of grid rasterization and manual type assignment. The stormwater and walkability modules supplied quantitative runoff volumes and network-based walksheds where specialist reviews had relied mostly on qualitative ratings. Positioned strictly as decision-support rather than legally binding engineering validation, the platform ran alongside drawings, expert reports, and public comments through the jury’s selection of a winning team in April 2020.
