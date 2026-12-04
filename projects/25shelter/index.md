---
workSlug: "the-right-to-shelter"
title: "The Right to Shelter"
subtitle: "Mapping and optimizing bomb shelter access in the Negev/Naqab"
metaDescription: "An interactive map and spatial optimization tool estimating bomb shelter access across unrecognized Bedouin villages in the eastern Negev."
dateModified: "2026-12-04"
order: 34
imageSrc: "projects/25shelter/shelter-coverage-thumbnail.jpg"
stylesheet: "projects/25shelter/shelter.css"
themes:
  - "city-science"
  - "urbanism"
badges:
  - label: "Web app"
    link: "https://negevurbanresearch.github.io/shelter_access/"
  - label: "Project page"
    link: "https://www.nurlab.org/projects/the-right-to-shelter"
  - label: "Emergence"
    link: "/work/emergence.html"
  - label: "Press: Ynetnews"
    link: "https://www.ynetnews.com/real-estate/article/s1zbwjtyxx"
credits:
  - label: "Year"
    value: "2025"
  - label: "Location"
    value: "Eastern Negev/Naqab, Israel"
  - label: "Team"
    value: "Noam Gal, Lobna Alsana, Michael Drogochinsky, Artem Nikitin, Talia Kaufmann, Yonatan Cohen, Merav Battat, Ariel Noyman"
  - label: "Collaborators"
    value: "Negev Urban Research (NUR), MIT City Science Network, Algorithmic City Planning Lab (ACP) at the Hebrew University of Jerusalem, Bimkom, Eastern Negev Cluster, Civix"
  - label: "Photos"
    value: "Negev Urban Research (NUR)"
carouselItems:
  - type: "image"
    src: "projects/25shelter/negev-shelter-fieldwork.jpg"
    alt: "A painted concrete shelter with an open doorway, documented during NUR fieldwork"
  - type: "image"
    src: "projects/25shelter/settlement-aerial.webp"
    alt: "Oblique aerial view of a settlement with homes and dirt roads spread across the landscape"
    caption: "Aerial survey of an unrecognized Bedouin settlement."
  - type: "image"
    src: "projects/25shelter/building-footprints.webp"
    alt: "The same aerial view with selected buildings highlighted against a darkened landscape"
    caption: "Filtered residential footprints used to estimate shelter access."
  - type: "image"
    src: "projects/25shelter/existing-shelter-map.webp"
    alt: "Shelter analysis interface showing mapped buildings and shelter locations over satellite imagery"
    caption: "Residential buildings and recorded shelter locations."
  - type: "image"
    src: "projects/25shelter/shelter-coverage-map.webp"
    alt: "Shelter analysis interface using red and green to distinguish modeled coverage across the study area"
    caption: "Modeled coverage within and beyond the selected walking distance."
  - type: "video"
    src: "projects/25shelter/shelter-analysis-demo.mp4"
    poster: "projects/25shelter/analysis-demo-poster.webp"
    caption: "Walkthrough of the interactive shelter-access map."
---

Roughly half of the Negev’s Bedouin population lives in unrecognized villages without residential safe rooms, mapped road networks, or nearby public bomb shelters. After missile attacks escalated following October 2023, a March 2025 Knesset Research and Information Center report documented severe protection gaps, including 21% of Bedouin schools lacking shelters. When authorities planned new shelter deployments, the absence of basic demographic and spatial records made it difficult to determine where shelters were most needed.

Working with local communities and [Negev Urban Research (NUR)](/work/nur.html), we built an open spatial analysis and placement tool for the eastern Negev. Starting from roughly 60,000 aerial building footprints, we filtered out agricultural and ancillary structures under 40 square meters inside unrecognized settlement boundaries to isolate 37,000 residential buildings, then paired them with shelter inventories and community requests gathered by Bimkom field teams and the Eastern Negev Cluster.

In the public web map, users can vary the assumed walking radius between 100 and 300 meters to inspect current coverage and test where additional shelters would protect the most households. Spatial clustering and a maximal-covering optimizer rank up to 500 non-overlapping candidate sites that maximize newly covered homes without duplicating existing shelters.

Because the model measures straight-line proximity to building footprints rather than verified shelter capacity, physical condition, or informal footpaths, candidate sites require on-the-ground review and final placement decisions with residents. [Emergence](/work/emergence.html) examines this work alongside other rapid-response urban digital twins.
