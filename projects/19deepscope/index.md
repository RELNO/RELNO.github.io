---
workSlug: "deepscope"
title: "DeepScope"
subtitle: "The Deep Image of the City"
order: 60
imageSrc: "projects/19deepscope/0.png"
thumbnailImageSrc: "projects/19deepscope/observer-cover.webp"
metaDescription: "We paired a tangible CityScope model with generative neural networks to produce real-time street-level views for early-stage urban design."
dateModified: "2026-12-04"
themes:
  - "city-science"
  - "publication"
badges:
  - label: "Paper: CHI 2020"
    link: "https://doi.org/10.1145/3334480.3382809"
  - label: "Paper: SimAUD 2020"
    link: "https://www.media.mit.edu/publications/deep-image-of-the-city-a-generative-approach-to-urban-design-visualization/"
  - label: "Paper (PDF)"
    link: "https://dam-prod.media.mit.edu/x/2019/06/19/DIOTC.pdf"
  - label: "MIT Media Lab project"
    link: "https://www.media.mit.edu/projects/deep-image-of-the-city/overview/"
  - label: "Press: MIT Media Lab"
    link: "https://www.media.mit.edu/posts/ariel-noyman-recognized-by/"
credits:
  - label: "Year"
    value: "2019–2020"
  - label: "Location"
    value: "Cambridge, Massachusetts"
  - label: "Team"
    value: "Ariel Noyman, Kent Larson, Renaud Danhaive, Caitlin Mueller, Naroa Coretti, Markus Elkatsha"
  - label: "Collaborators"
    value: "City Science Group and Digital Structures Group, MIT"
  - label: "Publications"
    value: "Noyman, A., & Larson, K. (2020). DeepScope: HCI Platform for Generative Cityscape Visualization. In Extended Abstracts of the 2020 CHI Conference on Human Factors in Computing Systems (pp. 1–9).\nNoyman, A., & Larson, K. (2020). A Deep Image of the City: Generative Urban-Design Visualization. In Proceedings of the Symposium on Simulation for Architecture and Urban Design (SimAUD 2020)."
  - label: "Exhibition"
    value: "HIDW Young Talent (City Catalyst), 3rd Hebei International Industrial Design Week, China, 2020"
carouselItems:
  - type: "link"
    src: "https://i.ytimg.com/vi/WNI5Y-QWOjI/hqdefault.jpg"
    link: "https://www.youtube.com/watch?v=WNI5Y-QWOjI"
    caption: "DeepScope prototype demonstration, 2019"
  - type: "image"
    src: "projects/19deepscope/0.png"
    alt: "Two people at the illuminated CityScope table, with a street-level view on the monitor above it."
    caption: "The tabletop holds the plan; the upright screen shows the street from the observer’s position."
  - type: "image"
    src: "projects/19deepscope/system-architecture.png"
    alt: "Two paths meet in a street image: Cityscapes training data supplies the image model, and the CityScope table supplies the spatial layout through cityIO."
    caption: "How the trained image model and the physical table combine to generate a street view. Diagram © Ariel Noyman, 2019."
  - type: "link"
    src: "https://i.ytimg.com/vi/4-J2EJFjoSw/hqdefault.jpg"
    link: "https://www.youtube.com/watch?v=4-J2EJFjoSw"
    autoplay: false
    caption: "SimAUD 2020 paper presentation"
---
Early urban design and zoning decisions fix street widths, building massing, and open space long before architectural details exist, yet conventional 3D rendering requires expensive setup and often produces misleadingly polished marketing images. Drawing on Kevin Lynch’s concept of urban "imageability," we built DeepScope to let groups working around a [CityScope](/work/cityscope.html) table test spatial layouts and immediately see the resulting street at eye level. A later prototype, <a href="#generative-urbanism">Generative Urbanism</a>, brought the same design loop into a web browser and expanded the output to 360-degree panoramas.

## Method

DeepScope pairs a 16-by-16 tangible grid of optically tagged LEGO tiles (each representing a 10-by-10 meter parcel) with a lightweight conditional generative adversarial network. Each tile encodes a land-use or streetscape class, including roads, sidewalks, buildings, green space, and parking, while a dedicated observer tile and joystick set the pedestrian camera position and viewing angle. As participants rearrange blocks, the system constructs a color-coded 3D street view populated with trees, parked cars, pedestrians, and street furniture matching the semantic classes of the [Cityscapes dataset](https://www.cityscapes-dataset.com/dataset-overview/), trained on 2,975 fine-annotated street scenes from 50 European cities. The network translates that semantic view into a streetscape image on an upright screen while a projected view cone on the table links the perspective back to the plan.

## Findings

Across twenty training runs testing 16 to 128 filters and 50 to 2,000 epochs, a compact 64-filter network trained for 200 epochs avoided mode collapse while running directly in standard browsers at roughly 0.66 seconds per image alongside a 50 to 100 millisecond table scan cycle. Because participants look down at the blocks while making changes, the street view updates before they glance up, keeping design discussion continuous without lighting, material, or camera setup. Separating spatial massing from learned façade textures lets stakeholders compare alternative street sections from the same corner while leaving architectural finishes open. Because the training photographs came from vehicle dashcams in German cities, outputs are limited to street-level angles and European street aesthetics, and successive renders of an unchanged scene can still vary slightly. In 2020, DeepScope served as the entry point for our CityScope work in the City Catalyst section of Hebei International Industrial Design Week’s [Young Talent exhibition](https://www.media.mit.edu/posts/ariel-noyman-recognized-by/).

<h2 id="generative-urbanism">Generative Urbanism</h2>

A subsequent prototype moved both the 3D urban massing model and the generative renderer into a single browser window, using depth-guided diffusion models to synthesize street views and 360-degree panoramas directly from reshaped blocks and text prompts. [Watch the browser demo](https://www.youtube.com/watch?v=ZDB_OJnEGWk) · [Project notes on LinkedIn](https://www.linkedin.com/posts/arielnoyman_controlnet-threejs-activity-7049133189168017408-tEZZ)

<figure class="project-video">
  <video controls playsinline loop preload="none" poster="/projects/22urbangen/prototype-poster.webp" aria-label="Generative Urbanism browser prototype"><source src="/projects/22urbangen/sdxl-turbo-city.mp4" type="video/mp4" /><a href="/projects/22urbangen/sdxl-turbo-city.mp4">Watch the browser prototype.</a></video>
  <figcaption>A later demo updates the generated view of Kendall Square as the design and prompt change.</figcaption>
</figure>

<figure>
  <img src="/projects/22urbangen/1.gif" alt="A model of building footprints and green space beside a generated view of the same block." width="600" height="338" loading="lazy" />
  <figcaption>The model on the left guides the arrangement of buildings in the view on the right.</figcaption>
</figure>

The related MIT project [Immersive Scope](https://www.media.mit.edu/projects/an-immersive-user-interface-experience-for-urban-exploration/overview/) extends this approach back into group workshops, pairing a depth map from a CityScope model with spoken prompts so participants can test street-level changes in plain language.
