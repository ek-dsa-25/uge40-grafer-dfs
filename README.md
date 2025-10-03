# Øveopgave: Løs `hasPath()` med DFS

I [index.html](./index.html) og [graph.js](./graph.js) finder du en implementering af:

- en graf
- en visualisering af en graf
- forskellige DFS (Depth First Search) baserede algoritmer

Trykker man på "Load Example" eller "Generate Example", og dernæst "Find Path (DFS)",
søger algoritmen efter en sti igennem grafen. De funktioner hedder `findPath()` og
`animateTraversal()` finder den faktisk en sti, hvis det er muligt.

Men så rapporterer den, at den har fejlet selvom det lykkedes, fordi `hasPath()`
ikke er lavet færdig, og derfor returnerer `false` hver gang.

Din opgave er at løse `hasPath()` ved at kigge på de andre DFS-algoritmer.
