---
workSlug: "reversed-urbanism"
title: "Reversed Urbanism"
subtitle: "Inferring urban performance from mobile network data"
metaDescription: "Using anonymized mobile network records from Andorra, we link where crowds gather and linger to streets, amenities, and urban form."
dateModified: "2026-12-04"
order: 100
imageSrc: "projects/18revurb/0.png"
themes:
  - "city-science"
  - "publication"
badges:
  - label: "Paper: EPB 2019 (PDF)"
    link: "https://dam-prod.media.mit.edu/x/2019/11/17/2399808319840668.pdf"
  - label: "Paper: EPB 2019 (DOI)"
    link: "https://doi.org/10.1177/2399808319840668"
  - label: "Paper: SCSP 2019"
    link: "https://doi.org/10.1109/SCSP.2019.8805683"
  - label: "MIT Media Lab project"
    link: "https://www.media.mit.edu/projects/reversed-urbanism/overview/"
  - label: "Code"
    link: "https://github.com/CityScope/CSL_Andorra_RNC"
credits:
  - label: "Year"
    value: "2016–2019"
  - label: "Location"
    value: "Andorra"
  - label: "Team"
    value: "Ariel Noyman, Ronan Doorley, Zhekun Xiong, Luis Alberto Alonso Pastor, Arnaud Grignard, Esteban Moro, Núria Macià, Kent Larson"
  - label: "Collaborators"
    value: "MIT Media Lab City Science, Andorra Innovation Hub (Actua), Andorra Telecom"
  - label: "Publications"
    value: "Noyman, A., Doorley, R., Xiong, Z., Alonso, L., Grignard, A., & Larson, K. (2019). Reversed urbanism: Inferring urban performance through behavioral patterns in temporal telecom data. Environment and Planning B: Urban Analytics and City Science, 46(8), 1480–1498.\nDoorley, R., Noyman, A., Xiong, Z., Alonso, L., Grignard, A., & Larson, K. (2019). RevUrb: Understanding urban activity and human dynamics through point process modelling of telecoms data. In 2019 Smart Cities Symposium Prague (SCSP) Proceedings."
carouselItems:
  - type: "video"
    src: "projects/18revurb/revurb-24hrs-staypoints.mp4"
    mime: "video/mp4"
    autoplay: true
    muted: true
    loop: true
    caption: "Inferred stay-points across a 24-hour cycle."
  - type: "link"
    src: "https://i.ytimg.com/vi/MVhauHKiEPA/hqdefault.jpg"
    link: "https://www.youtube.com/watch?v=MVhauHKiEPA"
    autoplay: true
    muted: true
    caption: "Project overview video"
  - type: "image"
    src: "projects/18revurb/revurb-observation-layers.jpg"
    alt: "Layered observation datasets for Reversed Urbanism"
    caption: "Mobile network records, stay-points, and clusters overlaid with mapped urban features."
  - type: "image"
    src: "projects/18revurb/revurb-staypoint-cluster-method.jpg"
    alt: "Stay-point and cluster detection methodology diagram"
    caption: "Pipeline for grouping stays, linking clusters across intervals, and modeling urban features."
  - type: "image"
    src: "projects/18revurb/revurb-grid-staypoints-clusters.jpg"
    alt: "Stay-points and clusters mapped across 50 by 50 meter and 25 by 25 meter grids"
    caption: "Andorra la Vella sampled at 50-meter and 25-meter grids; the 50-meter grid produced a stronger model fit."
  - type: "video"
    src: "projects/18revurb/revurb-24hrs-clusters.mp4"
    mime: "video/mp4"
    autoplay: true
    muted: true
    loop: true
    caption: "Moving activity clusters tracked over 24 hours."
---

Urban design usually works forward, from a plan to the public life it hopes to produce. In Andorra, we worked backward. Built on the [CityScope Andorra](/work/cityscope-andorra.html) observatory, we analyzed anonymized mobile network records from the country's sole telecommunications provider to locate where people stopped and gathered, then tested which features of streets, land uses, and amenities were associated with those gatherings.

## Method

We examined 16 days of geolocated Radio Network Controller records from September 2016 across Andorra la Vella and Escaldes-Engordany, focusing on daytime and evening hours to exclude overnight stays in homes and hotels. Because Andorra Telecom operates the country's only cellular network, the records capture both residents and international visitors at 25 to 100 meter urban accuracy. We defined a stay-point whenever a device remained within a 200-meter radius for at least 20 minutes, filtering out traffic and brief stops.

From those records, we identified roughly 2.42 million stay-points and grouped them in five-minute windows using density-based clustering. Whenever consecutive windows shared at least half of their devices, we linked them into 10,908 moving clusters tracked over time. We then aggregated cluster activity across 962 grid cells measuring 50 by 50 meters, measuring three outcomes per cell: size (total people in clusters), persistence (share of observation time with a cluster present), and diversity (the Shannon index of visitors' home-network country codes). Multivariate linear regressions and cross-validated Lasso models related those measures to local building coverage, water features, amenities, transit stops, and street-network betweenness centrality.

## Findings

Service amenities such as ATMs, spas, and laundromats, along with natural water features along the Valira river, showed significant positive associations across size, persistence, and diversity. Entertainment venues such as theaters and galleries, as well as higher building coverage, aligned with larger and more persistent gatherings. Street-network betweenness centrality correlated positively with persistence, distinguishing well-connected central blocks from isolated blocks with similar local features.

By contrast, hotels were negatively associated with daytime cluster size and diversity, and green spaces showed a negative association with diversity, reflecting that density-based clustering detects compact street crowds more readily than people dispersed across parks. In a companion study, we modeled cluster centers in continuous space as an inhomogeneous Poisson point process to remove grid boundaries. Cluster intensity increased near shopping and entertainment venues, bus stops, parking, and waterways, and declined with distance from the city center and from streets.

## Use in planning

Together, these descriptive models give planners an empirical baseline for comparing how different parts of a district perform during a short observation window. Rather than treating statistical associations as automatic design rules, we used the results to flag active corridors and underperforming blocks for field observation and scenario testing on the [CityScope Andorra](/work/cityscope-andorra.html) table.
