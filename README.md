# Daedalus

Daedalus is a 2D map generator for game levels, simulated environments, and testing navigation and pathfinding. It is being developed as an npm package, with a web app for experimenting with settings and exporting maps as SVG.

## Project goals

The goal is to create varied maps using randomly shaped obstacles. These capabilities are planned and not yet fully implemented.

- Generate convex and concave obstacles with varied shapes and sizes.
- Make obstacle coverage and layout configurable, with layouts ranging from open spaces to labyrinths with narrow, irregular, non-grid corridors.
- Combine open areas with multiple labyrinths or create open galleries within networks of corridors.
- Keep corridors navigable and connected to the surrounding areas.
- Support both smooth, natural-looking transitions and abrupt boundaries, such as a building or cave surrounded by open space.
- Create nested labyrinths, such as buildings within a city.

## What makes the project ambitious

Generating open spaces at around 15% obstacle coverage is relatively straightforward. Creating narrow, irregular corridors that remain navigable and feel less like a grid is much harder.

The greater challenge is combining these spaces rather than treating them as separate map types: corridors need to connect meaningfully to open areas, transitions can be gradual or abrupt, and smaller labyrinths may sit inside larger ones. These features need to work together at different scales while keeping coverage and layout configurable.

Achieving that variety may require combining several approaches, as no single known algorithm covers all cases. The challenge is not just choosing how to generate each region but also making the results fit together at different scales while providing useful control over the final map.

## Current implementation

The existing generator creates maps with rectangular boundaries, polygonal obstacles, and connected passages, with a target obstacle coverage of up to 30%. The web app provides controls for map dimensions, coverage, obstacle count, radius and vertex ranges, placement attempts, and clearance, and can save the generated map as SVG. Obstacle count limits and available space can prevent the requested coverage from being reached.

See [PACKAGE.md](./PACKAGE.md) for setup, usage, and the current package API.

## Deployment

GitHub Actions builds and tests pull requests and pushes to `main`. Successful builds on `main` deploy the web app to [GitHub Pages](https://time-rider.github.io/daedalus/). The workflow can also be run manually on `main`.

In the repository's **Settings → Pages**, set the build and deployment source to **GitHub Actions**.