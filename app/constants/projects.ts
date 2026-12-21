type Translation = { nl: string; en: string };
const text = (nl: string, en: string): Translation => ({ nl, en });

type ProjectStory = {
  initials: string;
  color: string;
  summary: Translation;
  paragraphs: Translation[];
  captions: Record<string, Translation>;
  results?: { scenario: Translation; outcome: Translation }[];
};

export const stories: Record<string, ProjectStory> = {
  "/projects/invoice-pilot": {
    initials: "IP",
    color: "#328bdb",
    summary: text(
      "InvoicePilot leest pdf-facturen uit en laat je de bedragen en factuurgegevens controleren voordat je de factuur goedkeurt.",
      "InvoicePilot reads PDF invoices and lets you check the amounts and invoice details before you approve them.",
    ),
    paragraphs: [
      text(
        "InvoicePilot is een webapp die factuurgegevens uit een pdf overneemt. Ik wilde uitzoeken hoeveel van het invoerwerk ik aan een lokaal taalmodel kon overlaten en welke gegevens ik daarna zelf nog zou moeten controleren.",
        "InvoicePilot is a web app that fills in invoice details from a PDF. I wanted to find out how much data entry a local language model could handle and which details I’d still need to check myself.",
      ),
      text(
        "Als je een factuur uploadt, haalt Laravel de tekst uit de pdf. Via Ollama vraag ik Qwen3 om daar zeven gegevens uit te halen, waaronder het factuurnummer en de bedragen. In Filament heb ik een scherm gebouwd waarop je die gegevens kunt nakijken en aanpassen voordat je de factuur goedkeurt.",
        "When you upload an invoice, Laravel extracts the text from the PDF. I use Ollama to ask Qwen3 for seven fields, including the invoice number and amounts. I built a review screen in Filament where you can check and edit those fields before approving the invoice.",
      ),
      text(
        "Bij de bedragen kan de app al een deel van die controle doen. Als het subtotaal en de btw samen afwijken van het totaal, krijg je een waarschuwing. Bij een factuurnummer is zo’n fout lastiger te herkennen. Op een van mijn testfacturen stond HC-2026-500. De pdf-lezer las het nummer goed, maar het taalmodel liet steeds de laatste nul weg.",
        "The app can check some of those fields for you. If the subtotal and VAT don’t add up to the total, you get a warning. A mistake in an invoice number is harder to spot. One of my test invoices was numbered HC-2026-500. The PDF reader got it right, but the model kept dropping the last zero.",
      ),
      text(
        "Ik heb de instructie aan het model aangepast en dezelfde twaalf testfacturen opnieuw verwerkt. Dit keer las het model alle 84 velden goed uit, tegenover 83 bij de eerste test. Dat ene verschil laat voor mij goed zien waarom ik de originele uitvoer bewaar. Zo kan ik ook na een handmatige correctie terugzoeken waar het misging.",
        "I revised the prompt and ran the same twelve test invoices through the app again. This time the model got all 84 fields right, up from 83. That missing zero is a good example of why I keep the original model response. Even after someone corrects a field, I can go back and see where the error crept in.",
      ),
    ],
    captions: {
      "invoice-overview.png": text(
        "In het overzicht zie je per leverancier welke facturen nog op controle wachten.",
        "The overview shows which invoices are waiting for review.",
      ),
      "invoice-review.png": text(
        "Het controleformulier waarschuwt als de bedragen niet optellen.",
        "The review form flags amounts that don’t add up.",
      ),
    },
  },
  "/projects/fix-my-city": {
    initials: "FC",
    color: "#1954a3",
    summary: text(
      "Met FixMyCity meld je een probleem in de buurt op de kaart. Als een beheerder de status wijzigt, krijg je bericht.",
      "FixMyCity lets residents report a problem on a map and get a notification when its status changes.",
    ),
    paragraphs: [
      text(
        "FixMyCity is een webapp waarmee bewoners problemen in hun buurt kunnen melden en volgen. Ik wilde dat je ook vóór het melden al kon zien wat er in de buurt speelt. Is er bijvoorbeeld een lantaarnpaal kapot, dan zie je op de kaart of iemand die al heeft gemeld. Anders kun je zelf de plek aanwijzen en een foto toevoegen.",
        "FixMyCity is a web app for reporting and tracking neighbourhood issues. I wanted residents to see what others had already reported. If a streetlight goes out, for example, you can check the map first. If nobody has reported it yet, you can mark the spot and attach a photo.",
      ),
      text(
        "Voor deze schoolopdracht bouwde ik ook de andere kant van dat proces. Een beheerder bekijkt de binnengekomen meldingen in een dashboard en past de status aan. Degene die de melding deed krijgt daar automatisch bericht van. In je profiel kun je al je eigen meldingen terugvinden.",
        "For this course project I also built the other side of that exchange. An administrator reviews reports in a dashboard and updates their status. The person who submitted the report gets a notification, and can look back through their reports on their profile.",
      ),
      text(
        "De kaart, de lijst en het beheerscherm tonen allemaal dezelfde melding. Daarom laat ik de Spring Boot-API bepalen wie de melding mag aanpassen en wanneer er een bericht uitgaat. Vue haalt de gegevens voor elk scherm bij die API op. De meldingen staan in MySQL en de foto’s in S3.",
        "The map, feed and admin dashboard all show the same report. I put the rules for editing a report and sending notifications in the Spring Boot API. Each Vue screen reads from that API, with MySQL storing the reports and S3 storing the photos.",
      ),
    ],
    captions: {
      "home.png": text(
        "De startpagina van FixMyCity.",
        "The FixMyCity landing page.",
      ),
      "feed.png": text(
        "Filter de meldingen en bekijk de actuele status.",
        "Filter reports and check their current status.",
      ),
      "map.png": text(
        "Op de kaart zie je welke problemen al gemeld zijn.",
        "The map shows problems that residents have already reported.",
      ),
      "profile.png": text(
        "Alle meldingen die je zelf hebt gedaan.",
        "Your own reports, collected on your profile.",
      ),
      "admin.png": text(
        "Beheerders werken de status van een melding bij.",
        "Administrators update a report’s status here.",
      ),
    },
  },
  "/projects/game-backlog": {
    initials: "GB",
    color: "#7d499e",
    summary: text(
      "In Game Backlog houd ik bij welke games ik heb, welke ik nog wil spelen en waar ik al aan begonnen ben.",
      "I use Game Backlog to keep track of the games I own, the ones I want to play and the ones I’ve started.",
    ),
    paragraphs: [
      text(
        "Game Backlog is een app waarin ik mijn gamecollectie en mijn speellijst bijhoud. Ik heb genoeg games die ik jaren geleden heb gekocht en waar ik nog steeds aan moet beginnen. Daarom kun je per game apart aangeven of je hem bezit en of je hem al speelt.",
        "Game Backlog is an app for keeping track of my collection and the games I want to play. I own plenty of games I bought years ago and still haven’t started. That’s why the app tracks ownership and play status separately.",
      ),
      text(
        "De opdracht was om dezelfde Flutter-app op twee manieren te laten werken. In de lokale versie sla je je collectie op in SQLite en kun je er ook zonder internet bij. De andere versie gebruikt een Laravel-API. Zodra je daar een game toevoegt, zoekt de server op de achtergrond extra informatie en de omslag op.",
        "The assignment was to make one Flutter app work with two storage options. The local version keeps your collection in SQLite so you can browse it offline. The other version uses a Laravel API. When you add a game there, the server looks up extra details and cover art in the background.",
      ),
      text(
        "Bij het bouwen heb ik de schermen steeds dezelfde vier handelingen laten gebruiken. Ze kunnen games ophalen, toevoegen, wijzigen en verwijderen. Alleen de laag daaronder weet of een wijziging een SQL-query of een verzoek aan de server wordt. Daardoor kon ik beide versies met hetzelfde bewerkscherm testen.",
        "I gave the screens the same four operations in both versions. They can fetch, add, edit and delete games. The layer underneath decides whether an edit becomes a SQL query or a request to the server. That let me test both versions with the same edit screen.",
      ),
    ],
    captions: {
      "home.jpg": text(
        "De games in mijn collectie.",
        "The games in my collection.",
      ),
      "create.jpg": text(
        "Bij het toevoegen kies je apart of je de game hebt en of je hem speelt.",
        "Ownership and play status are separate choices when adding a game.",
      ),
      "detail.jpg": text(
        "De informatie die de server voor deze game heeft opgehaald.",
        "Game details retrieved by the server.",
      ),
      "edit.jpg": text(
        "Hier pas je de gegevens van een game aan.",
        "Editing a game in the collection.",
      ),
    },
  },
  "/projects/receipt-splitter": {
    initials: "RS",
    color: "#289899",
    summary: text(
      "Met Receipt Splitter verdeel je een bon per artikel en zie je na elke terugbetaling wie nog wat moet betalen.",
      "Receipt Splitter divides a bill item by item and keeps track of what everyone owes as payments come in.",
    ),
    paragraphs: [
      text(
        "Ik bouwde Receipt Splitter om na een etentje makkelijk uit te rekenen wie wat moet terugbetalen. In de app verdeel je de rekening per artikel. Ga je met z’n drieën uit eten en delen twee mensen een voorgerecht, dan kun je alleen die twee laten meebetalen aan dat gerecht.",
        "I built Receipt Splitter to work out who owes what after a meal out. The app lets you split the bill item by item. If three people go out for dinner and two share a starter, you can divide just that dish between those two.",
      ),
      text(
        "Ik wilde vooral voorkomen dat je na het eten de hele bon moet overtypen. Je maakt een foto of kiest er een uit je galerij. ML Kit leest de tekst en mijn Flutter-app zet de herkende regels in een concept. Daar kun je een verkeerd gelezen prijs aanpassen voordat je de rekening verdeelt.",
        "I wanted to avoid typing out a whole receipt after dinner. You take a photo or pick one from your gallery. ML Kit reads the text and my Flutter app turns the lines into a draft. You can fix a misread price before you split the bill.",
      ),
      text(
        "Betaalt iemand alvast een deel terug, dan rekent de app meteen uit wat er nog openstaat. Ik bereken dat saldo uit de uitgaven en betalingen die al op het toestel staan. Zo hoef ik bij een correctie geen tweede totaal bij te werken. De gegevens blijven via Drift in een lokale SQLite-database.",
        "When someone pays part of their share, the app works out what’s left. I calculate the balance from the expenses and payments already on the device. That way a correction doesn’t leave a second total out of date. Drift stores the records in a local SQLite database.",
      ),
    ],
    captions: {
      "dashboard.jpg": text(
        "Openstaande bedragen en recente concepten.",
        "Outstanding balances and recent drafts.",
      ),
      "settled.jpg": text(
        "Concepten, openstaande en betaalde rekeningen.",
        "Draft, open and settled bills.",
      ),
      "bill-draft.jpg": text(
        "Controleer de regels die van de bon zijn overgenomen.",
        "Review the items read from the receipt.",
      ),
      "bill.jpg": text(
        "Per uitgave zie je wie heeft betaald en wie meedeelt.",
        "Each expense shows who paid and who shares the cost.",
      ),
      "debtors.jpg": text(
        "Het openstaande bedrag per persoon over alle rekeningen.",
        "Each person’s balance across all bills.",
      ),
    },
  },
  "/projects/stock-guard": {
    initials: "SG",
    color: "#26654d",
    summary: text(
      "StockGuard is een Laravel-API die voorraad reserveert voor bestellingen, ook als meerdere klanten tegelijk bestellen.",
      "StockGuard is a Laravel API that reserves stock for orders, even when several customers place orders at once.",
    ),
    paragraphs: [
      text(
        "Met StockGuard wilde ik uitzoeken hoe je voorkomt dat een webshop het laatste exemplaar van een product twee keer verkoopt. Dat kan gebeuren als twee klanten tegelijk bestellen. Beide verzoeken lezen dat er nog één exemplaar is voordat een van de twee de voorraad heeft bijgewerkt.",
        "I built StockGuard to find out how to stop an online shop from selling its last item twice. When two customers order at the same time, both requests can see one item left before either has updated the stock count.",
      ),
      text(
        "In StockGuard vergrendelt PostgreSQL de rij van het product voordat Laravel de voorraad controleert. Het aanmaken van de reservering en het verlagen van de voorraad gebeuren in één transactie. Het volgende verzoek voor dat product wacht tot de transactie klaar is en ziet dan de nieuwe voorraad.",
        "In StockGuard, PostgreSQL locks the product row before Laravel checks the quantity. Creating the reservation and deducting stock happen in one transaction. The next request for that product waits for the transaction to finish and sees the updated count.",
      ),
      text(
        "Een ander geval is een klant die na een time-out opnieuw op bestellen klikt. Als de eerste reservering al gelukt is, geeft de API bij dezelfde sleutel en hetzelfde aantal de bestaande reservering terug. Ik heb beide situaties met k6 getest en na elke run in PostgreSQL gecontroleerd of de reserveringen en de resterende voorraad samen nog steeds op tien uitkwamen.",
        "A customer retrying after a timeout is a different case. If the first reservation succeeded, sending the same key and quantity returns that reservation. I tested both scenarios with k6 and checked PostgreSQL after each run to make sure the reserved and remaining quantities still added up to ten.",
      ),
    ],
    captions: {},
    results: [
      {
        scenario: text("100 verschillende sleutels", "100 distinct keys"),
        outcome: text(
          "10 reserveringen, 90 afwijzingen",
          "10 reservations, 90 rejections",
        ),
      },
      {
        scenario: text(
          "100 keer dezelfde sleutel",
          "100 requests with one key",
        ),
        outcome: text(
          "1 reservering, 99 keer hetzelfde antwoord",
          "1 reservation, 99 replays",
        ),
      },
    ],
  },
};
