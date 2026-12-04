---
workSlug: "mobility-choice"
title: "Mobility Choice"
subtitle: "Real-time travel mode prediction for urban land-use scenarios"
metaDescription: "Calibrated on Greater Boston census data, Mobility Choice connects tabletop land-use changes in Kendall Square to metropolitan-scale commuting mode predictions."
dateModified: "2026-12-04"
order: 90
imageSrc: "projects/18mobcho/0.png"
themes:
  - "city-science"
badges:
  - label: "Paper: UrbComp 2019"
    link: "https://www.media.mit.edu/publications/mocho-paper/"
  - label: "Interactive demo"
    link: "https://cityscope.media.mit.edu/CS_choiceModels/"
  - label: "Code"
    link: "https://github.com/CityScope/CS_choiceModels"
credits:
  - label: "Year"
    value: "2018–2019"
  - label: "Location"
    value: "Kendall Square, Cambridge, Massachusetts"
  - label: "Team"
    value: "Ronan Doorley, Ariel Noyman, Yasushi Sakai, Kent Larson"
  - label: "Collaborators"
    value: "City Science Group, MIT Media Lab"
  - label: "Publication"
    value: "Doorley, R., Noyman, A., Sakai, Y., & Larson, K. (2019). What's your MoCho? Real-time mode choice prediction using discrete choice models and an HCI platform. In ACM SIGKDD Workshop on Urban Computing (UrbComp)."
carouselItems:
  - type: "link"
    src: "https://i.ytimg.com/vi/LvdmNwbV9w0/hqdefault.jpg"
    link: "https://www.youtube.com/watch?v=LvdmNwbV9w0"
    caption: "System demonstration video"
---

Changing a single district's mix of housing and offices alters commuting patterns across an entire metropolitan region, yet discrete-choice transport models typically require specialist tools and hours of setup. We built Mobility Choice (MoCho) as a real-time prediction module and web interface for [CityScope Volpe](/work/cityscope-volpe.html), linking parcel-scale urban design directly to regional travel behavior.

## Method

Using U.S. Census microdata, American Community Survey tract demographics, and tract-to-tract commuting flows, we synthesized an individual-level commuting population for Greater Boston and calibrated a multinomial logit discrete-choice model across four travel modes: driving, public transit, cycling, and walking. When users edited land uses on a 1:500 tangible model covering roughly 0.5 square kilometers around the 14-acre Volpe site in Kendall Square (mixing open space, streets, two income tiers of housing, large commercial offices, and startup spaces, or adjusting building heights with a physical slider), the backend generated new synthetic residents and workers, updated tract densities, and recalculated commuting probabilities across roughly 500 Greater Boston census tracts.

On screen, roughly 11,000 origin-destination arcs summarized predicted trip volumes and dominant modes between census tracts, while animated dots on the tabletop projected incoming and outgoing trips directly onto the proposed blocks.

## Findings

Calibrated against Greater Boston commuter records, the model achieved a pseudo-R-squared of 0.45. Higher residential or employment density at either end of a trip significantly increased the likelihood of walking, cycling, or taking transit relative to driving. Travel-time estimates confirmed that time spent cycling carried the highest perceived cost and in-vehicle time the lowest, while demographic attributes including age, income, education, home ownership, and nonprofit employment also shifted mode probabilities. Testing scenarios at Kendall Square against outer suburban tracts showed how adding central housing and mixed-use density pulls regional commutes away from private cars toward transit and active modes, laying the groundwork for our later network-routing models in Hamburg and Detroit.
