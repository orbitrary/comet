// Reihenfolge im Katalog. Handlungsvorschläge sind reine Texte, keine Links.
module.exports = [
  ['empty','Sammlungen','Noch nichts gemerkt','Speichere einen Eintrag, um ihn hier wiederzufinden.','Einträge ansehen','Comet durchwühlt eine leere Schachtel. Das Lesezeichen liegt daneben.'],
  ['search','Suchen','Keine Treffer','Versuche es mit einem kürzeren Suchbegriff.','Suche ändern','Comet inspiziert mit der Lupe das Nichts. Der Punkt sitzt auf seinem Kopf.'],
  ['filtered','Suchen','Zu eng gefiltert','Für diese Auswahl gibt es keine Einträge.','Filter zurücksetzen','Comet rüttelt am Trichter. Der Punkt bleibt oben stecken.'],
  ['locked','Zugang','Zugriff fehlt','Dein Konto hat für diesen Bereich keine Freigabe.','Zugang anfragen','Comet späht hinter einem Vorhängeschloss hervor. Sein Schal verrät ihn.'],
  ['offline','Verbindung','Verbindung verloren','Prüfe deine Verbindung und lade die Seite erneut.','Erneut versuchen','Comet hält beide Kabelenden fest. Zwischen den Steckern blitzt es.'],
  ['maintenance','Verbindung','Kurze Wartung','Der Dienst ist vorübergehend außer Betrieb.','Status ansehen','Comet zieht mit seinem viel zu großen Schlüssel eine kleine Schraube fest.'],
  ['404','Suchen','Seite nicht gefunden','Unter dieser Adresse liegt keine Seite.','Zur Übersicht','Comet dreht die Karte. Der Zielpunkt wandert weiter.'],
  ['success','Vorgänge','Alles erledigt','Du hast alle Einträge bearbeitet.','Verlauf ansehen','Comet zwinkert und gibt dem Haken ein High Five.'],
  ['loading','Vorgänge','Wird geladen','Die Inhalte werden abgerufen.','Warten','Comet sitzt auf einem Ringplaneten und zählt drei vorbeiziehende Punkte.'],
  ['upload','Dateien','Bereit zum Hochladen','Wähle Dateien aus oder ziehe sie in dieses Feld.','Dateien auswählen','Comet springt einer aufsteigenden Dokumentenrakete hinterher.'],
  ['files','Dateien','Leerer Ordner','In diesem Ordner liegen noch keine Dateien.','Datei hinzufügen','Comet hat im leeren Ordner eindeutig genug Platz.'],
  ['messages','Nachrichten','Keine Nachrichten','Hier erscheinen deine eingehenden Nachrichten.','Nachricht schreiben','Comet trägt einen Brief mit blauem Siegel im Laufschritt aus.'],
  ['notifications','Nachrichten','Alles ruhig','Du hast keine neuen Benachrichtigungen.','Einstellungen öffnen','Comet hört Musik. Die kleine Glocke neben ihm klingelt ungehört.'],
  ['server-error','Verbindung','Etwas ging schief','Der Server konnte die Anfrage nicht abschließen.','Erneut versuchen','Comet tippt am Laptop. Über dem Bildschirm steigt eine Rauchwolke auf.'],
  ['timeout','Verbindung','Zeit überschritten','Die Antwort hat zu lange gedauert.','Neu laden','Comet schläft auf dem Mond, während die Sanduhr läuft.'],
  ['sign-in','Zugang','Anmeldung erforderlich','Melde dich an, um diesen Bereich zu öffnen.','Anmelden','Comet präsentiert einen riesigen Schlüssel. Am Ring baumelt der Punkt.'],
  ['drafts','Sammlungen','Keine Entwürfe','Hier findest du deine angefangenen Beiträge.','Beitrag beginnen','Comet führt einen roten Bleistift über das Blatt. Die erste Linie ist eine Umlaufbahn.'],
  ['calendar','Sammlungen','Nichts geplant','Für diesen Zeitraum sind keine Termine eingetragen.','Termin anlegen','Comet hält einen Kalender hoch. Der Punkt springt auf das nächste Feld.'],
  ['update','Vorgänge','Aktualisierung verfügbar','Sieh dir die Änderungen der neuen Version an.','Änderungen ansehen','Comet hängt am Seil und versucht, den Kreispfeil zurückzudrehen.'],
  ['comments','Nachrichten','Noch keine Kommentare','Stell eine Frage oder teile deinen Gedanken.','Kommentar schreiben','Comet flüstert hinter vorgehaltener Pfote. In der Sprechblase erscheinen drei Punkte.'],
  ['download','Dateien','Kein Download verfügbar','Hier liegt noch keine Datei zum Herunterladen bereit.','Zur Übersicht','Comet streckt beide Pfoten nach einem Paket am Fallschirm aus.'],
  ['trash','Dateien','Papierkorb leer','Gelöschte Dateien erscheinen hier.','Zu den Dateien','Comet lugt unter einem umgekippten Papierkorb hervor. Der letzte Papierball rollt weg.']
].map(([id, category, title, body, action, alt])=>({id,category,title,body,action,alt}))

