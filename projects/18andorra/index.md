---
workSlug: "cityscope-andorra"
title: "CityScope Andorra"
subtitle: "Tabletop mobility observatory and pandemic study for Andorra"
metaDescription: "We built a tabletop urban observatory for Andorra using national telecom data, later adapting the pipeline to track mobility and COVID-19 spread."
dateModified: "2026-12-04"
order: 97
imageSrc: "projects/18andorra/caldea-installation.jpg"
themes:
  - "city-science"
  - "urbanism"
  - "publication"
badges:
  - label: "Paper: AAMAS 2018 (PDF)"
    link: "https://www.ifaamas.org/Proceedings/aamas2018/pdfs/p1939.pdf"
  - label: "Paper: IEEE JBHI 2022 (DOI)"
    link: "https://doi.org/10.1109/JBHI.2021.3121165"
  - label: "Paper: IEEE JBHI 2022 (PubMed)"
    link: "https://pubmed.ncbi.nlm.nih.gov/34665749/"
credits:
  - label: "Year"
    value: "2015–2022"
  - label: "Location"
    value: "Andorra la Vella, Andorra"
  - label: "Team"
    value: "Arnaud Grignard, Ariel Noyman, Luis Alberto Alonso Pastor, Núria Macià, Yan Zhang, Ronan Doorley, Alex Berke, Josep Ribó, Vanesa Arroyo, Marc Pons, Kent Larson"
  - label: "Collaborators"
    value: "MIT Media Lab City Science, Government of Andorra, Andorra Innovation Hub (Actua), Andorra Telecom, Universitat d'Andorra"
  - label: "Publications"
    value: "Grignard, A., Macià, N., Alonso Pastor, L., Noyman, A., Zhang, Y., & Larson, K. (2018). CityScope Andorra: A multi-level interactive and tangible agent-based visualization. In Proceedings of the 17th International Conference on Autonomous Agents and MultiAgent Systems (AAMAS), 1939–1940.\nDoorley, R., Berke, A., Noyman, A., Alonso, L., Ribó, J., Arroyo, V., Pons, M., & Larson, K. (2022). Mobility and COVID-19 in Andorra: Country-scale analysis of high-resolution mobility patterns and infection spread. IEEE Journal of Biomedical and Health Informatics, 26(1), 183–193."
  - label: "Exhibition"
    value: "Andorra CityScope, Smart City Expo World Congress, Barcelona, 2016"
carouselItems:
  - type: "image"
    src: "projects/18andorra/caldea-installation.jpg"
    alt: "Projected CityScope model at the Caldea complex in Andorra"
    caption: "The CityScope Andorra table installed at the Caldea innovation space in Andorra la Vella."
  - type: "image"
    src: "projects/18andorra/table-interaction.webp"
    alt: "A visitor interacts with the projected Andorra CityScope table"
    caption: "Visitors inspect daily traffic and event flows directly on the physical model."
  - type: "image"
    src: "projects/18andorra/mobility-trajectories.webp"
    alt: "Visualization of aggregate movement trajectories on Andorra’s road network"
    caption: "Telecom origin-destination flows routed across the weighted street network."
  - type: "image"
    src: "projects/18andorra/urban-data-layers.webp"
    alt: "Urban data layers used to interpret movement in Andorra"
    caption: "Static GIS layers combined with dynamic mobile network observations."
---

Andorra has roughly 80,000 residents and hosts more than eight million visitors a year, nearly all arriving by road from Spain and France, with tourism accounting for roughly 80% of GDP. Beginning in 2014, our collaboration with the Andorran government established a Living Lab to turn nationwide spatial and telecommunications records into an interactive planning observatory for the country's steep Pyrenean valley.

## Tangible observatory

We built a physical model of Andorra la Vella and Escaldes-Engordany surrounded by abstract population clusters representing the outer parishes and border crossings. After debuting at the 2016 Smart City Expo World Congress in Barcelona, the table was permanently installed at the Caldea innovation space in Andorra la Vella in 2017. A tangible block grid let planners and residents test downtown redevelopment options, while [CityScope AR](/work/cityscope-ar.html) projected 3D building volumes and mobility layers onto mobile devices and [cityIO](/work/cityio.html) synchronized data across interfaces.

Using nearly three years of anonymized Call Detail Records (2014–2016) from Andorra Telecom, the sole national carrier, we routed tower-to-tower origin-destination matrices onto a weighted road network and anchored trips to points of interest. In the simulation, pedestrians and vehicles appeared colored by country of origin and adapted routes around congestion and venue capacity. We tested the observatory against major 2016 public events: for Cirque du Soleil's *Scalada: VISION* (capacity 5,000 per performance), the simulation estimated 5,174 simultaneous attendees compared with Andorra Turisme's official tally of 4,540; for Stage 9 and Stage 10 of the Tour de France in Ordino and Escaldes-Engordany, density heatmaps mapped unticketed crowd concentrations across streets.

## From urban activity to pandemic mobility

When higher-resolution Radio Network Controller records became available, we extended the observatory in [Reversed Urbanism](/work/reversed-urbanism.html) to test how urban form, water features, and amenities relate to where crowds gather and linger.

In spring 2020, we adapted the country-scale telecom pipeline to evaluate how mobility restrictions affected COVID-19 transmission. By combining mobile network records covering all subscribers in Andorra with daily case reports and a May 2020 voluntary serology screening program that reached roughly 91% of the population, we built daily indicators for stay-at-home rates, internal and inter-community trips, border entrances, tourist contact, and crowding. Shifts in mobility correlated strongly with changes in transmission rates roughly 18 days later. Measures of crowding and inter-community travel tracked infection spread far more closely than general stay-at-home rates or local trips within a parish, giving policymakers evidence for targeted interventions rather than blanket restrictions.
