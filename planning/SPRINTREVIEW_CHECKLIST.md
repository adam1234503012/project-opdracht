# Sprintreview checklist

Deze checklist sluit aan op de rubric van 16 punten uit **Sprint review beoordeling**. De code en documenten staan lokaal in deze repository. Azure Boards en Miro zijn externe systemen en moeten daar zichtbaar worden ingevuld.

| Criterium | Huidige controle | Nog nodig voor de demo |
|---|---|---|
| Alle code is gecommit | Gereed. Commit `8de4389` bevat de laatste website, planning, wireframes, checklist en het Word-verslag. | Controleer de commit tijdens de demo in GitHub. |
| Er is op verschillende branches gewerkt | Gedeeltelijk aanwezig. GitHub bevat `feature/faq`, `feature/homepage`, `feature/media`, `feature/website` en `feature/website-en-planning`. | Controleer in GitHub dat de commits echt op deze branches staan. |
| Werk komt overeen met sprintplanning | Aanwezig in de lokale planning en website. | Controleer Azure-workitems tegen `planning/SPRINTPLANNING.md`. |
| Featurebranches zijn vóór de sprintreview gemerged | Niet lokaal bewezen. | Merge de afgeronde branches naar `main` vóór de demo. |
| Functionaliteit werkt tijdens demo | Lokaal gecontroleerd. De navigatie, trailerlink, foto en hoofdcast staan in `index.html`. | Demonstreer vanaf de devbranch en toon de werkende link. |
| Demo komt vanaf de devbranch | Voorbereid. De gecontroleerde commit staat op `dev`. | Open de website vanuit de devbranch en toon de branchnaam. |
| Student begrijpt de code | Voorbereid in `README.md` en de uitleg hieronder. | Leg tijdens de demo HTML-structuur, CSS-layout, externe trailerlink en responsive media query uit. |

## Uitleg voor de demo

- `index.html` bevat de structuur van de pagina. De navigatielinks verwijzen naar de secties verhaal, trailer, galerij en hoofdcast.
- `styles.css` bevat kleuren, typografie, kaarten, grid-layout en de mobiele breakpoint bij 720 pixels.
- De trailer is een gewone link naar de officiële YouTube-video. Dat voorkomt de YouTube-fout 153 die bij een lokaal geopende iframe kan verschijnen.
- `assets/doolhof.jpg` is de enige galerijfoto die door de pagina wordt gebruikt.
- De hoofdcast gebruikt een beschrijvende lijst met de rollen en acteurs.
