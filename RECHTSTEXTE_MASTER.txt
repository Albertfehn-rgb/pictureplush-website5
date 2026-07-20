# PicturePlush – Rechtstexte und Go-live-Checkliste

Stand: 20. Juli 2026

## Wichtiger Status

Die HTML-Seiten in diesem Paket sind ausführliche, auf PicturePlush zugeschnittene Entwürfe. Sie sind noch nicht veröffentlichungsfertig, solange Pflichtfelder fehlen oder der tatsächliche technische Shop-, Zahlungs-, Hosting- und Produktionsablauf nicht feststeht. Eine anwaltliche Schlussprüfung vor dem ersten bezahlten Auftrag ist dringend zu empfehlen.

## Enthaltene Rechtstextseiten

- `agb.html` – AGB für personalisierte Produkte und fertige Standarddesigns
- `widerruf.html` – Widerrufsbelehrung und Musterformular für fertige Designs
- `impressum.html` – Anbieterkennzeichnung
- `datenschutz.html` – modularer Datenschutztext für Hosting, Uploads, Shop, Zahlung, Versand, Rechnung und KI-Tools
- `cookies.html` – notwendige und optionale Speichertechniken sowie Bannertext
- `versand.html` – Versand-, Produktions- und Rücksendeinformationen
- `produktsicherheit.html` – GPSR-, Textil-, Rückverfolgbarkeits- und Sicherheitsstruktur
- `barrierefreiheit.html` – vorläufige Barrierefreiheitsinformation

## Pflichtangaben, die Albert Fehn noch liefern muss

1. Vollständige Hausnummer in der Sparrstraße
2. Geschäftliche E-Mail-Adresse
3. Geschäftliche Telefonnummer
4. Endgültige Rechtsform
5. Gewerbeanmeldedatum und Unternehmensstatus
6. Umsatzsteuerstatus: Regelbesteuerung oder Kleinunternehmerregelung
7. USt-IdNr. oder W-IdNr., falls vorhanden
8. Shopanbieter und Hostinganbieter
9. Zahlungsanbieter und konkrete Zahlungsarten
10. Versanddienstleister, Paketklasse und Preis
11. Rechnungssoftware und Automationsanbieter
12. Cloud-Speicher für Uploads und Produktionsdateien
13. Löschfristen für Entwürfe, Originaluploads und Produktionsdateien
14. Entscheidung zur Verbraucherschlichtung
15. Produktklassifizierung: Accessoire oder Spielzeug
16. Faserzusammensetzung jeder Stoff-, Füll- und Aufhängungsvariante
17. Pflegehinweise und dokumentierte Risikobewertung
18. Produktkennungs- und Chargenschema
19. Mitarbeiterzahl sowie Jahresumsatz/Bilanzsumme für BFSG-Prüfung
20. LUCID-Registrierung und Vertrag mit einem dualen System

## Technische Rechtsanforderungen vor Checkout-Aktivierung

### Bestellseite
- Lieferbeschränkung „nur Deutschland“ und akzeptierte Zahlungsmittel spätestens zu Beginn des Bestellvorgangs anzeigen.
- Unmittelbar vor Bestellung: Produktmerkmale, Gesamtpreis, Versandkosten, Lieferzeit und gegebenenfalls Widerrufsausschluss hervorgehoben anzeigen.
- Bestellbutton eindeutig: „Zahlungspflichtig bestellen“.
- AGB, Datenschutz und Widerruf vor Bestellung leicht zugänglich verlinken.
- Kunde muss Eingabefehler korrigieren können.
- Automatische Bestelleingangsbestätigung versenden.
- AGB und Verbraucherinformationen auf dauerhaftem Datenträger, in der Regel als E-Mail/PDF, bereitstellen.

### Personalisierte Produkte
Direkt bei der Produktkonfiguration und nochmals vor Bestellung anzeigen:

> Dieses Produkt wird individuell anhand deines Motivs und deiner Auswahl gefertigt. Für diese personalisierte Ware besteht kein gesetzliches Widerrufsrecht. Deine gesetzlichen Rechte bei Mängeln bleiben unberührt.

Zusätzliche Bestätigung im Checkout:

> Ich habe verstanden, dass der Artikel individuell nach meiner Konfiguration hergestellt wird und deshalb kein gesetzliches Widerrufsrecht besteht.

### Fertige Designs
- 14-tägige Widerrufsbelehrung anzeigen und dauerhaft übermitteln.
- Muster-Widerrufsformular bereitstellen.
- Seit 2026 eine ständig erreichbare Online-Funktion „Vertrag widerrufen“ während der Widerrufsfrist bereitstellen.
- Zweite Bestätigungsschaltfläche „Widerruf bestätigen“.
- Unverzüglich eine Eingangsbestätigung mit Inhalt, Datum und Uhrzeit per E-Mail senden.

### Upload-Rechte
Empfohlene Pflichtbestätigung vor der Bestellung:

> Ich bestätige, dass ich das hochgeladene Motiv verwenden und zur Herstellung an PicturePlush übermitteln darf und dass dadurch keine Rechte Dritter verletzt werden.

Gesonderte, freiwillige Galerieeinwilligung – niemals vorangekreuzt:

> PicturePlush darf Fotos meines fertigen Produkts und die dazugehörige Vorschau in der Galerie und in sozialen Medien zeigen. Die Einwilligung ist freiwillig und jederzeit für die Zukunft widerrufbar.

### Datenschutz und Dateiablage
- Originalupload, Vorschau und Produktionsdatei getrennt speichern.
- Zugriff nur für Produktion/Kundenservice; keine öffentlichen, erratbaren Datei-URLs.
- Verschlüsselung bei Übertragung und Speicherung.
- Rollen und Zwei-Faktor-Authentifizierung für Admin-Konten.
- Automatische Löschung nicht bestellter Entwürfe.
- Originaluploads nach definierter Frist löschen.
- Steuer-/Rechnungsdaten getrennt von Bilddateien aufbewahren.
- Externe KI-Verarbeitung nur nach transparenter Information und geeigneter Rechtsgrundlage.
- Verträge zur Auftragsverarbeitung mit Shop, Hosting, Cloud, E-Mail, Rechnung und Automationen.

### Cookies
- Zum Start keine Marketing- oder Retargetingtools.
- Notwendige Warenkorb-/Checkout-Speichertechniken dokumentieren.
- Optionale Tools vor Einwilligung technisch blockieren.
- Gleichwertige Schaltflächen „Nur notwendige“ und „Alle akzeptieren“.
- Dauerhafter Link „Cookie-Einstellungen“.

### Barrierefreiheit
- Tastaturtest aller Seiten und Dialoge.
- Fokus sichtbar.
- Formularfelder programmatisch beschriftet.
- Fehler nicht nur farblich anzeigen.
- Canvas-Vorschau durch textuelle Konfigurationszusammenfassung ergänzen.
- Automatische Bildwechsel bei `prefers-reduced-motion` stoppen.
- Kontraste und Zoom bis 200 % testen.
- Shop/Checkout und Zahlungsdialoge nach Integration erneut prüfen.

### Produktsicherheit
- Für jede Variante eine Risikobewertung anlegen.
- Spielzeugeinstufung fachlich klären.
- Herstellername, Post- und E-Mail-Adresse online und am Produkt/Verpackung.
- Eindeutige Produktkennung.
- Faserzusammensetzung online und dauerhaft am Produkt.
- Relevante Warn- und Pflegehinweise online und am Produkt.
- Produktionscharge, Materialcharge und Qualitätskontrolle dokumentieren.
- Verfahren für Sicherheitsbeschwerden, Rückruf und Behördenkontakt festlegen.

## Empfohlene Produktionsdatensätze

Pro Bestellposition sollte automatisch gespeichert werden:

- Bestellnummer und Positionsnummer
- Kunde und Lieferadresse
- Originalupload
- freigestelltes Produktionsmotiv
- Vorschaubild
- Kontur-/Maskendatei
- Ausführung Printed/Stitched
- Endgröße und berechnete Maße
- Stoffname und Materialcode
- Aufhängung
- Labelposition und reale Labelbreite
- Preis und Umsatzsteuerstatus
- Produktionsstatus
- Qualitätskontrolle
- Versandnummer
- Löschdatum für Original- und Arbeitsdateien

## Empfohlenes Produktkennungs-Schema

`PP-JJJJ-BESTELLNUMMER-POSITION-VARIANTE`

Beispiel: `PP-2026-000184-01-ST`

## Rechnungshinweis

Bei Kleinunternehmerregelung nur nach steuerlicher Bestätigung verwenden:

> Gemäß § 19 UStG wird keine Umsatzsteuer ausgewiesen.

Bei Regelbesteuerung: Nettobetrag, Steuersatz, Steuerbetrag und Gesamtbetrag korrekt ausweisen.

## Interne Schlusskontrolle

- [ ] Alle gelben Platzhalter entfernt
- [ ] Rechtstexte entsprechen exakt den eingesetzten Diensten
- [ ] Testbestellung mit allen Zahlungsarten durchgeführt
- [ ] Widerrufsfunktion für Standarddesigns getestet
- [ ] E-Mail mit AGB und Widerruf archiviert
- [ ] Datenschutz-Löschlauf getestet
- [ ] Cookie-Scan vor und nach Einwilligung durchgeführt
- [ ] Barrierefreiheit geprüft
- [ ] Produktsicherheit/Risikobewertung abgeschlossen
- [ ] LUCID und Systembeteiligung abgeschlossen
- [ ] Gewerbe, Steuerstatus und Rechnungssystem eingerichtet
- [ ] Anwaltliche/qualifizierte rechtliche Schlussprüfung durchgeführt
