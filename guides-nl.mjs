// Pages d'explication du site, en néerlandais (Belgique). Mots du texte officiel AREI, Boek 1.
export default {
  schema: {
    dossier: 'eendraadschema/',
    titre: 'Eendraadschema tekenen volgens het AREI: voorbeeld en stappen',
    description: 'Wat het AREI vraagt op een eendraadschema, een volledig voorbeeld, de letters en nummers van de kringen, en de stappen om het zelf te tekenen.',
    h1: 'Een eendraadschema tekenen',
    chapeau: 'Wat het Belgische AREI vraagt voor een woning, een volledig voorbeeld en de stappen om het te tekenen.',
    carte: 'De stappen, een volledig voorbeeld en wat het AREI vraagt.',
    video: [4, 'De video: de kringen tekenen'],
    blocs: [
      ['Wat is een eendraadschema?', `
<p>Het eendraadschema (in het AREI: “eendraadsschema”) toont de volledige elektrische installatie, van de teller tot het laatste stopcontact. “Eendraad” betekent dat één lijn alle draden van dezelfde kabel voorstelt.</p>
<p>Het hoort altijd samen met het <a href="[[plan]]">situatieschema</a>, dat toont waar elk element zich in de woning bevindt.</p>
<p>Het AREI vraagt beide documenten voor elke nieuwe huishoudelijke installatie en voor elke belangrijke wijziging of uitbreiding. De verantwoordelijke voor de uitvoering van het werk stelt ze op. <cite>AREI, Boek 1, 3.1.2.1</cite></p>`],
      ['Een voorbeeld van een eendraadschema', `
<p>Dit is het schema van een verzonnen woning. U leest het van onder naar boven: de teller, de algemene verliesstroomschakelaar, de andere verliesstroomschakelaars, de automaten, de kabels, en dan de stopcontacten, lampen en toestellen.</p>
[[image:exemple-schema|Voorbeeld van een eendraadschema van een woning, met de kringen A tot P]]
[[image:exemple-schema-detail|Hetzelfde schema van dichterbij: de aankomst, de verliesstroomschakelaars D1 en D2 en de kringen A tot D]]`],
      ['Wat het schema moet tonen', `
<p>Voor een woning bevat het eendraadschema ten minste: <cite>AREI, Boek 1, 3.1.2.2</cite></p>
<ul>
<li>de leidingen: type, doorsnede en aantal geleiders;</li>
<li>de manier waarop ze geplaatst zijn (in een buis, ingebouwd, in opbouw…);</li>
<li>de verliesstroomschakelaars: type en kenmerken;</li>
<li>de automaten of zekeringen: type en kenmerken;</li>
<li>de schakelaars, stopcontacten en lichtpunten;</li>
<li>de verbindingsdozen en aftakdozen;</li>
<li>de vaste machines en toestellen;</li>
<li>de bronnen: transformator, zonnepanelen, omvormer, batterij…</li>
</ul>
<p>Het vermeldt ook de spanning en de aard van de stroom, het adres van de installatie, en de naam, de hoedanigheid en het btw-nummer (indien van toepassing) van de verantwoordelijke voor het werk. <cite>3.1.2.1</cite></p>`],
      ['De stappen', `
<ol class="etapes">
<li><strong>Verzamel de gegevens.</strong> Adres, spanning, vermogen van de teller, lijst van de ruimtes en toestellen.</li>
<li><strong>Teken de aankomst.</strong> De teller, de kabel naar het verdeelbord en de aarding.</li>
<li><strong>Plaats de algemene verliesstroomschakelaar.</strong> Die staat aan het begin van de installatie en bedraagt maximaal 300 mA. <cite>4.2.4.3</cite></li>
<li><strong>Voeg de verliesstroomschakelaars met hoge gevoeligheid toe</strong> (maximaal 30 mA) voor de stopcontacten, de verlichting, de badkamer, de wasmachine, de droogkast en de vaatwasser. Elk beschermt maximaal 8 kringen. <cite>4.2.4.3</cite></li>
<li><strong>Teken elke kring:</strong> een automaat, een kabel, en dan wat hij voedt.</li>
<li><strong>Geef elke kring een letter</strong> en elk stopcontact, elke lamp en elke bediening een nummer.</li>
<li><strong>Lees alles na</strong> en neem dezelfde letters en nummers over op het situatieschema.</li>
</ol>`],
      ['De letters en de nummers', `
<p>Elke kring krijgt een hoofdletter. Binnen de kring worden de stopcontacten, lichtpunten en sturingseenheden genummerd in de volgorde waarin u ze tegenkomt, vertrekkend van de automaat. <cite>3.1.2.1</cite></p>
<p>Het derde stopcontact van kring B heet dus B3, op het schema én op het plan.</p>`],
      ['Vier regels om te onthouden', `
<ul>
<li><strong>Maximaal 8 stopcontacten per kring.</strong> Een dubbel stopcontact telt als één. <cite>5.3.5.2</cite></li>
<li><strong>Minstens 2,5 mm² voor een kring met stopcontacten.</strong> 1,5 mm² is toegelaten voor kringen zonder stopcontact, zoals verlichting. <cite>5.2.1.2, tabel 5.1</cite></li>
<li><strong>Minstens twee verlichtingskringen</strong> zodra de woning meer dan twee ruimtes of plaatsen telt. <cite>5.3.5.2</cite></li>
<li><strong>Een eigen kring</strong> voor de wasmachine, de droogkast, de vaatwasser, het fornuis, de kookplaat, de oven, en voor elk toestel met vaste standplaats van 2 600 W of meer. <cite>5.2.1.2</cite></li>
</ul>
<p>Deze regels gelden voor een nieuwe installatie. Voor oude installaties bestaan er afwijkingen. <cite>Deel 8</cite></p>`],
    ],
    faq: [
      ['Moet het schema opnieuw voor een kleine wijziging?', 'Niet als ze echt klein is. Als de wijziging niet belangrijk is, volstaat een korte beschrijving met datum en handtekening, met de naam, de hoedanigheid en het adres van de verantwoordelijke. Het situatieschema moet wel altijd de huidige toestand tonen. <cite>3.1.2.1</cite>'],
      ['Wanneer is een controle nodig na werken?', 'Bij elke belangrijke wijziging of uitbreiding, dus een die een bijkomende impact heeft op de veiligheid. Het AREI noemt als voorbeelden het toevoegen van een kring in een woning en het vervangen van het verdeelbord door een ander bord. Dan zijn een nieuw schema, een nieuw plan en een controle vóór de ingebruikname nodig. Die controle beperkt zich tot het toegevoegde of gewijzigde gedeelte. Twijfelt u? Vraag het aan een erkend organisme. <cite>2.11.2, 3.1.2.1 en 6.4.7.3</cite>'],
      ['Wie ondertekent het schema?', 'Als de installatie bij de controle conform is, ondertekenen en dateren de verantwoordelijke voor het werk en het erkend organisme het eendraadschema en het situatieschema. <cite>3.1.2.1</cite>'],
      ['Hoe duidt u een oud deel aan?', 'Een deel waarvan de uitvoering vóór 1 oktober 1981 begon, krijgt op het schema de vermelding “oude installatie”. <cite>3.1.2.1</cite>'],
    ],
    appel: ['Teken uw schema gratis', 'In UniPos Plan verschijnen de letters en nummers vanzelf, en de controle vermeldt het artikel van het AREI.'],
  },
  plan: {
    dossier: 'situatieschema/',
    titre: 'Situatieschema elektriciteit (AREI): voorbeeld en uitleg',
    description: 'Voorbeeld van een situatieschema voor een Belgische elektrische installatie: wat het AREI vraagt, hoe u stopcontacten en schakelaars benoemt, en de stappen.',
    h1: 'Situatieschema elektriciteit: voorbeeld en uitleg',
    chapeau: 'Het situatieschema toont waar de stopcontacten, lampen, schakelaars en toestellen zich in de woning bevinden.',
    carte: 'Een voorbeeld, en hoe u stopcontacten en schakelaars benoemt.',
    video: [7, 'De video: van schema naar plan'],
    blocs: [
      ['Een voorbeeld van een situatieschema', `
<p>Dit is het gelijkvloers van een verzonnen woning. Elk symbool heeft dezelfde naam als op het <a href="[[schema]]">eendraadschema</a>. Het AREI noemt dit document het “situatieplan”.</p>
[[image:exemple-plan|Voorbeeld van een situatieschema van het gelijkvloers van een woning]]`],
      ['Wat het plan moet tonen', `
<p>Voor een woning duidt het plan de plaats aan van de elementen die op het eendraadschema staan: <cite>AREI, Boek 1, 3.1.2.3</cite></p>
<ul>
<li>de verdeelborden;</li>
<li>de verbindingsdozen en aftakdozen;</li>
<li>de stopcontacten, lichtpunten en schakelaars;</li>
<li>de vaste machines en toestellen;</li>
<li>de bronnen: transformator, zonnepanelen, omvormer, batterij…</li>
</ul>
<p>Ook het adres van de installatie en de gegevens van de verantwoordelijke voor het werk staan erop: naam, hoedanigheid en btw-nummer (indien van toepassing). <cite>3.1.2.1</cite></p>`],
      ['Hoe u elk element benoemt', `
<ul>
<li><strong>Een stopcontact of een lamp</strong> krijgt de letter van de kring en het nummer op het eendraadschema. Het tweede stopcontact van kring C heet C2.</li>
<li><strong>Een schakelaar</strong> krijgt de letter van zijn kring en het nummer van de lamp die hij bedient. De schakelaar van lamp A5 heet dus ook A5.</li>
</ul>
<p><cite>AREI, Boek 1, 3.1.2.1</cite></p>`],
      ['Eendraadschema en situatieschema: het verschil', `
<div class="tableau"><table>
<thead><tr><th></th><th>Eendraadschema</th><th>Situatieschema</th></tr></thead>
<tbody>
<tr><th>Antwoordt op</th><td>Hoe is het aangesloten?</td><td>Waar bevindt het zich?</td></tr>
<tr><th>U ziet</th><td>Beveiligingen, kabels, kringen</td><td>Ruimtes, stopcontacten, lampen, toestellen</td></tr>
<tr><th>Vorm</th><td>Eén schema per verdeelbord</td><td>Vaak één tekening per verdieping</td></tr>
<tr><th>Verband</th><td colspan="2">Dezelfde letters en dezelfde nummers</td></tr>
</tbody></table></div>`],
      ['De stappen', `
<ol class="etapes">
<li><strong>Vertrek van een plan van de woning:</strong> een PDF, een foto of muren die u zelf tekent.</li>
<li><strong>Plaats het verdeelbord,</strong> en daarna de stopcontacten, lampen en schakelaars, ruimte per ruimte.</li>
<li><strong>Voeg de vaste toestellen toe</strong> en de bronnen, zoals een omvormer of een batterij.</li>
<li><strong>Schrijf de namen</strong> van het eendraadschema naast elk symbool.</li>
<li><strong>Vergelijk met het eendraadschema:</strong> elk element ervan moet op het plan terug te vinden zijn.</li>
</ol>
<p>De symbolen die u moet gebruiken, staan op de pagina <a href="[[symboles]]">elektrische symbolen van het AREI</a>.</p>`],
    ],
    faq: [
      ['Moet u tekenen waar de kabels lopen?', 'In de lijst van het AREI voor de situatieplannen van een woning wordt het verloop van de kabels niet vermeld. <cite>3.1.2.3</cite>'],
      ['Moet het plan aangepast worden na werken?', 'Ja. Elke wijziging of uitbreiding wordt op het situatieschema aangebracht. Het moet op elk ogenblik de bestaande toestand tonen. <cite>3.1.2.1</cite>'],
      ['Kunt u met het plan beginnen?', 'Ja. In UniPos Plan kunt u eerst de stopcontacten en lampen op het plan zetten en ze daarna op een kring aansluiten. Het schema volgt.'],
    ],
    appel: ['Teken uw plan gratis', 'In UniPos Plan zet u elk stopcontact van het schema op het plan, met de naam er al bij.'],
  },
  symboles: {
    dossier: 'symbolen-arei/',
    titre: 'Elektrische symbolen AREI: lijst voor het eendraadschema',
    description: 'De symbolen uit tabel 2.23 van het AREI voor het eendraadschema en het situatieschema: stopcontacten, schakelaars, verlichting, beveiliging, toestellen.',
    h1: 'De elektrische symbolen van het AREI',
    chapeau: 'De symbolen uit tabel 2.23 van het AREI, te gebruiken op het eendraadschema en het situatieschema van een woning.',
    carte: 'Stopcontacten, schakelaars, verlichting, beveiliging, toestellen.',
    video: null,
    avant: `
<p>Deze symbolen dienen zowel voor het <a href="[[schema]]">eendraadschema</a> als voor het <a href="[[plan]]">situatieschema</a>. De namen volgen de tekst van het reglement: daar heet een stopcontact een “contactdoos”. <cite>AREI, Boek 1, hoofdstuk 2.13</cite></p>
<p>Hebt u een symbool nodig dat niet in de tabel staat? U mag een ander gebruiken als het duidelijk identificeerbaar is en in de legende wordt uitgelegd. <cite>3.1.2.1</cite></p>`,
    parties: { E: 'Schakelaars en bediening', F: 'Stopcontacten (contactdozen)', G: 'Verlichting en toestellen', D: 'Beveiliging en aarding', C: 'Kabels en buizen', B: 'Verdeelborden en dozen', H: 'Bronnen', J: 'Domotica', A: 'Aard van de stroom' },
    blocs: [],
    faq: [
      ['Wat is het verschil tussen een wisselschakelaar en een kruisschakelaar?', 'Twee wisselschakelaars bedienen een lamp vanaf twee plaatsen. Voor een derde plaats of meer komen er kruisschakelaars tussen de twee wisselschakelaars.'],
      ['Bevat tabel 2.23 alle symbolen?', 'Nee. Het AREI zegt dat deze lijst niet limitatief is. <cite>2.13</cite>'],
    ],
    appel: ['Al deze symbolen zitten in UniPos Plan', 'Kies een symbool en klik waar het moet komen. De legende van het dossier wordt vanzelf gemaakt.'],
  },
  trikker: {
    dossier: 'trikker-bestand-openen/',
    titre: 'Een Trikker-bestand (.trik) gratis openen',
    description: 'Hoe u een .trik-bestand gratis opent met UniPos Plan, op Windows, Android, Linux of in de browser, en wat er wordt overgenomen.',
    h1: 'Een Trikker-bestand (.trik) gratis openen',
    chapeau: 'Hebt u een .trik-bestand gekregen? UniPos Plan opent het gratis, en u kunt er gewoon aan verder werken.',
    carte: 'Uw .trik- en .eds-bestanden overnemen zonder te betalen.',
    video: null,
    blocs: [
      ['In vier stappen', `
<ol class="etapes">
<li><strong>Open UniPos Plan.</strong> <a href="[[telecharger]]">Installeer het</a> of start het <a href="[[app]]">in de browser</a>.</li>
<li><strong>Klik in het tabblad “Document” op “Openen”</strong> en kies uw .trik-bestand.</li>
<li><strong>Lees de melding.</strong> Het programma meldt welke elementen het niet kon overnemen.</li>
<li><strong>Sla op.</strong> Uw dossier wordt een .unipos-bestand, in een open formaat.</li>
</ol>
<p>Uw .trik-bestand wordt nooit gewijzigd.</p>`],
      ['Wat er wordt overgenomen', `
<ul>
<li>de gegevens van het dossier;</li>
<li>het <a href="[[schema]]">eendraadschema</a>: beveiligingen, kabels, stopcontacten, lampen en toestellen;</li>
<li>het <a href="[[plan]]">situatieschema</a>: verdiepingen, muren, deuren en geplaatste symbolen;</li>
<li>de vrije symbolen.</li>
</ul>`],
      ['Goed om te weten', `
<ul>
<li><strong>Versie van Trikker:</strong> het openen is gecontroleerd met bestanden van Trikker 1.5. Bij een bestand van Trikker 2 waarschuwt het programma dat het formaat nog niet is gecontroleerd.</li>
<li>Sommige aantekeningen worden niet overgenomen. Het programma meldt welke.</li>
<li>Een element dat het programma niet kent, wordt vervangen door een klein toestel met een “?”, dat u met de hand verbetert.</li>
<li>Een symbool op het plan dat niet in het schema bestaat, wordt niet overgenomen. Het programma zegt hoeveel het er zijn.</li>
<li>UniPos Plan leest .trik-bestanden, maar maakt er geen.</li>
</ul>
<p>Vergelijk het resultaat altijd met het origineel voor u het afdrukt.</p>`],
    ],
    faq: [
      ['Wordt mijn bestand naar het internet gestuurd?', 'Nee. Ook in de browser wordt het bestand op uw toestel gelezen, en het blijft daar.'],
      ['En bestanden van Eendraadschema (.eds)?', 'Die opent u op dezelfde manier, met de knop “Openen”.'],
      ['Is UniPos Plan verbonden met Trikker?', 'Nee. Trikker is een programma van Bluebits. UniPos Plan is onafhankelijke vrije software, zonder band met dat bedrijf.'],
    ],
    appel: ['Probeer het met uw bestand', 'Gratis, zonder account en zonder reclame.'],
  },
};
export const mots = {
  guides: 'Gidsen', guidesTitre: 'Praktische gidsen', guidesChapeau: 'Het eendraadschema, het situatieschema en de symbolen, eenvoudig uitgelegd met de artikels van het AREI.',
  accueil: 'Startpagina', questions: 'Veelgestelde vragen', aussi: 'Lees ook', agrandir: 'Afbeelding vergroten',
  source: 'Regels nagelezen in het AREI, Boek 1, versie 07, van kracht sinds 1 november 2026. Deze pagina helpt om het te begrijpen: de officiële tekst en het erkend organisme hebben altijd het laatste woord.',
};
