# Sprintplanning Maze Runner

De website geeft bezoekers een introductie op de film *The Maze Runner*. In sprint 1 kunnen bezoekers de site gebruiken om het verhaal, de personages en antwoorden op veelgestelde vragen te vinden. In sprint 2 kunnen ze trailers en beelden bekijken en het lokale vraagformulier gebruiken.

De twee sprints, effort en verdeling over teamleden zijn een voorstel. Gebruik de sprintnamen uit jullie Azure-project, bespreek de schattingen en vervang A, B en C door echte namen. Als je individueel werkt, vul je je eigen naam in.

## User story map voor Miro

Maak van iedere activiteit een kolom, van iedere sprint een rij en van iedere user story één kaartje. Neem het Azure-work-itemnummer op het kaartje over zodra de story in Azure staat. Gebruik exact dezelfde sprintindeling in Miro en in het veld **Iteration Path** in Azure Boards. [User Story Map-template van Miro](https://miro.com/templates/user-story-map/)

| Sprint | Starten en navigeren | De film ontdekken | Trailers en beelden bekijken | Antwoorden vinden |
|---|---|---|---|---|
| Sprint 1 · Basiswebsite | US01 Homepage en navigatie gebruiken | US02 Filminformatie bekijken | | US03 Veelgestelde vragen bekijken |
| Sprint 2 · Media en vragen | | | US04 Trailers bekijken · US05 Galerij bekijken | US06 Een vraag stellen |

Azure-structuur onder het epic **Maze Runner-website**. Plaats US01 onder **Homepage en navigatie**, US02 onder **Filminformatie**, US04 en US05 onder **Media** en US03 en US06 onder **Vragen en contact**. Verplaats de bestaande taak **Menu maken** naar US01. Voeg de HTML-, review- en mergetaken toe als subtaken van de bijbehorende story.

## User stories en HTML-taken

| Story | Sprint | Eigenaar (voorbeeld) | Effort | HTML-taak met wireframe |
|---|---|---|---:|---|
| US01 · Homepage en navigatie gebruiken | 1 | Teamlid A | 3 | HTML – homepage en navigatie bouwen · [wireframe](wireframes/01-homepage.png) |
| US02 · Filminformatie bekijken | 1 | Teamlid B | 5 | HTML – verhaal en personages toevoegen · [wireframe](wireframes/02-film.png) |
| US03 · Veelgestelde vragen bekijken | 1 | Teamlid C | 3 | HTML – FAQ met uitklapbare antwoorden bouwen · [wireframe](wireframes/03-faq.png) |
| US04 · Trailers bekijken | 2 | Teamlid A | 3 | HTML – trailersectie en videolinks bouwen · [wireframe](wireframes/04-trailers.png) |
| US05 · Galerij bekijken | 2 | Teamlid B | 3 | HTML – galerij met vergrote weergave bouwen · [wireframe](wireframes/05-galerij.png) |
| US06 · Een vraag stellen | 2 | Teamlid C | 5 | HTML – vraagformulier bouwen · [wireframe](wireframes/06-vraag.png) |

Beide sprints bevatten in dit voorstel 11 punten.

### Sprint 1

- **US01** · Als bezoeker wil ik op de homepage zien waar de website over gaat en naar de onderdelen kunnen gaan, zodat ik snel vind wat ik zoek. **Acceptatiecriteria** · De homepage toont de titel en een korte introductie. De geplande links naar De film en FAQ werken op mobiel en desktop.
- **US02** · Als bezoeker wil ik het verhaal en de belangrijkste personages leren kennen, zodat ik weet waar de film over gaat. **Acceptatiecriteria** · De filmsectie toont een korte beschrijving, het jaar, de regisseur en minimaal drie personages met hun acteurs.
- **US03** · Als bezoeker wil ik antwoorden op veelgestelde vragen kunnen openen, zodat ik snel meer over de film te weten kom. **Acceptatiecriteria** · Minimaal drie vragen hebben een antwoord. De antwoorden kunnen met de muis en het toetsenbord worden geopend en gesloten.

### Sprint 2

- **US04** · Als bezoeker wil ik trailers kunnen bekijken, zodat ik een indruk krijg van de film. **Acceptatiecriteria** · De bezoeker kan tussen twee officiële trailers kiezen. Voor beide trailers is ook een rechtstreekse YouTube-link beschikbaar.
- **US05** · Als bezoeker wil ik afbeeldingen kunnen vergroten, zodat ik details van de locaties kan bekijken. **Acceptatiecriteria** · Minimaal drie beelden hebben een bijschrift en alt-tekst. Elk beeld kan worden geopend en met een sluitknop of de Escape-toets worden gesloten.
- **US06** · Als bezoeker wil ik een vraag kunnen invoeren en lokaal opslaan, zodat ik die kan bewaren binnen dit schoolproject. **Acceptatiecriteria** · Onderwerp en vraag zijn verplicht. Bij opslaan toont de website een bevestiging. Het formulier vermeldt dat de vraag alleen in de browser wordt bewaard.

## Taken per story

- **HTML – [onderdeel] bouwen** · Voeg het PNG-wireframe uit de tabel toe als bijlage bij de HTML-taak. Gebruik de acceptatiecriteria om te bepalen wanneer de taak af is.
- **Review – [onderdeel] controleren** · Laat een teamlid de GitHub-pull request en de acceptatiecriteria nakijken. Laat diegene de functie op mobiel en desktop testen en de bevindingen in de pull request vastleggen.
- **Merge – [onderdeel] samenvoegen** · Voeg de pull request na goedkeuring samen met de standaardbranch en controleer de functie daarna opnieuw.

Hergebruik bestaande subtaken als **Filmbeschrijving toevoegen**, **Personages toevoegen**, **Video’s testen** en **Antwoorden toevoegen**. Geef de taak **kijken** een concreet doel, bijvoorbeeld **Filminformatie controleren op mobiel en desktop**.

## Checklist voor de 15 beoordelingspunten

| Punten | Onderdeel | Wat de docent kan controleren |
|---:|---|---|
| 4 | GitHub | Een featurebranch in de GitHub-repository, bijvoorbeeld `feature/us01-homepage`. |
| 2 | Miro | Een Miro-board met activiteiten, afzonderlijke user stories en rijen per sprint. |
| 4 | Sprint | **Iteration Path** komt per story overeen met de sprintrij in Miro. |
| 1 | Teamlid | **Assigned To** bevat een echt teamlid op elke geplande story. |
| 1 | Status | **State** staat op **Committed** bij stories die het team voor de sprint heeft toegezegd. |
| 1 | Effort | De schatting staat in **Story Points** bij Agile of in **Effort** bij Scrum. |
| 1 | Wireframes | Het bijbehorende PNG-bestand staat als bijlage op de **HTML-taak**. |
| 1 | Review en merge | Er staan twee afzonderlijke subtaken onder de story. |

Je screenshot toont **User Story** en **Active**, wat past bij het standaard Agile-proces. Open een story en controleer of **Committed** bij **State** beschikbaar is. Als de keuze ontbreekt, kan een beheerder bij een overgenomen Agile-proces een aangepaste status toevoegen. Stem met je docent af welke instelling voor jullie opdracht geldt. [Azure Boards-procesvergelijking](https://learn.microsoft.com/azure/devops/boards/work-items/guidance/choose-process) · [Aangepaste status instellen](https://learn.microsoft.com/azure/devops/organizations/settings/work/customize-process-workflow)

Gebruik het keuzemenu in Azure Boards om van **Epics** naar de backlog met stories te gaan. Toon in **Column Options** de velden **Assigned To**, **Iteration Path**, **State** en **Story Points** of **Effort**. Zet elke story in de juiste sprint en controleer de subtaken vanuit **Boards → Sprints → Backlog**. [Sprints toewijzen in Azure Boards](https://learn.microsoft.com/azure/devops/boards/sprints/assign-work-sprint)

Maak de featurebranch in de GitHub-repository en deel de link naar de branch of het overzicht met branches. [Branches aanmaken in GitHub](https://docs.github.com/en/pull-requests/how-tos/commit-changes/managing-branches-within-your-repository)
