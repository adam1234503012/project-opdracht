# Sprintplanning Maze Runner

De website geeft bezoekers een samenvatting van de film en informatie over de hoofdcast. Bezoekers kunnen de officiële trailer openen en één conceptbeeld van het doolhof bekijken. Deze planning gebruikt twee voorgestelde sprints. Neem de echte sprintnamen en teamleden over uit Azure Boards. De effort hieronder is een eerste schatting.

## User story map voor Miro

Maak in Miro één kaart per user story. Zet de activiteiten bovenaan en de sprints onder elkaar. Gebruik in Miro en Azure Boards dezelfde sprintnamen. Voeg op ieder kaartje de link naar de bijbehorende Azure-story toe. [Miro-template](https://miro.com/templates/user-story-map/)

| Sprint | Starten en navigeren | De film ontdekken | Media bekijken |
|---|---|---|---|
| Sprint 1 · Basiswebsite | US01 Navigeren op de website | US02 Verhaal en hoofdcast bekijken | |
| Sprint 2 · Media | | | US04 Filmtrailer bekijken · US05 Galerijfoto bekijken |

De FAQ (US03) en het vraagformulier (US06) staan hieronder als mogelijke uitbreidingen voor een latere sprint.

## Stories en subtaken in Azure Boards

Gebruik het epic **Maze Runner-website**. Plaats US01 onder **Homepage en navigatie**, US02 onder **Filminformatie** en US04 en US05 onder **Media**. Hergebruik de bestaande stories voor filminformatie, trailers en galerij. Koppel **Menu maken** aan US01.

| Story | Sprint | Assigned To (voorbeeld) | Effort | HTML-taak met wireframe | Reviewtaak | Mergetaak |
|---|---|---|---:|---|---|---|
| US01 · Navigeren op de website | 1 | Teamlid A | 2 | HTML – homepage en menu bouwen · [wireframe](wireframes/01-navigatie.png) | Review – homepage en menu | Merge – homepage en menu |
| US02 · Verhaal en hoofdcast bekijken | 1 | Teamlid B | 3 | HTML – filminformatie en hoofdcast toevoegen · [wireframe](wireframes/02-hoofdcast.png) | Review – filminformatie en hoofdcast | Merge – filminformatie en hoofdcast |
| US04 · Filmtrailer bekijken | 2 | Teamlid A | 2 | HTML – trailerlink toevoegen · [wireframe](wireframes/04-filmtrailer.png) | Review – trailerlink | Merge – trailerlink |
| US05 · Galerijfoto bekijken | 2 | Teamlid B | 2 | HTML – galerijfoto toevoegen · [wireframe](wireframes/05-galerijfoto.png) | Review – galerijfoto | Merge – galerijfoto |

### Beschrijving en acceptatiecriteria

- **US01** · Als bezoeker wil ik via het menu naar de onderdelen kunnen gaan, zodat ik snel vind wat ik zoek. De homepage toont de filmtitel en het jaar. De links naar Het verhaal, Trailer, Galerij en Hoofdcast werken op mobiel en desktop.
- **US02** · Als bezoeker wil ik het verhaal en de hoofdpersonages leren kennen, zodat ik weet waar de film over gaat en wie welke rol speelt. De website toont een samenvatting zonder spoilers, de filmgegevens en zes personages met hun acteursnamen en een korte beschrijving.
- **US04** · Als bezoeker wil ik de officiële trailer kunnen openen, zodat ik een indruk krijg van de film. De afspeelknop opent de officiële video op YouTube, ook als ik de HTML rechtstreeks open.
- **US05** · Als bezoeker wil ik een beeld van het doolhof kunnen bekijken, zodat ik een indruk krijg van de locatie. De galerij toont één beeld met een bijschrift en alt-tekst.

Voeg het PNG-bestand uit de tabel toe als bijlage bij de HTML-taak. Laat bij de review een teamlid de acceptatiecriteria controleren op mobiel en desktop en de bevindingen in de pull request vastleggen. Voeg de pull request na goedkeuring samen in de mergetaak.

### Latere uitbreidingen

- **US03 · Veelgestelde vragen bekijken** · Als bezoeker wil ik antwoorden kunnen openen, zodat ik snel meer over de film te weten kom. [Wireframe](wireframes/03-faq.png)
- **US06 · Een vraag stellen** · Als bezoeker wil ik een vraag kunnen invoeren, zodat ik die kan bewaren binnen dit schoolproject. [Wireframe](wireframes/06-vraag.png)

## Checklist voor de 15 beoordelingspunten

| Punten | Onderdeel | Wat de docent kan controleren |
|---:|---|---|
| 4 | GitHub | De featurebranch [feature/website-en-planning](https://github.com/adam1234503012/project-opdracht/tree/feature/website-en-planning) staat in de repository. |
| 2 | Miro | Eén Miro-board met activiteiten, afzonderlijke user stories en rijen per sprint. |
| 4 | Sprint | **Iteration Path** komt per story overeen met de sprintrij in Miro. |
| 1 | Teamlid | **Assigned To** bevat een echt teamlid op elke geplande story. |
| 1 | Status | **State** staat op **Committed** bij stories die voor de sprint zijn toegezegd. |
| 1 | Effort | De schatting staat in **Story Points** bij Agile of **Effort** bij Scrum. |
| 1 | Wireframes | Het bijbehorende PNG-bestand staat als bijlage op de **HTML-taak**. |
| 1 | Review en merge | Er staan twee afzonderlijke subtaken onder de story. |

Controleer in Azure Boards **Assigned To**, **Iteration Path**, **State** en **Story Points** of **Effort**. De eerdere screenshot toont **User Story** en **Active**, wat past bij het standaard Agile-proces. Als **Committed** ontbreekt, stem dan met je docent af welke instelling voor jullie opdracht geldt. Een beheerder kan zo nodig een aangepaste status toevoegen aan een overgenomen Agile-proces. [Azure Boards-procesvergelijking](https://learn.microsoft.com/azure/devops/boards/work-items/guidance/choose-process) · [Aangepaste status instellen](https://learn.microsoft.com/azure/devops/organizations/settings/work/customize-process-workflow) · [Sprints toewijzen](https://learn.microsoft.com/azure/devops/boards/sprints/assign-work-sprint)
