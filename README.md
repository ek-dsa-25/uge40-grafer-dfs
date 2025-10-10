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

## Øveopgave 1: Lav `hasPath()` så den regner rigtigt

Din opgave er at løse `hasPath()` ved at kigge på de andre DFS-algoritmer.

## Øveopgave 2: Lav `bfsIterative()` ved brug af kø

Din opgave er at kopiere `dfsIterative()`, men gøre brug af en kø i stedet for en stak.

En hurtig reminder om stakke og køer:

- De kan begge laves med helt almindelige lister / arrays
- En stak fungerer ved `.push()` og `.pop()`: Der tilføjes og fjernes fra enden ("toppen") af stakken
- En kø fungerer ved `.push()` og `.shift()`: Der tilføjes til enden, men fjernes fra starten af køen

Hvis man lægger nabo-noder i kø før man besøger dem, opnår man helt automatisk en breddesøgning.
