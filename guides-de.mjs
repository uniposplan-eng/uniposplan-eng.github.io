// Pages d'explication du site, en allemand. Mots du texte officiel (Buch 1) et mots courants.
export default {
  schema: {
    dossier: 'einlinienschema/',
    titre: 'Einlinienschema nach AREI/RGIE: Beispiel und Schritte',
    description: 'Was die belgische AREI/RGIE auf einem Einlinienschema verlangt, ein vollständiges Beispiel, Buchstaben und Nummern der Stromkreise und die Schritte.',
    h1: 'Ein Einlinienschema zeichnen',
    chapeau: 'Was die belgische AREI/RGIE für eine Wohnung verlangt, ein vollständiges Beispiel und die Schritte zum Zeichnen.',
    carte: 'Die Schritte, ein vollständiges Beispiel und die Vorschriften.',
    video: [4, 'Das Video: die Stromkreise zeichnen'],
    blocs: [
      ['Was ist ein Einlinienschema?', `
<p>Das Einlinienschema (in der AREI/RGIE: „Einstrich-Schema“) zeigt die gesamte elektrische Anlage, vom Zähler bis zur letzten Steckdose. Eine einzige Linie steht dabei für alle Adern eines Kabels.</p>
<p>Dazu gehört immer der <a href="[[plan]]">Lageplan</a>. Er zeigt, wo sich jedes Element im Haus befindet.</p>
<p>Die AREI/RGIE verlangt beide Unterlagen für jede neue Hausanlage und für jede wesentliche Änderung oder Erweiterung. Der für die Ausführung der Arbeit Verantwortliche erstellt sie. <cite>AREI/RGIE, Buch 1, 3.1.2.1</cite></p>`],
      ['Ein Beispiel für ein Einlinienschema', `
<p>Hier sehen Sie das Schema eines erfundenen Hauses. Es wird von unten nach oben gelesen: der Zähler, der Haupt-FI-Schutzschalter, die weiteren FI-Schutzschalter, die Leitungsschutzschalter, die Kabel und dann die Steckdosen, Lampen und Geräte.</p>
[[image:exemple-schema|Beispiel für ein Einlinienschema eines Hauses mit den Stromkreisen A bis P]]
[[image:exemple-schema-detail|Dasselbe Schema aus der Nähe: die Einspeisung, die FI-Schutzschalter D1 und D2 und die Stromkreise A bis D]]`],
      ['Was das Schema zeigen muss', `
<p>Für eine Wohnung gibt das Einlinienschema mindestens Folgendes an: <cite>AREI/RGIE, Buch 1, 3.1.2.2</cite></p>
<ul>
<li>die Leitungen: Typ, Querschnitt und Anzahl der Leiter;</li>
<li>die Art der Verlegung (im Rohr, in der Wand, sichtbar auf der Wand…);</li>
<li>die FI-Schutzschalter: Typ und Eigenschaften;</li>
<li>die Leitungsschutzschalter oder Sicherungen: Typ und Eigenschaften;</li>
<li>die Schalter, Steckdosen und Lichtpunkte;</li>
<li>die Verbindungs- und Abzweigdosen;</li>
<li>die ortsfesten Maschinen und Geräte;</li>
<li>die Quellen: Transformator, Solarmodule, Wechselrichter, Batterie…</li>
</ul>
<p>Außerdem stehen darauf die Spannung und die Stromart, die Adresse der Anlage sowie Name, Eigenschaft und Mehrwertsteuernummer (falls vorhanden) des Verantwortlichen. <cite>3.1.2.1</cite></p>`],
      ['Die Schritte', `
<ol class="etapes">
<li><strong>Sammeln Sie die Angaben.</strong> Adresse, Spannung, Leistung des Zählers, Liste der Räume und Geräte.</li>
<li><strong>Zeichnen Sie die Einspeisung.</strong> Der Zähler, das Kabel zum Verteiler und die Erdung.</li>
<li><strong>Setzen Sie den Haupt-FI-Schutzschalter.</strong> Er sitzt am Anfang der Anlage und hat höchstens 300 mA. <cite>4.2.4.3</cite></li>
<li><strong>Fügen Sie die FI-Schutzschalter mit hoher Empfindlichkeit hinzu</strong> (höchstens 30 mA), und zwar für Steckdosen, Beleuchtung, Badezimmer, Waschmaschine, Wäschetrockner und Geschirrspüler. Jeder schützt höchstens 8 Stromkreise. <cite>4.2.4.3</cite></li>
<li><strong>Zeichnen Sie jeden Stromkreis:</strong> ein Leitungsschutzschalter, ein Kabel und dann das, was er versorgt.</li>
<li><strong>Geben Sie jedem Stromkreis einen Buchstaben</strong> und jeder Steckdose, jeder Lampe und jeder Steuerung eine Nummer.</li>
<li><strong>Prüfen Sie alles</strong> und übernehmen Sie dieselben Buchstaben und Nummern in den Lageplan.</li>
</ol>`],
      ['Buchstaben und Nummern', `
<p>Jeder Stromkreis erhält einen Großbuchstaben. Im Stromkreis werden Steckdosen, Lichtpunkte und Steuerwerke in der Reihenfolge nummeriert, in der sie ab dem Leitungsschutzschalter vorkommen. <cite>3.1.2.1</cite></p>
<p>Die dritte Steckdose des Stromkreises B heißt also B3, auf dem Schema und auf dem Lageplan.</p>`],
      ['Vier Regeln zum Merken', `
<ul>
<li><strong>Höchstens 8 Steckdosen pro Stromkreis.</strong> Eine Doppelsteckdose zählt als eine. <cite>5.3.5.2</cite></li>
<li><strong>Mindestens 2,5 mm² für einen Stromkreis mit Steckdosen.</strong> 1,5 mm² ist für Stromkreise ohne Steckdose erlaubt, zum Beispiel für die Beleuchtung. <cite>5.2.1.2, Tabelle 5.1</cite></li>
<li><strong>Mindestens zwei Beleuchtungsstromkreise,</strong> sobald die Wohnung mehr als zwei Räume oder Bereiche hat. <cite>5.3.5.2</cite></li>
<li><strong>Ein eigener Stromkreis</strong> für Waschmaschine, Wäschetrockner, Geschirrspüler, Elektroherd, Kochfeld, Backofen und für jedes Gerät mit festem Standort ab 2600 W. <cite>5.2.1.2</cite></li>
</ul>
<p>Diese Regeln gelten für eine neue Anlage. Für alte Anlagen gibt es Abweichungen. <cite>Teil 8</cite></p>`],
    ],
    faq: [
      ['Muss das Schema bei einer kleinen Änderung neu gezeichnet werden?', 'Nicht, wenn sie wirklich klein ist. Ist die Änderung nicht wesentlich, genügt eine kurze Beschreibung mit Datum und Unterschrift sowie Name, Eigenschaft und Adresse des Verantwortlichen. Der Lageplan muss aber immer den aktuellen Stand zeigen. <cite>3.1.2.1</cite>'],
      ['Wann ist nach Arbeiten eine Prüfung nötig?', 'Bei jeder wesentlichen Änderung oder Erweiterung, also wenn sie sich zusätzlich auf die Sicherheit auswirkt. Die AREI/RGIE nennt als Beispiele einen zusätzlichen Stromkreis in einer Wohnung und den Austausch des Verteilers gegen ein anderes Modell. Dann sind ein neues Schema, ein neuer Plan und eine Prüfung vor der Ingebrauchnahme nötig. Diese Prüfung beschränkt sich auf den hinzugefügten oder geänderten Teil. Im Zweifel fragen Sie eine zugelassene Stelle. <cite>2.11.2, 3.1.2.1 und 6.4.7.3</cite>'],
      ['Wer unterschreibt das Schema?', 'Ist die Anlage bei der Prüfung konform, unterschreiben und datieren der für die Arbeit Verantwortliche und die zugelassene Stelle das Schema und den Lageplan. <cite>3.1.2.1</cite>'],
      ['Wie kennzeichnet man einen alten Teil?', 'Ein Teil, dessen Errichtung vor dem 1. Oktober 1981 begonnen hat, trägt auf dem Schema den Vermerk „älterer Teil“. <cite>3.1.2.1</cite>'],
    ],
    appel: ['Zeichnen Sie Ihr Schema kostenlos', 'In UniPos Plan erscheinen Buchstaben und Nummern von selbst, und die Prüfung nennt den Artikel der AREI/RGIE.'],
  },
  plan: {
    dossier: 'lageplan/',
    titre: 'Lageplan Elektroinstallation (AREI/RGIE): Beispiel',
    description: 'Beispiel für den Lageplan einer belgischen Elektroinstallation: was die AREI/RGIE verlangt, wie Steckdosen und Schalter benannt werden, und die Schritte.',
    h1: 'Lageplan der Elektroinstallation: Beispiel und Erklärung',
    chapeau: 'Der Lageplan zeigt, wo sich Steckdosen, Lampen, Schalter und Geräte im Haus befinden.',
    carte: 'Ein Beispiel, und wie Steckdosen und Schalter benannt werden.',
    video: [7, 'Das Video: vom Schema zum Lageplan'],
    blocs: [
      ['Ein Beispiel für einen Lageplan', `
<p>Hier sehen Sie das Erdgeschoss eines erfundenen Hauses. Jedes Symbol trägt denselben Namen wie auf dem <a href="[[schema]]">Einlinienschema</a>.</p>
[[image:exemple-plan|Beispiel für den Lageplan des Erdgeschosses eines Hauses]]`],
      ['Was der Plan zeigen muss', `
<p>Für eine Wohnung gibt der Lageplan die Lage der Elemente an, die auf dem Einlinienschema dargestellt sind: <cite>AREI/RGIE, Buch 1, 3.1.2.3</cite></p>
<ul>
<li>die Verteiler;</li>
<li>die Verbindungs- und Abzweigdosen;</li>
<li>die Steckdosen, Lichtpunkte und Schalter;</li>
<li>die ortsfesten Maschinen und Geräte;</li>
<li>die Quellen: Transformator, Solarmodule, Wechselrichter, Batterie…</li>
</ul>
<p>Auch die Adresse der Anlage und die Angaben zum Verantwortlichen stehen darauf: Name, Eigenschaft und Mehrwertsteuernummer (falls vorhanden). <cite>3.1.2.1</cite></p>`],
      ['Wie die Elemente benannt werden', `
<ul>
<li><strong>Eine Steckdose oder Lampe</strong> trägt den Buchstaben ihres Stromkreises und ihre Nummer aus dem Schema. Die zweite Steckdose des Stromkreises C heißt C2.</li>
<li><strong>Ein Schalter</strong> trägt den Buchstaben seines Stromkreises und die Nummer der Lampe, die er schaltet. Der Schalter der Lampe A5 heißt also ebenfalls A5.</li>
</ul>
<p><cite>AREI/RGIE, Buch 1, 3.1.2.1</cite></p>`],
      ['Einlinienschema und Lageplan: der Unterschied', `
<div class="tableau"><table>
<thead><tr><th></th><th>Einlinienschema</th><th>Lageplan</th></tr></thead>
<tbody>
<tr><th>Frage</th><td>Wie ist es angeschlossen?</td><td>Wo befindet es sich?</td></tr>
<tr><th>Man sieht</th><td>Schutzgeräte, Kabel, Stromkreise</td><td>Räume, Steckdosen, Lampen, Geräte</td></tr>
<tr><th>Form</th><td>Ein Schema pro Verteiler</td><td>Oft eine Zeichnung pro Stockwerk</td></tr>
<tr><th>Verbindung</th><td colspan="2">Dieselben Buchstaben und Nummern</td></tr>
</tbody></table></div>`],
      ['Die Schritte', `
<ol class="etapes">
<li><strong>Beginnen Sie mit einem Plan des Hauses:</strong> ein PDF, ein Foto oder Wände, die Sie selbst zeichnen.</li>
<li><strong>Setzen Sie den Verteiler,</strong> danach Steckdosen, Lampen und Schalter, Raum für Raum.</li>
<li><strong>Fügen Sie die ortsfesten Geräte hinzu</strong> und die Quellen, zum Beispiel Wechselrichter oder Batterie.</li>
<li><strong>Schreiben Sie die Namen</strong> aus dem Schema neben jedes Symbol.</li>
<li><strong>Vergleichen Sie mit dem Schema:</strong> Jedes Element des Schemas muss sich auf dem Plan wiederfinden.</li>
</ol>
<p>Die passenden Zeichen finden Sie auf der Seite <a href="[[symboles]]">elektrische Symbole der AREI/RGIE</a>.</p>`],
    ],
    faq: [
      ['Muss der Verlauf der Kabel eingezeichnet werden?', 'Die Liste der AREI/RGIE für die Lagepläne einer Wohnung nennt den Verlauf der Kabel nicht. <cite>3.1.2.3</cite>'],
      ['Muss der Plan nach Arbeiten angepasst werden?', 'Ja. Jede Änderung oder Erweiterung wird auf dem Lageplan dargestellt. Er muss jederzeit den bestehenden Zustand zeigen. <cite>3.1.2.1</cite>'],
      ['Kann man mit dem Plan beginnen?', 'Ja. In UniPos Plan können Sie zuerst Steckdosen und Lampen auf den Plan setzen und sie danach an einen Stromkreis anschließen. Das Schema folgt.'],
    ],
    appel: ['Zeichnen Sie Ihren Lageplan kostenlos', 'In UniPos Plan setzen Sie jede Steckdose des Schemas auf den Plan, der Name steht schon dabei.'],
  },
  symboles: {
    dossier: 'symbole-arei/',
    titre: 'Elektrische Symbole AREI/RGIE für das Einlinienschema',
    description: 'Die Symbole der Tabelle 2.23 der AREI/RGIE für Einlinienschema und Lageplan: Steckdosen, Schalter, Beleuchtung, Schutzgeräte, Haushaltsgeräte.',
    h1: 'Die elektrischen Symbole der AREI/RGIE',
    chapeau: 'Die Symbole der Tabelle 2.23 der AREI/RGIE, zu verwenden auf dem Einlinienschema und dem Lageplan einer Wohnung.',
    carte: 'Steckdosen, Schalter, Beleuchtung, Schutzgeräte, Geräte.',
    video: null,
    avant: `
<p>Diese Symbole gelten für das <a href="[[schema]]">Einlinienschema</a> und für den <a href="[[plan]]">Lageplan</a>. Die Namen folgen dem Text der Vorschrift. <cite>AREI/RGIE, Buch 1, Kapitel 2.13</cite></p>
<p>Sie brauchen ein Symbol, das nicht in der Tabelle steht? Sie dürfen ein anderes verwenden, wenn es eindeutig erkennbar ist und in der Legende erklärt wird. <cite>3.1.2.1</cite></p>`,
    parties: { E: 'Schalter und Steuerung', F: 'Steckdosen', G: 'Beleuchtung und Geräte', D: 'Schutzgeräte und Erdung', C: 'Kabel und Rohre', B: 'Verteiler und Dosen', H: 'Quellen', J: 'Hausautomation', A: 'Stromart' },
    blocs: [],
    faq: [
      ['Was ist der Unterschied zwischen Wechselschalter und Kreuzschalter?', 'Zwei Wechselschalter schalten eine Lampe von zwei Stellen aus. Für eine dritte Stelle oder mehr kommen Kreuzschalter zwischen die beiden Wechselschalter.'],
      ['Enthält die Tabelle 2.23 alle Symbole?', 'Nein. Laut AREI/RGIE ist diese Liste nicht erschöpfend. <cite>2.13</cite>'],
    ],
    appel: ['Alle diese Symbole sind in UniPos Plan', 'Symbol wählen und an die gewünschte Stelle klicken. Die Legende der Akte entsteht von selbst.'],
  },
  trikker: {
    dossier: 'trikker-datei-oeffnen/',
    titre: 'Eine Trikker-Datei (.trik) kostenlos öffnen',
    description: 'So öffnen Sie eine .trik-Datei kostenlos mit UniPos Plan, unter Windows, Android, Linux oder im Browser. Mit einer Liste dessen, was übernommen wird.',
    h1: 'Eine Trikker-Datei (.trik) kostenlos öffnen',
    chapeau: 'Sie haben eine .trik-Datei erhalten? UniPos Plan öffnet sie kostenlos, und Sie können daran weiterarbeiten.',
    carte: 'Ihre .trik- und .eds-Dateien kostenlos weiterverwenden.',
    video: null,
    blocs: [
      ['In vier Schritten', `
<ol class="etapes">
<li><strong>Öffnen Sie UniPos Plan.</strong> <a href="[[telecharger]]">Installieren Sie es</a> oder starten Sie es <a href="[[app]]">im Browser</a>.</li>
<li><strong>Klicken Sie auf der Registerkarte „Dokument“ auf „Öffnen“</strong> und wählen Sie Ihre .trik-Datei.</li>
<li><strong>Lesen Sie die Meldung.</strong> Das Programm nennt die Elemente, die es nicht übernehmen konnte.</li>
<li><strong>Speichern Sie.</strong> Ihre Akte wird zu einer .unipos-Datei in einem offenen Format.</li>
</ol>
<p>Ihre .trik-Datei wird nie verändert.</p>`],
      ['Was übernommen wird', `
<ul>
<li>die Angaben der Akte;</li>
<li>das <a href="[[schema]]">Einlinienschema</a>: Schutzgeräte, Kabel, Steckdosen, Lampen und Geräte;</li>
<li>der <a href="[[plan]]">Lageplan</a>: Stockwerke, Wände, Türen und gesetzte Symbole;</li>
<li>die freien Symbole.</li>
</ul>`],
      ['Gut zu wissen', `
<ul>
<li><strong>Trikker-Version:</strong> Das Öffnen wurde mit Dateien von Trikker 1.5 geprüft. Bei einer Datei von Trikker 2 weist das Programm darauf hin, dass das Format noch nicht geprüft wurde.</li>
<li>Manche Anmerkungen werden nicht übernommen. Das Programm meldet sie.</li>
<li>Ein Element, das das Programm nicht kennt, wird durch ein kleines Gerät mit „?“ ersetzt, das Sie von Hand korrigieren.</li>
<li>Ein Symbol auf dem Plan, das im Schema nicht vorkommt, wird nicht übernommen. Das Programm nennt die Anzahl.</li>
<li>UniPos Plan liest .trik-Dateien, erstellt aber keine.</li>
</ul>
<p>Vergleichen Sie das Ergebnis immer mit dem Original, bevor Sie es drucken.</p>`],
    ],
    faq: [
      ['Wird meine Datei ins Internet gesendet?', 'Nein. Auch im Browser wird die Datei auf Ihrem Gerät gelesen und bleibt dort.'],
      ['Und Dateien von Eendraadschema (.eds)?', 'Sie werden auf dieselbe Weise geöffnet, mit der Schaltfläche „Öffnen“.'],
      ['Gehört UniPos Plan zu Trikker?', 'Nein. Trikker ist ein Programm von Bluebits. UniPos Plan ist eine unabhängige freie Software ohne Verbindung zu diesem Unternehmen.'],
    ],
    appel: ['Probieren Sie es mit Ihrer Datei', 'Kostenlos, ohne Konto und ohne Werbung.'],
  },
};
export const mots = {
  guides: 'Ratgeber', guidesTitre: 'Praktische Ratgeber', guidesChapeau: 'Einlinienschema, Lageplan und Symbole, einfach erklärt mit den Artikeln der AREI/RGIE.',
  accueil: 'Startseite', questions: 'Häufige Fragen', aussi: 'Lesen Sie auch', agrandir: 'Bild vergrößern',
  source: 'Regeln nachgelesen in der AREI/RGIE, Buch 1, Fassung 07, in Kraft seit dem 1. November 2026. Diese Seite hilft beim Verstehen: Der offizielle Text und die zugelassene Stelle haben immer das letzte Wort.',
};
