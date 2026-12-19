# Portfolio website

The source of [sabbir-ahmed-ruet.github.io](https://sabbir-ahmed-ruet.github.io), an interactive 3D map portfolio.

The map uses real elevation and water data. Temperature layers for Dhaka and five other cities come from the 2026 conference papers. Contour lines in the opening animation are drawn from the same elevation data.

## Structure

- `index.html`: page content and styles
- `src/scene.js`: readable source of the 3D map
- `src/skills.js`: readable source of the floating skills
- `assets/scene.js`: the built file the page loads
- `assets/data`: terrain and water data, and the mountain relief behind the skills
- `assets/layers`: temperature layers and study area boundaries
- `assets/figures`: figures from the 2026 conference papers

## Credits

- **Elevation:** Copernicus DEM GLO-30, © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under Copernicus by the European Union and ESA, through [Mapterhorn](https://mapterhorn.com)
- **Seabed:** ETOPO1, NOAA
- **Surface water:** JRC Global Surface Water, European Commission (Pekel et al., 2016)
- **Rivers and border:** Natural Earth
- **3D library:** [three.js](https://threejs.org) (MIT licence)
- **Typefaces:** Brygada 1918 and Anek Latin (SIL Open Font License)

Research figures and text are © their authors.
