---
workSlug: "saint-die-reimagined"
title: "Saint-Dié Reimagined"
subtitle: "Walking Le Corbusier’s Unbuilt City"
dateModified: "2026-12-04"
order: 21
imageSrc: "projects/26saintdie/site-overhead.jpg"
thumbnailImageSrc: "projects/26saintdie/saint-die-model.webp"
metaDescription: "A 3D reconstruction of Le Corbusier’s unbuilt 1945 plan for Saint-Dié-des-Vosges, pairing historic urbanism with pedestrian navigation simulation."
themes:
  - "city-science"
  - "urbanism"
badges:
  - label: "Fondation Le Corbusier (1945 plan)"
    link: "https://www.fondationlecorbusier.fr/oeuvre-architecture/projets-urbanisme-saint-die-france-1945/"
  - label: "MIT Media Lab keynote announcement"
    link: "https://www.media.mit.edu/posts/kent-larson-ai-cities-2026/"
credits:
  - label: "Year"
    value: "2026"
  - label: "Location"
    value: "Saint-Dié-des-Vosges, France"
  - label: "Team"
    value: "Kent Larson, Ariel Noyman"
  - label: "Collaborators"
    value: "MIT Media Lab City Science, City Science Lab Israel"
  - label: "Talk"
    value: "Agents of Reconstruction, Kent Larson, AI × Cities 2026"
carouselItems:
  - type: "video"
    src: "projects/26saintdie/saint-die-agents.mp4"
    poster: "projects/26saintdie/saint-die-model.webp"
    alt: "Animated aerial view of the Saint-Dié model"
    autoplay: true
    loop: true
  - type: "video"
    src: "projects/26saintdie/saint-die-simulation.mp4"
    poster: "projects/26saintdie/simulation-poster.webp"
    alt: "Pedestrian navigation simulation inside the reconstructed Saint-Dié model"
    caption: "Pedestrian simulation recording"
    autoplay: true
    loop: true
  - type: "video"
    src: "projects/26saintdie/follow-agent.mp4"
    poster: "projects/26saintdie/follow-agent-poster.webp"
    alt: "Street-level walkthrough through the Saint-Dié model"
    caption: "Street-level walkthrough"
    autoplay: true
    loop: true
  - type: "image"
    src: "projects/26saintdie/site-overhead.jpg"
    alt: "Overhead render of the proposed buildings and open spaces laid over the site contours"
    caption: "Overhead model"
  - type: "image"
    src: "projects/26saintdie/model-at-street-level.webp"
    alt: "Low-angle view across the model toward a long, illuminated housing block"
    caption: "Street-level model"
---
After World War II, following the evacuation of 10,000 residents and the systematic destruction of the town center, Le Corbusier was appointed advisor to Saint-Dié-des-Vosges and a local association of displaced residents. His 1945 reconstruction plan organized the town around a raised civic center below the surviving cathedral: a 1,200-meter strip of standardized "Usines Vertes" workshops on the left bank of the Meurthe River, and housing for roughly 10,500 residents across the water in five vertical housing slabs (with three more reserved for future growth) alongside family homes in the surrounding valleys. Exhibited at Rockefeller Center in late 1945 and toured across North America, the plan met intense local opposition in January 1946 and was never built.

For the 2026 AI × Cities conference at [NUR](/work/nur.html) in Be’er Sheva, we reconstructed Le Corbusier’s unbuilt plan in 3D to examine how agent-based simulation and generative street-level modeling can test an ambitious civic proposal at human scale before construction begins. Pairing the reconstructed site geometry with [TravelAgent](/work/travelagent.html), we placed autonomous pedestrians inside the model to evaluate sightlines, orientation, and walkability across its monumental plazas and open grounds.

## Walking the model

In the recorded run, an autonomous pedestrian attempts to reach the kindergarten beside housing block 7 along the paved paths without a precomputed shortest route. Navigating from eye-level views generated over the 3D massing alongside step-by-step spatial memory, the agent tests whether the spatial sequence between housing slabs, civic landmarks, and open parkland reads legibly on foot.
