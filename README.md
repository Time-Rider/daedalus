# Daedalus

Daedalus is a 2D map generator for game levels, simulated environments, and navigation and pathfinding tests. It is being developed as an npm package, with a web app for experimenting with settings and exporting maps as SVG.

## Project goals

The goal is to create varied maps from randomly shaped obstacles. These capabilities are planned and not yet fully implemented.

- Generate convex and concave obstacles with varied shapes and sizes.
- Make obstacle coverage and layout configurable, including open spaces and labyrinths with narrow, irregular, non-grid corridors.
- Combine open areas and multiple labyrinths, or create galleries within networks of corridors.
- Support both smooth, natural-looking transitions and abrupt boundaries, such as a building or cave surrounded by open space.
- Create nested labyrinths, such as buildings within a city.ßß

Creating navigable, irregular corridors and combining them with open spaces at different scales is more challenging than generating sparse, open maps. The aim is to make these layouts work together while keeping coverage and layout configurable.

## Current implementation

The existing generator creates maps with rectangular boundaries, polygonal obstacles, and connected passages, with a target obstacle coverage of up to 30%. The web app provides controls for map dimensions, coverage, obstacle count, radius and vertex ranges, placement attempts, and clearance, and can save the generated map as SVG. Obstacle count limits and available space can prevent the requested coverage from being reached.

See [PACKAGE.md](./PACKAGE.md) for setup, usage, and the current package API.

## Deployment

GitHub Actions builds and tests pull requests and pushes to `main`. Successful builds on `main` deploy the web app to [GitHub Pages](https://time-rider.github.io/daedalus/). The workflow can also be run manually on `main`.

In the repository's **Settings → Pages**, set the build and deployment source to **GitHub Actions**.