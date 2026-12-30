// ===================== 9-ETAPPEN-LERNPFAD (VOLLSTÄNDIG) =====================
const STAGES = [
  {
    id: 1, type: 'core', title: 'Stockwerkbau & Baumteile', img: 'assets/etappe-01.webp',
    text: 'Ein Wald ist von oben nach unten in 5 Schichten gegliedert: <b>Baumschicht</b> (über 5 m), <b>Strauchschicht</b> (bis 5 m), <b>Krautschicht</b> (bis 1 m), <b>Moosschicht</b> und <b>Boden-/Wurzelschicht</b>.',
    mnemonic: 'Von oben nach unten: <b>B</b>äume <b>s</b>tehen <b>k</b>urz <b>m</b>it <b>W</b>urzeln.',
    checks: ['q13', 'q17', 'q9', 'q23', 'q24'],
    pins: [
      { id: 1, label: 'Baumschicht', top: 24, left: 52, info: '<b>Höhe:</b> über 5 m (bis ca. 40 m).<br><b>Beispiele:</b> Rotbuche, Stieleiche, Fichte, Kiefer, Birke.' },
      { id: 2, label: 'Strauchschicht', top: 50, left: 52, info: '<b>Höhe:</b> bis ca. 5 m.<br><b>Beispiele:</b> Holunder, Haselnuss, Eberesche, Brombeere.' },
      { id: 3, label: 'Krautschicht', top: 64, left: 52, info: '<b>Höhe:</b> bis ca. 1 m.<br><b>Beispiele:</b> Waldsauerklee, Maiglöckchen, Wald-Erdbeere, Farne.' },
      { id: 4, label: 'Moosschicht', top: 75, left: 52, info: '<b>Höhe:</b> dicht am Boden.<br><b>Beispiele:</b> Goldenes Frauenhaarmoos, Pilze, Totholz-Bewohner.' },
      { id: 5, label: 'Boden- / Wurzelschicht', top: 89, left: 52, info: '<b>Bereich:</b> im Erdboden.<br><b>Beispiele:</b> Baumwurzeln, Regenwürmer, Asseln, Bodenpilze.' }
    ],
    chunks: [
      {
        title: 'Aufbau eines Nadelbaums',
        items: [
          'Teile: <b>Krone, Nadeln, Zapfen, Ast, Stamm, Wurzeln</b>.',
          'Zapfen enthalten die Samen; Nadeln sind meist ganzjährig am Baum.'
        ]
      },
      {
        title: 'Aufbau eines Laubbaums',
        items: [
          'Teile: <b>Krone, Frucht, Blatt, Ast, Stamm, Wurzeln</b>.',
          'Stamm trägt die Krone und leitet Wasser sowie Nährstoffe.'
        ]
      },
      {
        title: 'Wurzelsysteme: tief vs. flach verwurzelt',
        items: [
          '<b>Tiefwurzler</b> (z. B. Eiche, Kiefer) erreichen tiefere Wasser- und Nährstoffschichten.',
          '<b>Flachwurzler</b> (z. B. Fichte) breiten sich nah unter der Oberfläche aus und sind bei Sturm anfälliger.'
        ]
      }
    ]
  },
  {
    id: 2, type: 'core', title: 'Fichte, Tanne & Bestimmung', img: 'assets/etappe-02.webp',
    text: 'Nadel- und Laubbäume lassen sich über Nadeln, Blätter und Verzweigungen bestimmen. <b>Fichte</b>: spitz, rund/vierkantig, stechend. <b>Tanne</b>: flach, stumpf, weich.',
    mnemonic: 'Die <b>F</b>ichte <b>s</b>ticht! Die <b>T</b>anne ist <b>t</b>oll weich.',
    checks: ['q1', 'q16', 'q25', 'q26'],
    chunks: [
      {
        title: 'Umgang mit dem Bestimmungsschlüssel',
        items: [
          'Schritt 1: Blätter/Nadeln prüfen – <b>einzeln stehend</b> oder <b>zusammengesetzt / gebüschelt</b>?',
          'Schritt 2: Form, Rand, Spitze und Stellung (gegenständig/wechselständig) vergleichen.',
          'Schritt 3: Verzweigung und Früchte/Zapfen zur Absicherung bis zu Art oder Gattung verfolgen.'
        ]
      },
      {
        title: 'Weitere wichtige Waldbaum-Gruppen',
        items: [
          '<b>Nadelbäume:</b> Fichte (hängende Zapfen), Tanne (aufrechte Zapfen), Kiefer (Nadeln paarweise), Lärche (Nadelbaum, wirft im Herbst ab).',
          '<b>Laubbäume:</b> Rotbuche, Stieleiche, Birke, Ahorn.'
        ]
      }
    ]
  },
  {
    id: 3, type: 'core', title: 'Pilze: Eigenes Reich', img: 'assets/etappe-03.webp',
    text: 'Pilze besitzen <b>kein Chlorophyll</b> (keine Fotosynthese) und sind näher mit <b>Tieren</b> verwandt als mit Pflanzen. Der eigentliche Pilz ist das <b>Myzel</b> im Boden; Hut & Stiel sind nur der Fruchtkörper.',
    mnemonic: 'Das Myzel ist der „Baum“ im Boden, der Hut nur der „Apfel“.',
    checks: ['q2', 'q3', 'q4', 'q18', 'q27', 'q28'],
    chunks: [
      {
        title: 'Lamellenpilze vs. Röhrenpilze (mit Beispielen)',
        items: [
          '<b>Lamellenpilze</b> (dünne Blättchen unter dem Hut): z. B. <b>Champignon</b>, <b>Fliegenpilz</b>.',
          '<b>Röhrenpilze</b> (Poren/Schwamm unter dem Hut): z. B. <b>Steinpilz</b>, <b>Maronenröhrling</b>.'
        ],
        warn: 'Wichtig: Die Hutunterseite (Lamellen oder Röhren) sagt NICHTS über die Giftigkeit eines Pilzes aus!'
      },
      {
        title: 'Lebensweise im Boden',
        items: [
          'Das <b>Myzel</b> versorgt sich über organische Stoffe im Boden oder lebt in Symbiose (Mykorrhiza) mit Baumwurzeln.'
        ]
      }
    ]
  },
  {
    id: 4, type: 'core', title: 'Moose & Farne', img: 'assets/etappe-04.webp',
    text: 'Beide sind blütenlose <b>Sporenpflanzen</b>. <b>Moose</b> haben keine echten Wurzeln, sondern <b>Rhizoide</b>. <b>Farne</b> besitzen echte Wurzeln und große Wedel mit Sporenhäufchen.',
    mnemonic: '<b>M</b>oos = <b>M</b>inimal (Rhizoide). <b>F</b>arn = <b>F</b>ast normal (Wurzeln & Wedel).',
    checks: ['q5', 'q8', 'q12', 'q19', 'q29', 'q30'],
    chunks: [
      {
        title: 'Ökologische Bedeutung von Moospolstern',
        items: [
          'Wirken wie ein Schwamm als <b>Wasserspeicher</b>.',
          'Sorgen für <b>Erosionsschutz</b> am Waldboden und erhöhen die <b>Luftfeuchtigkeit</b>.'
        ]
      },
      {
        title: 'Vermehrung bei Moosen & Farnen',
        items: [
          '<b>Moose:</b> <b>geschlechtliche</b> und <b>ungeschlechtliche Vermehrung</b> (u. a. über Sporenkapseln und Sprossstücke).',
          '<b>Farne:</b> typischer <b>eingerollter Jungwedel</b>; Sporenhäufchen (Sori) sitzen auf der Unterseite der Wedel.'
        ]
      }
    ]
  },
  {
    id: 5, type: 'core', title: 'Nahrungskreislauf im Wald', img: 'assets/etappe-05.webp',
    text: 'Im Wald kreisen Stoffe: <b>Produzenten</b> (Pflanzen) bauen auf, <b>Konsumenten</b> (Tiere) fressen, <b>Destruenten</b> (Zersetzer) bauen ab.',
    mnemonic: 'Der Pfeil „→“ in einer Nahrungskette bedeutet immer <b>„wird gefressen von“</b>.',
    checks: ['q6', 'q7', 'q14', 'q15', 'q31', 'q32'],
    chunks: [
      {
        title: 'Konsumenten-Typen (Pflanzen-, Fleisch-, Allesfresser)',
        items: [
          '<b>Pflanzenfresser:</b> z. B. Reh, Eichhörnchen, Mäuse.',
          '<b>Fleischfresser:</b> z. B. Uhu, Baummarder, Greifvögel.',
          '<b>Allesfresser:</b> z. B. Wildschwein, Fuchs, Eichelhäher.'
        ]
      },
      {
        title: 'Stoffkreislauf: Fallaub → Humus → Mineralstoffe',
        items: [
          'Abgestorbenes Laub und Totholz fallen auf den Boden.',
          'Regenwürmer, Asseln, Pilze und Bakterien zersetzen es zu <b>Humus</b> und <b>Mineralstoffen</b>.',
          'Baumwurzeln nehmen Mineralstoffe wieder auf → der Kreislauf schließt sich.'
        ]
      }
    ]
  },
  {
    id: 6, type: 'core', title: 'Bedeutung & Waldregeln', img: 'assets/etappe-06.webp',
    text: 'Der Wald schützt Klima, Boden und Wasser – und braucht Rücksicht durch klare Verhaltensregeln.',
    mnemonic: '4 Wald-Regeln: <b>M</b>üll, <b>F</b>euer, <b>L</b>eise, <b>T</b>iere.',
    checks: ['q11', 'q33', 'q34'],
    chunks: [
      {
        title: 'Die 3 Funktionen des Waldes',
        items: [
          '<b>Nutzfunktion:</b> Holz (Bau, Möbel, Energie) und Arzneimittel/Rohstoffe.',
          '<b>Schutzfunktion:</b> Sauerstoff, Wasserspeicher, Hochwasser- und Erosionsschutz, Lärm-/Klimaschutz.',
          '<b>Erholungsfunktion:</b> Wandern, Naturerlebnis, Ruhe.'
        ]
      },
      {
        title: 'Verhalten im Wald',
        items: [
          'Keinen <b>Müll</b> liegen lassen, kein <b>Feuer</b> entfachen.',
          '<b>Leise</b> sein, auf den Wegen bleiben und Tiere sowie Pflanzen achten.'
        ]
      }
    ]
  },
  {
    id: 7, type: 'extra', title: 'Extra: Jahreszeiten & Frühblüher', img: 'assets/etappe-07.webp',
    text: 'Frühblüher nutzen das Licht im Frühjahr vor dem Laubaustrieb der Bäume. Unterirdische Speicherorgane sichern den schnellen Start.',
    mnemonic: 'Frühblüher „frühstücken“ das erste Sonnenlicht im März.',
    checks: ['q20', 'q35', 'q36'],
    chunks: [
      {
        title: 'Speicherorgane & Beispiele',
        items: [
          '<b>Erdspross / Wurzelstock:</b> z. B. Buschwindröschen.',
          '<b>Wurzelknolle / Sprossknolle:</b> z. B. Scharbockskraut.',
          '<b>Zwiebel:</b> z. B. Bärlauch.'
        ]
      },
      {
        title: 'Rotbuche im Jahreslauf',
        items: [
          '<b>Sonnenblatt:</b> dicker, stärker palisadenartig (oben in der Krone, viel Licht).',
          '<b>Schattenblatt:</b> dünner, größere Fläche (unten/innen, wenig Licht).',
          'Im Herbst reifen <b>Bucheckern</b>; im Winter herrscht Vegetationsruhe.'
        ]
      }
    ]
  },
  {
    id: 8, type: 'extra', title: 'Extra: Tiere & Wechselwirkungen', img: 'assets/etappe-08.webp',
    text: 'Tiere sind an ihre Stockwerke angepasst und stehen in engen Wechselwirkungen – besonders über Räuber-Beute-Beziehungen.',
    mnemonic: 'Je mehr Beute, desto mehr Räuber → dann wieder weniger Beute.',
    checks: ['q22', 'q37', 'q38'],
    chunks: [
      {
        title: 'Begriffe & Tier-Stockwerke',
        items: [
          '<b>Lebensraum (Habitat):</b> Ort, an dem ein Lebewesen lebt.',
          '<b>Lebensgemeinschaft + Lebensraum = Ökosystem.</b>',
          '<b>Tier-Stockwerke:</b> Boden/Wurzel (Würmer, Mäuse), Kraut/Strauch (Reh, Singvögel), Krone/Luft (Eichhörnchen, Uhu).'
        ]
      },
      {
        title: 'Angepasstheit von Wald-Tieren',
        items: [
          '<b>Uhu:</b> lautloses Gefieder, scharfe Krallen, Nachtsicht.',
          '<b>Buntspecht:</b> Meißelschnabel, Kletterfüße, Stützschwanz.',
          '<b>Rotfuchs:</b> feines Gehör, buschiger Schweif, anpassungsfähige Ernährung.'
        ]
      }
    ]
  },
  {
    id: 9, type: 'extra', title: 'Extra: Waldtypen, Forst & Klima', img: 'assets/etappe-09.webp',
    text: 'Waldbau entscheidet über Klimaleistung und Stabilität. Mischwälder mit Totholz sind widerstandsfähiger als Monokulturen.',
    mnemonic: '„Mono“ = eins (anfällig). Mischwald = vielfältig & stabil.',
    checks: ['q21', 'q39', 'q40'],
    chunks: [
      {
        title: 'Waldtypen & Sachsen',
        items: [
          '<b>Auwald:</b> feuchter Wald an Flussauen (z. B. Leipziger Auwald).',
          'In <b>Sachsen</b> prägen Mittelgebirgs-Mischwälder und frühere Fichtenforste das Bild.'
        ]
      },
      {
        title: '100-jährige Buche, Totholz & Holz als Energie',
        items: [
          'Eine <b>100-jährige Buche</b> verdunstet täglich ca. 400 L Wasser, bindet <b>CO₂</b> und liefert <b>Sauerstoff</b> für etwa 10 Menschen.',
          '<b>Totholz</b> ist Lebensraum für Käfer, Pilze und Spechte.',
          '<b>Holz</b> ist ein nachwachsender, erneuerbarer Energieträger (bei nachhaltiger Forstwirtschaft).'
        ]
      }
    ]
  }
];

const QUESTIONS = [
  { id: 'q1', kind: 'mc', isCore: true, q: 'Welche Eigenschaft trifft auf die Nadeln der Fichte zu?', options: ['spitz, rund (vierkantig) und stechend', 'flach, stumpf und weich', 'breit und herzförmig', 'völlig stumpf ohne Spitze'], correct: 0, exp: 'Die Fichte sticht! Ihre Nadeln sind spitz und rund/vierkantig.' },
  { id: 'q2', kind: 'mc', isCore: true, q: 'Warum sind Pilze KEINE Pflanzen?', options: ['Sie besitzen kein Chlorophyll (keine Fotosynthese).', 'Sie wachsen nur im Wasser.', 'Sie bestehen aus Holz.', 'Sie haben keine Zellen.'], correct: 0, exp: 'Ohne Chlorophyll können Pilze keine Fotosynthese betreiben.' },
  { id: 'q3', kind: 'mc', isCore: true, q: 'Was ist der eigentliche Pilzkörper im Boden?', options: ['Das Myzel (Pilzgeflecht)', 'Der Hut', 'Die Lamelle', 'Der Ring am Stiel'], correct: 0, exp: 'Hut und Stiel sind nur der Fruchtkörper. Das Myzel im Boden ist der echte Pilz.' },
  { id: 'q4', kind: 'mc', isCore: true, q: 'Wodurch unterscheiden sich Lamellenpilze und Röhrenpilze?', options: ['Durch die Struktur auf der Unterseite des Hutes', 'Lamellenpilze sind immer giftig', 'Nur Röhrenpilze haben ein Myzel', 'Lamellenpilze wachsen nur auf Bäumen'], correct: 0, exp: 'Lamellen = Blättchen, Röhren = Poren wie ein Schwamm.' },
  { id: 'q5', kind: 'mc', isCore: true, q: 'Womit verankern sich Moose im Boden?', options: ['Mit Rhizoiden (keine echten Wurzeln)', 'Mit tiefen Pfahlwurzeln', 'Mit Stacheln', 'Mit Farnwedeln'], correct: 0, exp: 'Moose haben keine echten Wurzeln, sondern nur feine Rhizoide.' },
  { id: 'q6', kind: 'mc', isCore: true, q: 'Welche Aufgabe haben Zersetzer (Destruenten) im Wald?', options: ['Sie bauen totes Material zu Humus und Mineralstoffen ab.', 'Sie betreiben Fotosynthese.', 'Sie jagen Mäuse.', 'Sie speichern nur Regenwasser.'], correct: 0, exp: 'Destruenten schließen den Nahrungskreislauf.' },
  { id: 'q7', kind: 'mc', isCore: true, q: 'Was bedeutet der Pfeil „→“ in einer Nahrungskette?', options: ['wird gefressen von', 'frisst', 'wohnt neben', 'bestäubt'], correct: 0, exp: 'Eiche → Eichelhäher heißt: Eiche wird gefressen von Eichelhäher.' },
  { id: 'q8', kind: 'mc', isCore: true, q: 'Warum wachsen Moose meist dicht zusammen in Moospolstern?', options: ['Um Wasser wie ein Schwamm zu speichern.', 'Damit sie höher wachsen als Bäume.', 'Weil sie sonst zu viel Sonne bekommen.', 'Um Tiere abzuschrecken.'], correct: 0, exp: 'Einzeln würden Moospflänzchen schnell vertrocknen.' },
  { id: 'q9', kind: 'mc', isCore: true, q: 'Welche Schicht liegt direkt unter der Baumschicht?', options: ['Strauchschicht', 'Krautschicht', 'Moosschicht', 'Wurzelschicht'], correct: 0, exp: 'Von oben nach unten: Baum → Strauch → Kraut → Moos → Wurzel.' },
  { id: 'q11', kind: 'mc', isCore: true, q: 'Warum bleiben wir im Wald leise und auf dem Weg?', options: ['Wir stören Tiere nicht und schützen Pflanzen.', 'Der Weg ist nur für Fahrräder.', 'Tiere mögen Lärm.', 'Im Wald gibt es keine Regeln.'], correct: 0, exp: 'Ruhiges Verhalten schützt den Lebensraum Wald.' },
  { id: 'q12', kind: 'mc', isCore: true, q: 'Wo sitzen die Sporenhäufchen beim Wurmfarn?', options: ['Auf der Unterseite der Farnwedel', 'In den Wurzeln', 'In einer Blüte', 'Auf der Baumrinde'], correct: 0, exp: 'Im Herbst erscheinen braune Sporenhäufchen unter den Wedeln.' },
  { id: 'q13', kind: 'sort', isCore: true, q: 'Ordne die Stockwerke von OBEN nach UNTEN!', items: ['Baumschicht', 'Strauchschicht', 'Krautschicht', 'Moosschicht', 'Wurzelschicht'], exp: 'Baum → Strauch → Kraut → Moos → Wurzel.' },
  { id: 'q14', kind: 'sort', isCore: true, q: 'Ordne die Nahrungskette richtig!', items: ['Eiche', 'Eichelhäher', 'Uhu'], exp: 'Pflanze (Produzent) → Eichelhäher → Uhu.' },
  { id: 'q15', kind: 'sort', isCore: true, q: 'Ordne den Nahrungskreislauf richtig!', items: ['Produzenten (Erzeuger)', 'Konsumenten (Verbraucher)', 'Destruenten (Zersetzer)'], exp: 'Pflanzen → Tiere → Zersetzer.' },
  { id: 'q16', kind: 'match', isCore: true, q: 'Verbinde jedes Beispiel mit dem passenden Begriff!', pairs: [['Fichte', 'spitze, stechende Nadeln'], ['Tanne', 'flache, weiche Nadeln'], ['Steinpilz', 'Röhrenpilz'], ['Champignon', 'Lamellenpilz']], exp: 'Fichte sticht, Tanne weich; Steinpilz Röhren, Champignon Lamellen.' },
  { id: 'q17', kind: 'match', isCore: true, q: 'Ordne die Pflanzen ihrem Stockwerk zu!', pairs: [['Rotbuche / Stieleiche', 'Baumschicht'], ['Holunder / Haselnuss', 'Strauchschicht'], ['Waldsauerklee / Farn', 'Krautschicht'], ['Goldenes Frauenhaarmoos', 'Moosschicht']], exp: 'Jedes Stockwerk hat typische Pflanzen.' },
  { id: 'q18', kind: 'cloze', isCore: true, q: 'Vervollständige den Merksatz über Pilze:', template: 'Der eigentliche Pilz heißt ___ . Was wir sehen, ist der ___ .', blanks: ['Myzel', 'Fruchtkörper'], choices: ['Myzel', 'Fruchtkörper', 'Chlorophyll', 'Rhizoid'], exp: 'Myzel im Boden, Fruchtkörper über der Erde.' },
  { id: 'q19', kind: 'cloze', isCore: true, q: 'Vervollständige den Satz über Moose:', template: 'Moose haben keine echten Wurzeln, sondern ___ . Sie wirken als ___ .', blanks: ['Rhizoide', 'Wasserspeicher'], choices: ['Rhizoide', 'Wasserspeicher', 'Blüten', 'Röhren'], exp: 'Rhizoide verankern, Moospolster speichern Wasser.' },
  { id: 'q23', kind: 'mc', isCore: true, q: 'Welche Teile gehören zu einem Laubbaum?', options: ['Krone, Frucht, Blatt, Ast, Stamm, Wurzeln', 'Zapfen, Nadeln, Fruchtkörper, Myzel', 'Nur Stamm und Rhizoiden', 'Krone, Blütenblätter, Stempel'], correct: 0, exp: 'Laubbäume haben Blätter und Früchte statt Zapfen.' },
  { id: 'q24', kind: 'mc', isCore: true, q: 'Was gilt für Flachwurzler im Vergleich zu Tiefwurzlern?', options: ['Sie wurzeln flacher und sind bei Sturm oft anfälliger.', 'Sie haben keine Wurzeln.', 'Sie wachsen nur in der Wüste.', 'Sie bilden keine Blätter.'], correct: 0, exp: 'Flachwurzler (wie die Fichte) breiten sich nah unter der Oberfläche aus.' },
  { id: 'q25', kind: 'mc', isCore: true, q: 'Was ist der erste Schritt beim Bestimmen mit einem Bestimmungsschlüssel?', options: ['Merkmale wie Nadeln/Blätter (einzeln vs. zusammengesetzt) prüfen', 'Direkt die Giftigkeit probieren', 'Die Baumhöhe schätzen', 'Den Stamm absägen'], correct: 0, exp: 'Bestimmungsschlüssel arbeiten schrittweise über klare Merkmale.' },
  { id: 'q26', kind: 'mc', isCore: true, q: 'Welcher Baum ist ein Nadelbaum, wirft im Herbst aber seine Nadeln ab?', options: ['Lärche', 'Fichte', 'Tanne', 'Rotbuche'], correct: 0, exp: 'Die Lärche ist ein Nadelbaum mit Sommergrün.' },
  { id: 'q27', kind: 'mc', isCore: true, q: 'Sagt die Hutunterseite (Lamellen vs. Röhren) etwas über die Giftigkeit aus?', options: ['Nein, darüber sagt sie nichts aus.', 'Ja, Röhrenpilze sind immer giftig.', 'Ja, Lamellenpilze sind immer essbar.', 'Nur im Sommer.'], correct: 0, exp: 'Es gibt giftige und essbare Arten bei beiden Gruppen (z. B. Fliegenpilz = Lamellen).' },
  { id: 'q28', kind: 'mc', isCore: true, q: 'Welches Beispiel gehört zu den Lamellenpilzen?', options: ['Champignon', 'Steinpilz', 'Maronenröhrling', 'Wurmfarn'], correct: 0, exp: 'Champignon und Fliegenpilz sind Lamellenpilze; Steinpilz und Marone sind Röhrenpilze.' },
  { id: 'q29', kind: 'mc', isCore: true, q: 'Welche zusätzliche Aufgabe haben Moospolster im Wald?', options: ['Erosionsschutz und Erhöhung der Luftfeuchtigkeit', 'Fotosynthese in den Baumkronen', 'Bestäubung durch Bienen', 'Holzbildung im Stamm'], correct: 0, exp: 'Moospolster schützen den Boden vor Abschwemmung und speichern Feuchtigkeit.' },
  { id: 'q30', kind: 'mc', isCore: true, q: 'Wie vermehren sich Moose?', options: ['Geschlechtlich und ungeschlechtlich', 'Nur durch Samen in Früchten', 'Gar nicht', 'Nur über Blüten'], correct: 0, exp: 'Moose nutzen geschlechtliche und ungeschlechtliche Vermehrung.' },
  { id: 'q31', kind: 'mc', isCore: true, q: 'Welches Tier ist ein typischer Allesfresser im Wald?', options: ['Wildschwein', 'Reh', 'Uhu', 'Goldenes Frauenhaarmoos'], correct: 0, exp: 'Wildschweine (und z. B. Füchse) fressen pflanzliche und tierische Kost.' },
  { id: 'q32', kind: 'mc', isCore: true, q: 'Wie lautet der Kreislauf der Zersetzung im Boden?', options: ['Fallaub → Humus → Mineralstoffe → Wurzeln', 'Mineralstoffe → Fallaub → Sonne', 'Wurzeln → Zapfen → Rauch', 'Humus → Stein → Wasser'], correct: 0, exp: 'Destruenten bauen Fallaub zu Humus und Mineralstoffen ab.' },
  { id: 'q33', kind: 'mc', isCore: true, q: 'Zu welcher Waldfunktion gehört die Holz- und Arzneimittelgewinnung?', options: ['Nutzfunktion', 'Erholungsfunktion', 'Nur Lärmschutz', 'Keine Funktion'], correct: 0, exp: 'Man unterscheidet Nutz-, Schutz- und Erholungsfunktion.' },
  { id: 'q34', kind: 'mc', isCore: true, q: 'Welche 4 Regeln helfen beim Schutz des Waldes?', options: ['Kein Müll, kein Feuer, leise sein, Tiere/Pflanzen achten', 'Lagerfeuer, Müll vergraben, laut rufen, Äste brechen', 'Nur nachts wandern', 'Pilze zertreten'], correct: 0, exp: 'Müll, Feuer, Leise, Tiere sind die Grundregeln.' },
  { id: 'q20', kind: 'mc', isCore: false, q: '[EXTRA] Warum blühen Frühblüher schon im März?', options: ['Die Laubbäume sind noch kahl, viel Licht erreicht den Boden.', 'Weil sie keinen Regen mögen.', 'Weil es im März am heißesten ist.', 'Weil sie kein Chlorophyll haben.'], correct: 0, exp: 'Sie nutzen das Licht vor dem Laubaustrieb der Rotbuche.' },
  { id: 'q35', kind: 'mc', isCore: false, q: '[EXTRA] Welches Speicherorgan besitzt der Bärlauch?', options: ['Zwiebel', 'Zapfen', 'Kaktusstachel', 'Luftwurzel'], correct: 0, exp: 'Bärlauch überwintert mit einer Zwiebel.' },
  { id: 'q36', kind: 'mc', isCore: false, q: '[EXTRA] Was unterscheidet Sonnenblätter von Schattenblättern bei der Rotbuche?', options: ['Sonnenblätter sind dicker, Schattenblätter dünner und flächiger.', 'Schattenblätter sind immer braun.', 'Sonnenblätter haben keine Zellen.', 'Es gibt keinen Unterschied.'], correct: 0, exp: 'Licht steuert den Blattbau der Rotbuche.' },
  { id: 'q22', kind: 'mc', isCore: false, q: '[EXTRA] Was passiert, wenn es viele Eichhörnchen gibt?', options: ['Es gibt bald mehr Baummarder (mehr Nahrung).', 'Die Baummarder verschwinden sofort.', 'Die Bäume wachsen doppelt so hoch.', 'Es gibt keine Jahreszeiten mehr.'], correct: 0, exp: 'Je mehr Beute, desto mehr Räuber.' },
  { id: 'q37', kind: 'mc', isCore: false, q: '[EXTRA] Was bildet zusammen mit dem Lebensraum ein Ökosystem?', options: ['Die Lebensgemeinschaft', 'Nur die Baumkronen', 'Nur der Waldboden', 'Die Waldwege'], correct: 0, exp: 'Lebensraum + Lebensgemeinschaft = Ökosystem.' },
  { id: 'q38', kind: 'mc', isCore: false, q: '[EXTRA] Welche Anpassung hilft dem Buntspecht am Stamm?', options: ['Meißelschnabel, Kletterfüße und Stützschwanz', 'Schwimmhäute und Kiemen', 'Flossen und Panzer', 'Rüssel'], correct: 0, exp: 'So kann er Rinde bearbeiten und senkrecht Halt finden.' },
  { id: 'q21', kind: 'mc', isCore: false, q: '[EXTRA] Warum sind Fichtenmonokulturen anfälliger für Borkenkäfer?', options: ['Geringe Artenvielfalt und kaum Fressfeinde (Spechte).', 'Zu viele Blüten.', 'Zu viele Laubblätter.', 'Zu nasser Boden.'], correct: 0, exp: 'Mischwälder sind deutlich stabiler als Monokulturen.' },
  { id: 'q39', kind: 'mc', isCore: false, q: '[EXTRA] Was ist ein typischer Waldtyp in Flussauen (z. B. in Sachsen)?', options: ['Auwald', 'Regenwald', 'Mangrovenwald', 'Steppe'], correct: 0, exp: 'Auwälder liegen im Einflussbereich von Flüssen.' },
  { id: 'q40', kind: 'mc', isCore: false, q: '[EXTRA] Welche Rolle spielt Totholz im Wald?', options: ['Lebensraum für Käfer, Pilze und Spechte', 'Es ist wertlos und muss komplett entfernt werden', 'Es verhindert jedes Pflanzenwachstum', 'Es löst sich sofort in Luft auf'], correct: 0, exp: 'Totholz fördert Artenvielfalt und Nährstoffkreislauf.' }
];


const EICHI_TIPS = {
  1: 'Tipp von Eichi: Schau dir erst alle 5 Pins im Waldbild an – von der Baumkrone bis zu den Wurzeln!',
  2: 'Merkhilfe: Fichte = spitz & stechend, Tanne = flach & weich. Und die Lärche wirft im Herbst ihre Nadeln ab!',
  3: 'Achtung: Ob Lamellen oder Röhren unter dem Hut sitzen, verrät NICHTS über die Giftigkeit eines Pilzes!',
  4: 'Moospolster wirken wie riesige Schwämme – sie speichern Regenwasser und schützen den Waldboden.',
  5: 'Der Pfeil → bedeutet in einer Nahrungskette immer „wird gefressen von“.',
  6: 'Denk an die 4 Wald-Regeln: kein Müll, kein Feuer, leise sein und Tiere & Pflanzen achten.',
  7: 'Frühblüher starten so früh, weil die Laubbäume im März noch kein dichtes Blätterdach haben.',
  8: 'Lebensraum + Lebensgemeinschaft ergeben zusammen ein Ökosystem!',
  9: 'Mischwälder mit Totholz sind viel widerstandsfähiger gegen Stürme und Schädlinge als Monokulturen.'
};

// ===================== STATE =====================
const DEFAULT_STATE = {
  userName: 'Niklas',
  coins: 20,
  points: 0,
  streak: 1,
  lastVisit: new Date().toISOString().slice(0,10),
  completedStages: [],
  highScore: 0,
  upgrades: []
};
let state = Object.assign({}, DEFAULT_STATE, JSON.parse(localStorage.getItem('forst_pfad_state') || '{}'));

(function checkStreak() {
  const today = new Date().toISOString().slice(0,10);
  if (state.lastVisit !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0,10);
    state.streak = (state.lastVisit === yesterday) ? state.streak + 1 : 1;
    state.lastVisit = today;
    saveState();
  }
})();

function saveState() {
  localStorage.setItem('forst_pfad_state', JSON.stringify(state));
  document.getElementById('stat-streak').textContent = state.streak;
  document.getElementById('stat-coins').textContent = state.coins;
  document.getElementById('stat-points').textContent = state.points;
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function speakDE(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/<[^>]+>/g, ''));
  u.lang = 'de-DE';
  window.speechSynthesis.speak(u);
}

function calcSaxonGrade(pct) {
  if (pct >= 92) return { g: 1, label: 'Sehr gut' };
  if (pct >= 80) return { g: 2, label: 'Gut' };
  if (pct >= 65) return { g: 3, label: 'Befriedigend' };
  if (pct >= 50) return { g: 4, label: 'Ausreichend' };
  if (pct >= 25) return { g: 5, label: 'Mangelhaft' };
  return { g: 6, label: 'Ungenügend' };
}

// ===================== NAVIGATION =====================
let session = null;
let retryCounts = {};
let discoveredPins = {};

function navigate(tab) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (tab === 'home') renderHome();
  else if (tab === 'path') renderPath();
  else if (tab === 'train') startTraining();
  else if (tab === 'exam') startExam();
  else if (tab === 'game') renderGame();
}

// ===================== HOME =====================
let tourStep = -1;
const TOUR_STEPS = [
  { img: 'assets/eichi-tipp.webp', title: '1. Lernpfad', text: 'Entdecke die 9 Etappen mit interaktiven Pins, Klappkarten und meinen Ranger-Tipps!' },
  { img: 'assets/eichi-erklaer.webp', title: '2. Training & LK-Test', text: 'Übe gezielt Kern- und Extrastoff, sammle Münzen und hol dir am Ende deine Note als Urkunde.' },
  { img: 'assets/eichi-warnung.webp', title: '3. Wald-Sprint', text: 'Im neuen Turbo-Quiz-Rennen entscheidest DU mit deinem Wissen, wer gewinnt – und kannst Tuning-Items freischalten!' }
];

function toggleTour(step) {
  tourStep = step;
  renderHome();
}

function getNextStage() {
  return STAGES.find(s => !state.completedStages.includes(s.id)) || STAGES[0];
}

function renderHome() {
  const coreDone = STAGES.filter(s => s.type === 'core' && state.completedStages.includes(s.id)).length;
  const totalPct = Math.round((state.completedStages.length / STAGES.length) * 100);
  const nextStage = getNextStage();
  const hasProgress = state.completedStages.length > 0;
  const primaryLabel = hasProgress
    ? `▶ Weiter: Etappe ${nextStage.id} (${coreDone}/6 Kern)`
    : `🗺️ Lernpfad starten (0/6 Kern-Etappen)`;
  const primaryAction = hasProgress ? `openStage(${nextStage.id})` : `navigate('path')`;
  const boostCount = Math.floor(state.coins / 5);

  const tourHtml = tourStep >= 0 && TOUR_STEPS[tourStep] ? `
    <div class="tour-box">
      <div class="eichi-row" style="margin-bottom:8px;">
        <img src="${TOUR_STEPS[tourStep].img}" alt="Eichi" class="eichi-avatar" style="width:54px;height:54px;">
        <div>
          <div style="font-weight:800;color:var(--primary);">${TOUR_STEPS[tourStep].title}</div>
          <div style="font-size:0.88rem;color:var(--text);">${TOUR_STEPS[tourStep].text}</div>
        </div>
      </div>
      <div style="display:flex;gap:8px;justify-content:flex-end;">
        ${tourStep < TOUR_STEPS.length - 1
          ? `<button class="btn btn-primary btn-sm" onclick="toggleTour(${tourStep + 1})">Weiter →</button>`
          : `<button class="btn btn-accent btn-sm" onclick="toggleTour(-1)">Alles klar! ✓</button>`}
        <button class="btn btn-outline btn-sm" onclick="toggleTour(-1)">Schließen</button>
      </div>
    </div>
  ` : '';

  document.getElementById('app').innerHTML = `
    <div class="card hero-card">
      <div class="hero-img-wrap">
        <img src="assets/welcome-hero-night.webp" alt="Willkommen auf dem Forst-Pfad" onerror="this.style.display='none';">
      </div>
      <div class="hero-body">
        <div class="hero-speech-strip">
          <div><b>Eichi:</b> „Hallo <b>${state.userName}</b>! Ich begleite dich durch alle 9 Etappen.“</div>
          <button type="button" class="tour-link-btn" onclick="toggleTour(${tourStep >= 0 ? -1 : 0})">${tourStep >= 0 ? 'Schließen' : '📖 Tour'}</button>
        </div>
        ${tourHtml}
        <button class="btn btn-primary" onclick="${primaryAction}">${primaryLabel}</button>
        <div class="grid-2" style="margin-top:10px;">
          <button class="btn btn-secondary" onclick="navigate('train')">🎯 Training</button>
          <button class="btn btn-accent" onclick="navigate('exam')">📝 LK-Test</button>
        </div>
        ${hasProgress ? `<button class="btn btn-outline btn-sm" style="width:100%;margin-top:10px;" onclick="navigate('path')">Alle 9 Etappen anzeigen</button>` : ''}
      </div>
    </div>
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <h3 style="margin:0;">📊 Dein Stand</h3>
        <span style="font-size:0.85rem;font-weight:800;color:var(--primary);">${totalPct}% geschafft</span>
      </div>
      <div class="progress-wrap" style="margin:8px 0 10px;"><div class="progress-bar" style="width:${totalPct}%"></div></div>
      <div class="stand-meta">
        <span>Highscore: <b>${state.highScore} ⭐</b> • Etappen: <b>${state.completedStages.length}/${STAGES.length}</b></span>
        <span class="boost-badge">⚡ Reicht für ${boostCount}× Boost</span>
      </div>
      <label style="font-size:0.8rem;font-weight:700;color:var(--muted);display:block;margin-bottom:4px;">Name für die Urkunde:</label>
      <div style="display:flex;gap:8px;">
        <input type="text" id="name-input" value="${state.userName}">
        <button class="btn btn-outline btn-sm" onclick="updateName()">OK</button>
      </div>
    </div>
  `;
}

function updateName() {
  state.userName = document.getElementById('name-input').value.trim() || 'Niklas';
  saveState();
  renderHome();
}

// ===================== LERNPFAD =====================
function renderPath() {
  const pct = Math.round((state.completedStages.length / STAGES.length) * 100);
  document.getElementById('app').innerHTML = `
    <div class="card">
      <h2 style="margin:0 0 4px;">🗺️ Dein Lernpfad</h2>
      <p style="margin:0;font-size:0.9rem;color:var(--muted);">Etappe antippen → Kurz-Lektion, Klappkarten &amp; Mini-Check.</p>
      <div class="progress-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>
    </div>
    ${STAGES.map(s => {
      const done = state.completedStages.includes(s.id);
      return `
        <div class="card stage-card" onclick="openStage(${s.id})">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="stage-num ${done ? 'done' : ''}">${done ? '✓' : s.id}</div>
            <div>
              <span class="badge ${s.type==='core'?'badge-core':'badge-extra'}">${s.type==='core'?'Kernstoff':'Extra'}</span>
              ${done ? '<span class="badge badge-done">Fertig</span>' : ''}
              <div style="font-weight:800;margin-top:4px;">${s.title}</div>
            </div>
          </div>
          <span style="font-size:1.2rem;color:var(--primary);">›</span>
        </div>
      `;
    }).join('')}
  `;
}

function openStage(id) {
  const s = STAGES.find(x => x.id === id);
  const hasPins = Array.isArray(s.pins) && s.pins.length > 0;
  const mediaHtml = hasPins
    ? `
      <div class="pin-stage">
        <img src="${s.img}" alt="${s.title}" onerror="this.style.display='none';this.parentElement.nextElementSibling.style.display='block';">
        ${s.pins.map(p => `<button class="pin-btn" id="pin-${p.id}" style="top:${p.top}%;left:${p.left}%;" onclick="selectPin(${s.id}, ${p.id})">${p.id}</button>`).join('')}
      </div>
      <div class="media-placeholder" style="display:none;">
        🖼️ Platzhalter für <b>${s.img}</b><br>Lade das Bild einfach in den Ordner <code>assets/</code> hoch.
      </div>
      <div class="pin-counter-row">
        <div class="pin-hint" style="margin-top:0;">Tippe die Zahlen-Pins 1–${s.pins.length} auf dem Bild an!</div>
        <span id="pin-counter" class="pin-counter">Entdeckt: ${(discoveredPins[s.id] ? discoveredPins[s.id].size : 0)} / ${s.pins.length} Pins</span>
      </div>
      <div id="pin-info" class="pin-info hidden"></div>
    `
    : `
      <img src="${s.img}" alt="${s.title}" onerror="this.style.display='none';this.nextElementSibling.style.display='block';">
      <div class="media-placeholder" style="display:none;">
        🖼️ Platzhalter für <b>${s.img}</b><br>Lade das Bild einfach in den Ordner <code>assets/</code> hoch.
      </div>
    `;

  const chunksHtml = Array.isArray(s.chunks) && s.chunks.length
    ? `
      <div class="chunks-wrap">
        <div class="chunks-heading">📚 Wissen-Häppchen (zum Aufklappen)</div>
        ${s.chunks.map((c, idx) => `
          <div class="accordion" id="acc-${idx}">
            <button type="button" class="accordion-btn" onclick="toggleAccordion(${idx})">
              <span>${c.title}</span>
              <span class="chev">▸</span>
            </button>
            <div class="accordion-panel">
              <ul>${c.items.map(it => `<li>${it}</li>`).join('')}</ul>
              ${c.warn ? `<div class="warn-note">⚠️ ${c.warn}</div>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    `
    : '';

  const speakPayload = [
    s.title,
    s.text,
    ...(s.chunks || []).map(c => c.title + '. ' + c.items.join(' '))
  ].join('. ').replace(/'/g, '');

  const stageTabsHtml = STAGES.map(st => {
    const isActive = st.id === id;
    const isDone = state.completedStages.includes(st.id);
    const shortTitle = st.title.replace(/^Extra:\s*/i, '').split('&')[0].trim();
    return `<button type="button" class="stage-tab ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}" onclick="openStage(${st.id})" title="Etappe ${st.id}: ${st.title}">${isDone && !isActive ? '✓ ' : ''}${st.id}. ${shortTitle}</button>`;
  }).join('');

  document.getElementById('app').innerHTML = `
    <div class="card">
      <div class="stage-top-bar">
        <div>
          <button class="btn btn-outline btn-sm" onclick="renderPath()">← Zurück zum Pfad</button>
        </div>
        <div class="stage-tabs-wrap" role="tablist" aria-label="Etappen wechseln">
          ${stageTabsHtml}
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
        <div>
          <span class="badge ${s.type==='core'?'badge-core':'badge-extra'}">${s.type==='core'?'Kernstoff':'Extra-Lernstoff'}</span>
          <h2 style="margin:6px 0;">Etappe ${s.id}: ${s.title}</h2>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="speakDE('${speakPayload}')">🔊</button>
      </div>
      <div class="media-box">${mediaHtml}</div>
      <p style="font-size:0.98rem;margin:0;">${s.text}</p>
      ${chunksHtml}
      <div class="mnemonic">💡 ${s.mnemonic}</div>
      <div class="${s.id === 3 || s.id === 6 ? 'eichi-warn-box' : 'eichi-tip-box'}">
        <img src="assets/${s.id === 3 || s.id === 6 ? 'eichi-warnung.webp' : 'eichi-erklaer.webp'}" alt="Eichi Tipp" onerror="this.style.display='none';">
        <div style="font-size:0.88rem;"><b>Eichis Ranger-Tipp:</b> ${EICHI_TIPS[s.id] || ''}</div>
      </div>
      <button class="btn btn-accent" style="margin-top:16px;" onclick="startStageCheck(${s.id})">🎯 Mini-Check starten (+15 🪙)</button>
    </div>
  `;
  const activeTab = document.querySelector('.stage-tab.active');
  if (activeTab) activeTab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}

function toggleAccordion(idx) {
  const el = document.getElementById('acc-' + idx);
  if (el) el.classList.toggle('open');
}

function selectPin(stageId, pinId) {
  const s = STAGES.find(x => x.id === stageId);
  if (!s || !s.pins) return;
  const p = s.pins.find(x => x.id === pinId);
  if (!p) return;

  document.querySelectorAll('.pin-btn').forEach(b => b.classList.remove('active'));
  const activeBtn = document.getElementById('pin-' + pinId);
  if (activeBtn) {
    activeBtn.classList.add('active');
    activeBtn.classList.add('found');
  }
  if (!discoveredPins[stageId]) discoveredPins[stageId] = new Set();
  discoveredPins[stageId].add(pinId);
  const counterEl = document.getElementById('pin-counter');
  if (counterEl) {
    const foundCount = discoveredPins[stageId].size;
    const totalCount = s.pins.length;
    counterEl.textContent = foundCount >= totalCount
      ? `Alle ${totalCount} Pins entdeckt! ✓`
      : `Entdeckt: ${foundCount} / ${totalCount} Pins`;
    counterEl.classList.toggle('complete', foundCount >= totalCount);
  }

  const box = document.getElementById('pin-info');
  box.classList.remove('hidden');
  box.innerHTML = `
    <div class="pin-info-head">
      <span class="pin-info-title">${p.id}. ${p.label}</span>
      <button class="btn btn-secondary btn-sm" onclick="speakDE('${p.label}. ${p.info.replace(/'/g, '')}')">🔊</button>
    </div>
    <div style="font-size:0.92rem;">${p.info}</div>
  `;
}

function startStageCheck(stageId) {
  const s = STAGES.find(x => x.id === stageId);
  const qList = s.checks.map(id => QUESTIONS.find(q => q.id === id)).filter(Boolean);
  retryCounts = {};
  session = { mode: 'stage', stageId, queue: qList, index: 0, score: 0, totalOriginal: qList.length, answered: false, mistakes: [], currentData: null };
  renderQuestion();
}

// ===================== TRAINING & EXAM =====================
function startTraining() {
  const qList = shuffle(QUESTIONS.filter(q => q.isCore)).slice(0, 12);
  retryCounts = {};
  session = { mode: 'train', queue: qList, index: 0, score: 0, totalOriginal: qList.length, answered: false, mistakes: [], currentData: null };
  renderQuestion();
}

function startExam() {
  const core = shuffle(QUESTIONS.filter(q => q.isCore));
  const extra = shuffle(QUESTIONS.filter(q => !q.isCore));
  const qList = shuffle([...core.slice(0, 15), ...extra.slice(0, 3)]);
  retryCounts = {};
  session = { mode: 'exam', queue: qList, index: 0, score: 0, totalOriginal: qList.length, answered: false, mistakes: [], currentData: null };
  renderQuestion();
}

function renderQuestion() {
  if (!session || session.index >= session.queue.length) {
    renderSessionEnd();
    return;
  }
  const q = session.queue[session.index];
  session.answered = false;
  const pct = Math.round((session.index / session.queue.length) * 100);
  const label = session.mode === 'exam' ? 'LK-Abschlusstest' : (session.mode === 'stage' ? `Mini-Check Etappe ${session.stageId}` : 'Training');

  let bodyHtml = '';
  if (q.kind === 'mc') {
    const opts = shuffle(q.options.map((txt, idx) => ({ txt, isCorrect: idx === q.correct })));
    session.currentData = { opts };
    bodyHtml = opts.map((o, i) => `<button class="option-btn" id="opt-${i}" onclick="answerMC(${i})">${o.txt}</button>`).join('');
  } else if (q.kind === 'sort') {
    const shuffled = shuffle(q.items);
    session.currentData = { items: shuffled };
    bodyHtml = `<div id="sort-list">${renderSortItems(shuffled)}</div><button class="btn btn-primary" style="margin-top:10px;" onclick="answerSort()">Prüfen</button>`;
  } else if (q.kind === 'match') {
    const lefts = shuffle(q.pairs.map((p, i) => ({ txt: p[0], id: i })));
    const rights = shuffle(q.pairs.map((p, i) => ({ txt: p[1], id: i })));
    session.currentData = { lefts, rights, selL: null, selR: null, matched: 0, wrongAttempts: 0 };
    bodyHtml = `<div class="match-grid">
      <div>${lefts.map((l, i) => `<div class="match-item" id="ml-${i}" onclick="pickMatch('L',${i})">${l.txt}</div>`).join('')}</div>
      <div>${rights.map((r, i) => `<div class="match-item" id="mr-${i}" onclick="pickMatch('R',${i})">${r.txt}</div>`).join('')}</div>
    </div>`;
  } else if (q.kind === 'cloze') {
    const ch = shuffle(q.choices);
    session.currentData = { chosen: [], choices: ch };
    bodyHtml = `
      <div id="cloze-preview" style="background:#f8fafc;padding:14px;border-radius:12px;font-weight:600;border:2px dashed var(--primary-light);">${formatCloze(q.template, [])}</div>
      <div class="chip-container">${ch.map((w, i) => `<button class="chip" id="ch-${i}" onclick="pickCloze(${i})">${w}</button>`).join('')}</div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-outline btn-sm" onclick="resetCloze()">Reset</button>
        <button class="btn btn-primary" onclick="answerCloze()">Prüfen</button>
      </div>`;
  }

  document.getElementById('app').innerHTML = `
    <div class="card">
      <div style="display:flex;justify-content:space-between;font-size:0.85rem;font-weight:700;color:var(--muted);">
        <span>${label}</span><span>${session.index + 1} / ${session.queue.length}</span>
      </div>
      <div class="progress-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>
      ${(retryCounts[q.id] || 0) > 0 ? `<div class="retry-pill">🔁 Wiederholung (${retryCounts[q.id]}. Versuch)</div>` : ''}<h3 style="margin:4px 0 12px;">${q.q}</h3>
      ${bodyHtml}
      <div id="q-feedback"></div>
      <button id="btn-next" class="btn btn-primary hidden" style="margin-top:12px;" onclick="nextQuestion()">Weiter →</button>
    </div>
  `;
}

function renderSortItems(items) {
  return items.map((it, i) => `<div class="sort-item"><span>${i + 1}. ${it}</span><div class="sort-controls"><button class="sort-btn" onclick="moveSort(${i},-1)">↑</button><button class="sort-btn" onclick="moveSort(${i},1)">↓</button></div></div>`).join('');
}
function moveSort(i, dir) {
  if (session.answered) return;
  const a = session.currentData.items, t = i + dir;
  if (t < 0 || t >= a.length) return;
  [a[i], a[t]] = [a[t], a[i]];
  document.getElementById('sort-list').innerHTML = renderSortItems(a);
}
function formatCloze(tpl, chosen) {
  let i = 0;
  return tpl.replace(/___/g, () => chosen[i] ? `<span style="color:var(--primary);text-decoration:underline;">${chosen[i++]}</span>` : (i++, `<span style="color:#94a3b8;">[ ... ]</span>`));
}
function pickCloze(i) {
  if (session.answered) return;
  const q = session.queue[session.index];
  if (session.currentData.chosen.length >= q.blanks.length) return;
  session.currentData.chosen.push(session.currentData.choices[i]);
  document.getElementById('ch-' + i).classList.add('used');
  document.getElementById('cloze-preview').innerHTML = formatCloze(q.template, session.currentData.chosen);
}
function resetCloze() {
  session.currentData.chosen = [];
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('used'));
  document.getElementById('cloze-preview').innerHTML = formatCloze(session.queue[session.index].template, []);
}
function pickMatch(side, idx) {
  if (session.answered) return;
  const d = session.currentData;
  if (side === 'L') { if (d.selL !== null) document.getElementById('ml-' + d.selL).classList.remove('selected'); d.selL = idx; document.getElementById('ml-' + idx).classList.add('selected'); }
  else { if (d.selR !== null) document.getElementById('mr-' + d.selR).classList.remove('selected'); d.selR = idx; document.getElementById('mr-' + idx).classList.add('selected'); }
  if (d.selL !== null && d.selR !== null) {
    const l = document.getElementById('ml-' + d.selL), r = document.getElementById('mr-' + d.selR);
    if (d.lefts[d.selL].id === d.rights[d.selR].id) {
      l.classList.remove('selected'); r.classList.remove('selected'); l.classList.add('done'); r.classList.add('done');
      if (++d.matched === d.lefts.length) finishQuestion(d.wrongAttempts === 0);
    } else {
      d.wrongAttempts++;
      setTimeout(() => { l.classList.remove('selected'); r.classList.remove('selected'); }, 300);
    }
    d.selL = null; d.selR = null;
  }
}
function answerMC(i) {
  if (session.answered) return;
  const opts = session.currentData.opts;
  const ok = opts[i].isCorrect;
  if (session.mode !== 'exam') opts.forEach((o, idx) => { const b = document.getElementById('opt-' + idx); if (o.isCorrect) b.classList.add('correct'); else if (idx === i) b.classList.add('wrong'); });
  else document.getElementById('opt-' + i).classList.add('selected');
  finishQuestion(ok);
}
function answerSort() { if (!session.answered) finishQuestion(session.queue[session.index].items.every((v, i) => v === session.currentData.items[i])); }
function answerCloze() { if (!session.answered) finishQuestion(session.queue[session.index].blanks.every((v, i) => v === session.currentData.chosen[i])); }

function finishQuestion(ok) {
  session.answered = true;
  const q = session.queue[session.index];
  if (ok) { session.score++; state.coins += 5; state.points += 10; if (state.points > state.highScore) state.highScore = state.points; saveState(); }
  else {
    session.mistakes.push(q);
    if (session.mode === 'train') { retryCounts[q.id] = (retryCounts[q.id] || 0) + 1; session.queue.splice(Math.min(session.index + 3, session.queue.length), 0, q); }
  }
  if (session.mode !== 'exam') {
    document.getElementById('q-feedback').innerHTML = `<div class="feedback ${ok ? 'ok' : 'err'}">${ok ? '✅ Richtig! +5 Münzen' : '❌ Nicht ganz'}<br><span style="font-weight:400;">${q.exp}</span></div>`;
    document.getElementById('btn-next').classList.remove('hidden');
  } else setTimeout(nextQuestion, 280);
}
function nextQuestion() { session.index++; renderQuestion(); }

function renderSessionEnd() {
  if (session.mode === 'stage') {
    if (!state.completedStages.includes(session.stageId)) {
      state.completedStages.push(session.stageId);
      state.coins += 15;
      saveState();
    }
    document.getElementById('app').innerHTML = `
      <div class="card" style="text-align:center;">
        <img src="assets/eichi-erfolg.webp" alt="Eichi feiert" class="eichi-success-img" onerror="this.style.display='none';">
        <h2>Etappe ${session.stageId} abgeschlossen!</h2>
        <p style="color:var(--muted);">Super, ${state.userName}! +15 Bonus-Münzen • <span class="boost-badge">⚡ ${Math.floor(state.coins / 5)}× Sprint-Boost bereit</span></p>
        <button class="btn btn-primary" onclick="renderPath()">Zurück zum Lernpfad</button>
      </div>`;
    return;
  }
  if (session.mode === 'exam') {
    const pct = Math.round((session.score / session.queue.length) * 100);
    const grade = calcSaxonGrade(pct);
    const mistakes = [...new Map(session.mistakes.map(m => [m.id, m])).values()];
    document.getElementById('app').innerHTML = `
      <div class="card">
        <div class="certificate">
          <img src="assets/eichi-erfolg.webp" alt="Eichi gratuliert" class="eichi-success-img" style="width:92px;height:92px;" onerror="this.style.display='none';">
          <div style="font-size:0.85rem;font-weight:800;color:var(--primary);">URKUNDE • FORST-PFAD</div>
          <h2 style="margin:6px 0;">${state.userName}</h2>
          <p style="margin:0;color:var(--muted);">Biologie – Thema Wald (6. Klasse, Gymnasium Sachsen)</p>
          <div class="grade-circle">${grade.g}</div>
          <h3>Note: ${grade.g} (${grade.label})</h3>
          <p><b>${session.score} / ${session.queue.length}</b> (${pct}%)</p>
        </div>
        <div class="grid-2 no-print" style="margin-top:12px;">
          <button class="btn btn-primary" onclick="window.print()">🖨️ Drucken / PDF</button>
          <button class="btn btn-secondary" onclick="startExam()">🔄 Nochmal</button>
        </div>
      </div>
      ${mistakes.length ? `<div class="card no-print"><h3>🔍 Fehler-Review</h3>${mistakes.map(m => `<div style="padding:6px 0;border-bottom:1px solid var(--border);"><b>${m.q}</b><div style="color:var(--success);font-size:0.88rem;">✅ ${m.exp}</div></div>`).join('')}</div>` : ''}
    `;
  } else {
    document.getElementById('app').innerHTML = `<div class="card" style="text-align:center;"><h2>🎉 Training geschafft!</h2><button class="btn btn-primary" onclick="startTraining()">Noch eine Runde</button></div>`;
  }
}

// ===================== MINI-SPIEL (IDEE B: HINDERNIS-KLICKS) =====================
const OBSTACLES = [
  { kind: 'log', icon: '🪵', label: 'Baum' },
  { kind: 'puddle', icon: '💧', label: 'Pfütze' },
  { kind: 'thorns', icon: '🌿', label: 'Dornen' }
];

let raceLoop = null;
let raceState = {
  running: false,
  progress: 0,
  speed: 0.95,
  boostUntil: 0,
  stumbleUntil: 0,
  jumpUntil: 0,
  cleared: 0,
  hits: 0,
  spawnCooldown: 30,
  obstacles: [],
  nextId: 1,
  lastTick: 0
};

function cleanupGame() {
  if (raceLoop) {
    clearInterval(raceLoop);
    raceLoop = null;
  }
  raceState.running = false;
}

function renderGame() {
  cleanupGame();
  document.getElementById('app').innerHTML = `
    <div class="card">
      <div class="sprint-header">
        <h2 style="margin:0;">🏁 Wald-Sprint</h2>
        <div class="sprint-hud">
          <span class="hud-chip" id="hud-dist">0%</span>
          <span class="hud-chip gold" id="hud-cleared">0 Sprünge</span><span class="hud-chip" id="hud-boosts">${Math.floor(state.coins / 5)}× Boost</span>
        </div>
      </div>
      <div class="eichi-row" style="margin:10px 0 6px;">
        <img src="assets/eichi-warnung.webp" alt="Eichi warnt vor Hindernissen" class="eichi-avatar" style="width:54px;height:54px;" onerror="this.style.display='none';">
        <div class="eichi-bubble" style="font-size:0.86rem;">
          <b>Reaktions-Check:</b> Tippe schnell auf <b>Baum 🪵</b>, <b>Pfütze 💧</b> oder <b>Dornen 🌿</b> (oder direkt auf die Strecke), um zu springen!
        </div>
      </div>

      <div class="sprint-track" id="sprint-track" onclick="handleTrackTap(event)">
        <div class="sprint-finish"></div>
        <img src="assets/eichi-tipp.webp" alt="Eichi läuft" id="sprint-runner" class="sprint-runner" onerror="this.style.display='none';">
        <div id="sprint-obstacles"></div>
        <div class="sprint-progress-bar">
          <div class="sprint-progress-fill" id="sprint-progress-fill"></div>
        </div>
      </div>

      <div class="sprint-status" id="sprint-status">Bereit für den Lauf ins Ziel!</div>

      <div class="sprint-controls">
        <button type="button" class="btn btn-primary" id="btn-race-start" onclick="startRace()">▶ Lauf starten</button>
        <button type="button" class="btn btn-accent" id="btn-race-boost" onclick="boostRace()" disabled>⚡ Münz-Boost (5 🪙)</button>
      </div>
    </div>
  `;
  updateRaceButtons();
}

function updateRaceButtons() {
  const startBtn = document.getElementById('btn-race-start');
  const boostBtn = document.getElementById('btn-race-boost');
  if (!startBtn || !boostBtn) return;
  startBtn.disabled = raceState.running;
  startBtn.textContent = raceState.running ? '🏃 Läuft...' : '▶ Lauf starten';
  boostBtn.disabled = !raceState.running || state.coins < 5;
}

function startRace() {
  cleanupGame();
  raceState = {
    running: true,
    progress: 0,
    speed: 0.92,
    boostUntil: 0,
    stumbleUntil: 0,
    jumpUntil: 0,
    cleared: 0,
    hits: 0,
    spawnCooldown: 24,
    obstacles: [],
    nextId: 1,
    lastTick: Date.now()
  };
  const obsLayer = document.getElementById('sprint-obstacles');
  if (obsLayer) obsLayer.innerHTML = '';
  setSprintStatus('Los geht’s! Hindernisse antippen!');
  updateRaceButtons();

  raceLoop = setInterval(tickRace, 50);
}

function setSprintStatus(msg) {
  const el = document.getElementById('sprint-status');
  if (el) el.textContent = msg;
}

function handleTrackTap(event) {
  if (!raceState.running) return;
  // If user tapped directly on an obstacle, obstacle click handler handles it
  if (event.target && event.target.closest('.sprint-obstacle')) return;
  // Otherwise, jump the nearest upcoming obstacle within reach (x between 12% and 56%)
  const candidate = raceState.obstacles.find(o => !o.cleared && !o.hit && o.x >= 10 && o.x <= 58);
  if (candidate) {
    jumpObstacle(candidate.id);
  } else {
    triggerJumpAnim();
  }
}

function jumpObstacle(id) {
  if (!raceState.running) return;
  const obs = raceState.obstacles.find(o => o.id === id);
  if (!obs || obs.cleared || obs.hit) return;
  obs.cleared = true;
  raceState.cleared++;
  state.points += 5;
  if (state.points > state.highScore) state.highScore = state.points;
  saveState();
  triggerJumpAnim();
  setSprintStatus(`✨ ${obs.label} übersprungen! (+5 ⭐)`);
  const el = document.getElementById('obs-' + id);
  if (el) el.classList.add('cleared');
  const clearedEl = document.getElementById('hud-cleared');
  if (clearedEl) clearedEl.textContent = `${raceState.cleared} Sprünge`;
}

function triggerJumpAnim() {
  const now = Date.now();
  raceState.jumpUntil = now + 420;
  const runner = document.getElementById('sprint-runner');
  if (runner) {
    runner.classList.remove('stumble');
    runner.classList.add('jump');
  }
}

function boostRace() {
  if (!raceState.running || state.coins < 5) return;
  state.coins -= 5;
  saveState();
  raceState.boostUntil = Date.now() + 2600;
  raceState.progress = Math.min(100, raceState.progress + 7);
  setSprintStatus('⚡ Turbo-Boost aktiv! Eichi zieht davon!');
  updateRaceButtons();
}

function spawnObstacle() {
  const tpl = OBSTACLES[Math.floor(Math.random() * OBSTACLES.length)];
  const id = raceState.nextId++;
  const obs = { id, kind: tpl.kind, icon: tpl.icon, label: tpl.label, x: 104, cleared: false, hit: false };
  raceState.obstacles.push(obs);

  const layer = document.getElementById('sprint-obstacles');
  if (!layer) return;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'sprint-obstacle';
  btn.id = 'obs-' + id;
  btn.style.left = obs.x + '%';
  btn.innerHTML = `<span>${obs.icon}</span><span class="sprint-obstacle-label">${obs.label}</span>`;
  btn.addEventListener('click', (ev) => {
    ev.stopPropagation();
    jumpObstacle(id);
  });
  layer.appendChild(btn);
}

function tickRace() {
  if (!raceState.running) return;
  const now = Date.now();
  const isBoosting = now < raceState.boostUntil;
  const isStumbling = now < raceState.stumbleUntil;

  let step = raceState.speed;
  if (isBoosting) step *= 1.85;
  if (isStumbling) step *= 0.35;

  raceState.progress = Math.min(100, raceState.progress + step * 0.42);

  // Spawn obstacles
  raceState.spawnCooldown--;
  if (raceState.spawnCooldown <= 0 && raceState.progress < 90) {
    spawnObstacle();
    raceState.spawnCooldown = 26 + Math.floor(Math.random() * 18);
  }

  // Move obstacles & check collisions
  const obsSpeed = isBoosting ? 3.4 : (isStumbling ? 1.1 : 2.35);
  raceState.obstacles.forEach(obs => {
    obs.x -= obsSpeed;
    const el = document.getElementById('obs-' + obs.id);
    if (el) el.style.left = obs.x + '%';

    if (!obs.cleared && !obs.hit && obs.x <= 18 && obs.x >= 9) {
      if (now < raceState.jumpUntil) {
        obs.cleared = true;
        raceState.cleared++;
        if (el) el.classList.add('cleared');
      } else {
        obs.hit = true;
        raceState.hits++;
        raceState.stumbleUntil = now + 650;
        raceState.progress = Math.max(0, raceState.progress - 4);
        setSprintStatus(`💥 Gestolpert an ${obs.label}! Schnell antippen zum Springen!`);
        if (el) el.style.opacity = '0.45';
      }
    }
  });

  // Cleanup offscreen obstacles
  raceState.obstacles = raceState.obstacles.filter(obs => {
    if (obs.x < -18) {
      const el = document.getElementById('obs-' + obs.id);
      if (el) el.remove();
      return false;
    }
    return true;
  });

  // Update runner visual state
  const runner = document.getElementById('sprint-runner');
  if (runner) {
    runner.style.left = (6 + raceState.progress * 0.72) + '%';
    runner.classList.toggle('jump', now < raceState.jumpUntil);
    runner.classList.toggle('stumble', now < raceState.stumbleUntil);
    runner.classList.toggle('boost-glow', isBoosting);
  }

  const fill = document.getElementById('sprint-progress-fill');
  if (fill) fill.style.width = raceState.progress + '%';
  const distEl = document.getElementById('hud-dist');
  if (distEl) distEl.textContent = Math.round(raceState.progress) + '%';

  updateRaceButtons();

  if (raceState.progress >= 100) {
    finishRace();
  }
}

function finishRace() {
  cleanupGame();
  const bonusCoins = raceState.hits === 0 ? 15 : (raceState.hits <= 2 ? 10 : 5);
  const bonusPoints = Math.max(20, raceState.cleared * 10 - raceState.hits * 10);
  state.coins += bonusCoins;
  state.points += bonusPoints;
  if (state.points > state.highScore) state.highScore = state.points;
  saveState();

  const medalImg = raceState.hits <= 1 ? 'assets/eichi-erfolg.webp' : 'assets/eichi-tipp.webp';
  document.getElementById('app').innerHTML = `
    <div class="card" style="text-align:center;">
      <img src="${medalImg}" alt="Eichi im Ziel" class="eichi-success-img" onerror="this.style.display='none';">
      <h2 style="margin:6px 0;">🏆 Ziel erreicht!</h2>
      <p style="color:var(--muted);margin:0 0 12px;">
        Übersprungene Hindernisse: <b>${raceState.cleared}</b> • Stolperer: <b>${raceState.hits}</b>
      </p>
      <div class="feedback ok" style="margin-bottom:14px;">
        +${bonusCoins} Münzen 🪙 und +${bonusPoints} Punkte ⭐ erhalten!
      </div>
      <div class="grid-2">
        <button type="button" class="btn btn-primary" onclick="renderGame(); startRace();">🔄 Nochmal laufen</button>
        <button type="button" class="btn btn-secondary" onclick="navigate('path')">🗺️ Zum Lernpfad</button>
      </div>
    </div>
  `;
}

saveState();
renderHome();
