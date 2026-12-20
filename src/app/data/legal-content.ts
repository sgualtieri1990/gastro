/**
 * Rechtstexte – übernommen von der bisherigen Kundenseite (sicitalia.eu).
 * Angepasst wurden nur Stellen, die sich durch die neue Website ändern
 * (Hosting, lokale Schriftarten, Cookie-Banner). Vor Livegang rechtlich prüfen lassen.
 */

export interface LegalLink {
  label: string;
  text: string;
  href: string;
}

export interface LegalBlock {
  type: 'h2' | 'p' | 'ul' | 'links';
  text?: string;
  items?: string[];
  links?: LegalLink[];
}

export interface LegalDoc {
  title: string;
  blocks: LegalBlock[];
}

const h2 = (text: string): LegalBlock => ({ type: 'h2', text });
const p = (text: string): LegalBlock => ({ type: 'p', text });
const ul = (items: string[]): LegalBlock => ({ type: 'ul', items });

export const DATENSCHUTZ: LegalDoc = {
  title: 'Datenschutzerklärung',
  blocks: [
    h2('Verantwortlicher'),
    p('Verantwortlich für die Verarbeitung personenbezogener Daten auf dieser Website ist:'),
    p(
      'Sicitalia – Carmelo Marotta\nBeckerfelder Straße 96\n47269 Duisburg\nDeutschland\n\nE-Mail: info@sicitalia.eu\nTelefon: 0049-203-738 718 15',
    ),

    h2('Allgemeines'),
    p(
      'Wir verarbeiten personenbezogene Daten nur, soweit dies zur Bereitstellung dieser Website, zur Bearbeitung von Anfragen, zur Durchführung vorvertraglicher oder vertraglicher Maßnahmen oder zur Wahrung berechtigter Interessen erforderlich ist.',
    ),
    p(
      'Personenbezogene Daten sind alle Informationen, mit denen eine Person direkt oder indirekt identifiziert werden kann, zum Beispiel Name, E-Mail-Adresse, Telefonnummer, IP-Adresse oder Angaben aus Kontaktformularen.',
    ),

    h2('Besuch der Website, Hosting und Server-Logfiles'),
    p(
      'Beim Besuch unserer Website werden technisch notwendige Daten verarbeitet, damit die Website angezeigt, stabil betrieben und gegen Missbrauch geschützt werden kann. Dazu können insbesondere folgende Daten gehören:',
    ),
    p(
      'IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene Seiten, verwendeter Browser, Betriebssystem, Referrer-URL sowie technische Server-Logdaten.',
    ),
    p(
      'Unsere Website wird bei der united-domains AG (Starnberg, Deutschland) gehostet. Dabei können personenbezogene Daten auf Servern von united-domains oder durch von united-domains eingesetzte Dienstleister verarbeitet werden. Die Verarbeitung erfolgt zur technischen Bereitstellung, Sicherheit und Verwaltung der Website.',
    ),
    p(
      'Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt im sicheren und funktionsfähigen Betrieb unserer Website.',
    ),

    h2('Kontaktaufnahme'),
    p(
      'Wenn Sie uns über ein Kontaktformular, per E-Mail oder telefonisch kontaktieren, verarbeiten wir die von Ihnen übermittelten Daten, zum Beispiel Name, Unternehmen, E-Mail-Adresse, Telefonnummer, Nachrichtentext und gegebenenfalls weitere Angaben zu Ihrem Betrieb.',
    ),
    p(
      'Diese Daten verwenden wir ausschließlich zur Bearbeitung Ihrer Anfrage, zur Kommunikation mit Ihnen und gegebenenfalls zur Vorbereitung oder Durchführung einer Geschäftsbeziehung.',
    ),
    p(
      'Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit Ihre Anfrage auf einen Vertrag oder vorvertragliche Maßnahmen gerichtet ist. In allen anderen Fällen erfolgt die Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.',
    ),

    h2('Interesse an Zusammenarbeit und Belieferung'),
    p(
      'Wenn Sie über unsere Website Interesse an einer Zusammenarbeit oder Belieferung anmelden, verarbeiten wir die von Ihnen angegebenen Unternehmens- und Kontaktdaten. Dazu können insbesondere gehören:',
    ),
    p(
      'Name, Firma, Betriebsart, Anschrift, Telefonnummer, E-Mail-Adresse, Ansprechpartner, steuerlich relevante Angaben sowie Informationen zu Sortiment, Liefergebiet oder Produktinteresse.',
    ),
    p(
      'Die Verarbeitung erfolgt zur Prüfung und Bearbeitung Ihrer Anfrage, zur Kundenanlage, zur Vorbereitung einer möglichen Geschäftsbeziehung sowie zur internen Vertriebsorganisation.',
    ),
    p('Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.'),

    h2('Kundenkonto und Kundenbereich'),
    p(
      'Wenn Sie über unsere Website ein Kundenkonto beantragen, verarbeiten wir die dabei angegebenen Daten: Name, Position, Firma, Betriebsart, Gesellschaftsform, Geschäfts-, Liefer- und Rechnungsadresse, E-Mail-Adressen, Telefonnummern, gewünschte Kontaktwege, USt-IdNr. bzw. Steuernummer, gewünschten Lieferbeginn, Produktinteresse sowie Ihr selbst gewähltes Passwort.',
    ),
    p(
      'Das Passwort speichern wir nicht im Klartext, sondern ausschließlich als mit einem aktuellen Verfahren gesicherten Hash-Wert. Wir können es nicht einsehen. Ihr Konto wird erst nach unserer Prüfung freigeschaltet; über die Freischaltung informieren wir Sie per E-Mail an die angegebene Adresse.',
    ),
    p(
      'Nach der Anmeldung im Kundenbereich setzen wir ein technisch notwendiges Sitzungs-Cookie, damit Sie angemeldet bleiben. Es wird beim Abmelden oder Schließen des Browsers gelöscht bzw. läuft nach längerer Inaktivität ab. Zum Schutz vor Missbrauch (z. B. automatisierten Anmeldeversuchen) speichern wir zudem für kurze Zeit eine nicht rückrechenbare Kennung Ihrer IP-Adresse zusammen mit Zeitpunkt der Anfrage.',
    ),
    p(
      'Zweck der Verarbeitung sind die Kundenanlage, die Prüfung der Berechtigung als gewerblicher Kunde, die Bereitstellung des Kundenbereichs (z. B. Preislisten) und die Durchführung der Geschäftsbeziehung. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, für die Missbrauchsabwehr Art. 6 Abs. 1 lit. f DSGVO. Die Daten werden gespeichert, solange das Konto besteht; auf Ihren Wunsch löschen wir das Konto, soweit keine gesetzlichen Aufbewahrungspflichten entgegenstehen.',
    ),

    h2('Downloads und Kataloge'),
    p(
      'Wenn Sie auf unserer Website Kataloge, Präsentationen oder Produktinformationen herunterladen oder anfordern, können technische Zugriffsdaten verarbeitet werden. Sofern der Download mit einem Formular verbunden ist, verarbeiten wir zusätzlich die dort eingegebenen Kontaktdaten.',
    ),
    p(
      'Die Verarbeitung erfolgt zur Bereitstellung der angeforderten Informationen und gegebenenfalls zur Bearbeitung Ihrer Anfrage.',
    ),

    h2('WhatsApp und Messenger-Dienste'),
    p(
      'Wir können auf unserer Website Kontaktmöglichkeiten über WhatsApp, Messenger-Dienste oder vergleichbare digitale Kommunikationskanäle anbieten.',
    ),
    p(
      'Wenn Sie uns über einen solchen Kommunikationsweg kontaktieren, verarbeiten wir die von Ihnen übermittelten Daten. Dazu gehören insbesondere Name, Telefonnummer, Nachrichteninhalte, Zeitstempel sowie gegebenenfalls weitere freiwillige Angaben.',
    ),
    p(
      'Zur Bearbeitung und Organisation dieser Kommunikation können wir technische Dienstleister für Messenger-, E-Mail- und Kommunikationsmanagement einsetzen. Diese Dienstleister verarbeiten personenbezogene Daten ausschließlich in unserem Auftrag und nach unseren Weisungen.',
    ),
    p(
      'Die Verarbeitung erfolgt zur Bearbeitung Ihrer Anfrage, zur Kundenkommunikation, zur Bestellannahme, zur Beratung sowie zur Durchführung vorvertraglicher oder vertraglicher Maßnahmen.',
    ),
    p(
      'Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit die Kommunikation der Vertragsanbahnung oder Vertragsdurchführung dient. In anderen Fällen erfolgt die Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in einer effizienten, kundenorientierten und nachvollziehbaren Kommunikation.',
    ),
    p(
      'Bitte beachten Sie, dass bei Nutzung externer Messenger-Dienste auch Daten durch den jeweiligen Anbieter verarbeitet werden können. Nutzen Sie diesen Kommunikationsweg daher nur, wenn Sie damit einverstanden sind. Alternativ können Sie uns jederzeit per E-Mail oder Telefon kontaktieren.',
    ),

    h2('Eingebettete Inhalte (YouTube)'),
    p(
      'Unsere Website kann eingebettete Inhalte von Drittanbietern enthalten, zum Beispiel Videos von YouTube. Beim Aufruf solcher Inhalte können Daten an den jeweiligen Drittanbieter übermittelt werden, insbesondere IP-Adresse, Geräteinformationen und Nutzungsdaten.',
    ),
    p(
      'Soweit möglich, verwenden wir datenschutzfreundliche Einbindungen oder aktivieren Inhalte erst nach Ihrer Einwilligung.',
    ),
    p(
      'Rechtsgrundlage ist Ihre Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO, sofern der Dienst nicht technisch notwendig ist.',
    ),

    h2('Schriftarten'),
    p(
      'Die auf dieser Website verwendeten Schriftarten sind lokal eingebunden. Dabei werden keine Daten an externe Anbieter übertragen.',
    ),

    h2('Cookies und ähnliche Technologien'),
    p(
      'Unsere Website kann Cookies und ähnliche Technologien einsetzen. Cookies sind kleine Dateien, die auf Ihrem Endgerät gespeichert werden.',
    ),
    p(
      'Wir unterscheiden zwischen technisch notwendigen Cookies und optionalen Cookies. Technisch notwendige Cookies sind erforderlich, damit die Website funktioniert. Optionale Cookies, zum Beispiel für Analyse, Marketing oder eingebettete Inhalte, setzen wir nur mit Ihrer Einwilligung ein.',
    ),
    p(
      'Sie können Ihre Cookie-Einstellungen über das Cookie-Banner oder die Datenschutzeinstellungen der Website ändern oder widerrufen. Beim ersten Besuch fragen wir Ihre Auswahl über ein Banner ab; über den Link „Cookie-Einstellungen“ im Seitenfuß können Sie sie jederzeit ändern.',
    ),

    h2('Empfänger von Daten'),
    p(
      'Eine Weitergabe personenbezogener Daten erfolgt nur, wenn dies zur Bearbeitung Ihrer Anfrage, zur Vertragserfüllung, zur technischen Bereitstellung der Website, aufgrund gesetzlicher Pflichten oder auf Grundlage berechtigter Interessen erforderlich ist.',
    ),
    p('Empfänger können insbesondere sein:'),
    p(
      'united-domains AG als Hosting-Anbieter, IT- und Hosting-Dienstleister, Kommunikationsdienstleister, Superchat, Steuerberater, Zahlungs- oder Logistikdienstleister sowie Behörden, sofern eine gesetzliche Verpflichtung besteht.',
    ),

    h2('Speicherdauer'),
    p(
      'Wir speichern personenbezogene Daten nur so lange, wie dies für den jeweiligen Zweck erforderlich ist. Danach werden die Daten gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten bestehen.',
    ),
    p(
      'Geschäfts- und steuerrelevante Unterlagen können aufgrund gesetzlicher Aufbewahrungspflichten länger gespeichert werden.',
    ),

    h2('Ihre Rechte'),
    p('Sie haben nach Maßgabe der DSGVO folgende Rechte:'),
    p(
      'Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit, Widerruf erteilter Einwilligungen sowie Widerspruch gegen bestimmte Verarbeitungen.',
    ),
    p('Zur Ausübung Ihrer Rechte können Sie sich jederzeit an uns wenden.'),

    h2('Beschwerderecht'),
    p(
      'Sie haben das Recht, sich bei einer Datenschutzaufsichtsbehörde zu beschweren, wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer personenbezogenen Daten gegen Datenschutzrecht verstößt.',
    ),
    p(
      'Zuständig kann insbesondere die Datenschutzaufsichtsbehörde Ihres Wohnortes, Ihres Arbeitsplatzes oder unseres Unternehmenssitzes sein.',
    ),

    h2('Stand und Änderungen'),
    p('Diese Datenschutzerklärung gilt ab: November 2026'),
    p(
      'Wir behalten uns vor, diese Datenschutzerklärung anzupassen, wenn sich rechtliche Anforderungen, technische Funktionen oder eingesetzte Dienstleister ändern.',
    ),
  ],
};

export const AGB: LegalDoc = {
  title: 'Allgemeine Geschäftsbedingungen',
  blocks: [
    p('Sicitalia – Inhaber Carmelo Marotta\nBeckerfelderstr. 96 – 47269 Duisburg\nStand: Dezember 2025'),

    h2('Geltungsbereich'),
    p(
      'Diese Allgemeinen Geschäftsbedingungen gelten für alle Verträge über den Verkauf und die Lieferung von Waren durch Sicitalia – unabhängig vom Vertriebsweg (Außendienst, Innendienst, E-Mail, Telefon, schriftliche Bestellung, persönliche Abholung oder Website-Anfrage). Unsere Angebote richten sich überwiegend an gewerbliche Kunden (B2B). Bestellungen durch Verbraucher (§ 13 BGB) sind möglich und unterliegen den gesetzlichen Verbraucherschutzvorschriften. Abweichende Bedingungen gelten nur bei schriftlicher Bestätigung.',
    ),

    h2('Vertragsschluss'),
    p(
      'Ein Vertrag kommt erst zustande, wenn wir eine Anfrage prüfen und ein verbindliches Angebot oder eine Auftragsbestätigung übermitteln. Über die Website findet kein Direktverkauf statt; sie dient ausschließlich der Information sowie der Möglichkeit zur Angebots- oder Termin-Anfrage. Alle Angaben, Fotos und Preise sind unverbindlich.',
    ),

    h2('Preise'),
    p(
      'Alle Preise verstehen sich netto zzgl. gesetzlicher MwSt., sofern kein B2C-Geschäft vorliegt. Mindestbestellmengen variieren je nach Liefergebiet und Warenart und werden durch Innen- oder Außendienst kommuniziert. Preisänderungen und Irrtümer vorbehalten.',
    ),

    h2('Zahlung'),
    p(
      'Zahlungen erfolgen – sofern vereinbart – per Vorkasse, Rechnung oder PayPal. Rechnungen sind innerhalb der angegebenen Fristen zu begleichen. Bei Zahlungsverzug gelten gesetzliche Verzugszinsen; weitere Lieferungen können zurückgehalten werden.',
    ),

    h2('Lieferung und Gefahrübergang'),
    p(
      'Lieferungen erfolgen innerhalb Deutschlands; Lieferungen in Nachbarländer nur nach Absprache. Tiefkühlware liefern wir mit eigenen Fahrzeugen, Trockenware ggf. auch über Dienstleister (DHL etc.). Gefahrübergang:',
    ),
    ul(['B2B: beim Verlassen unseres Lagers', 'B2C: erst bei Übergabe an den Verbraucher']),
    p('Lieferzeiten sind unverbindlich, sofern nicht ausdrücklich zugesichert.'),

    h2('Rückgabe, Widerruf und Reklamation'),
    p(
      'Rückgaben sind nur für verschlossene Verpackungen möglich, wenn die Einhaltung der Kühlkette nachgewiesen werden kann. Widerruf (freiwillig bei B2B, gesetzlich bei B2C) ist bis zum Liefertag möglich; es kann eine Bearbeitungsgebühr anfallen. Reklamationen müssen unverzüglich, spätestens innerhalb von 24 Stunden nach Lieferung gemeldet werden.',
    ),

    h2('Eigentumsvorbehalt'),
    p(
      'Die Ware bleibt bis zur vollständigen Bezahlung Eigentum von Sicitalia. Wir dürfen unsere Rechte aus dem Eigentumsvorbehalt jederzeit geltend machen.',
    ),

    h2('Haftung'),
    p(
      'Wir haften für Vorsatz und grobe Fahrlässigkeit. Bei leichter Fahrlässigkeit haften wir nur für wesentliche Vertragspflichten und nur für typische, vorhersehbare Schäden. Haftung für entgangenen Gewinn und Folgeschäden ist ausgeschlossen (ausgenommen B2C).',
    ),

    h2('Datenschutz'),
    p(
      'Personenbezogene Daten werden ausschließlich gemäß unserer Datenschutzerklärung verarbeitet und nur zur Kontaktaufnahme, Vertragsabwicklung und Lieferung genutzt.',
    ),

    h2('Anwendbares Recht und Gerichtsstand'),
    p(
      'Es gilt deutsches Recht (ohne UN-Kaufrecht). Gerichtsstand für Unternehmer: Duisburg. Für Verbraucher gelten die gesetzlichen Regelungen.',
    ),

    h2('Salvatorische Klausel'),
    p(
      'Sollte eine Klausel unwirksam sein, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt. Die unwirksame Klausel wird durch eine rechtlich wirksame ersetzt, die dem wirtschaftlichen Zweck am nächsten kommt.',
    ),

    h2('Hinweis auf der gesamten Rechnungskette'),
    p('Es gelten ausschließlich die aktuellen AGB sowie diese Ergänzungen.'),
    p(
      'Unsere AGB gelten automatisch auch für zukünftige Geschäfte. Abweichende Bedingungen des Kunden gelten nur bei schriftlicher Zustimmung.',
    ),
    p(
      'Wir dürfen Forderungen aus Verträgen abtreten. Es gilt ausschließlich deutsches Recht. Gerichtsstand nach unserer Wahl: Firmensitz oder Frankfurt am Main.',
    ),
    p('Bei Zahlungsverzug werden alle offenen Forderungen sofort fällig.'),
    p(
      'Wir sind berechtigt, unser Eigentumsvorbehalt-Recht ohne vorherige Rücktrittserklärung auszuüben.',
    ),
    p('Alle Zahlungen sind ausschließlich an folgende Bankverbindung zu leisten:'),
    p('AKTIVBANK AG\nHerriotstraße 1\n60528 Frankfurt am Main'),
    p('Dorthin haben wir unsere gegenwärtigen und künftigen Forderungen abgetreten.'),
    p(
      'Aufrechnung durch den Kunden ist ausgeschlossen, außer bei unbestrittenen oder rechtskräftig festgestellten Forderungen.',
    ),
    p('Duisburg, 01.12.2025'),
  ],
};

export const TDB: LegalDoc = {
  title: 'Technische Datenblätter (TDB) erhalten',
  blocks: [
    h2('Deine Pflicht, unser Service'),
    p(
      'Als Gastronom bist du gesetzlich verpflichtet, technische Datenblätter (TDB) vor Ort bereitzuhalten. Diese Dokumente werden bei Kontrollen durch Lebensmittelüberwachung, Gesundheitsamt oder Berufsgenossenschaft verlangt und schützen dich im Falle von Rückfragen oder Haftungsthemen.',
    ),

    h2('Warum das wichtig ist'),
    p('Technische Datenblätter enthalten alle relevanten Informationen zu:'),
    ul([
      'Inhaltsstoffen und Allergenen',
      'Zusatz- und Konservierungsstoffen',
      'Nährwertangaben',
      'Lager- und Verarbeitungshinweisen',
      'Kennzeichnungspflichten (LMIV, LMHV)',
    ]),
    p('So kannst du jederzeit nachweisen, dass du alle gesetzlichen Anforderungen erfüllst.'),

    h2('Wir machen es dir einfach'),
    p(
      'Für alle Produkte, die du bei uns kaufst, stellen wir dir die passenden technischen und/oder Sicherheitsdatenblätter kostenfrei zur Verfügung. Du kannst sie jederzeit bei uns anfordern – schnell und unkompliziert:',
    ),
    {
      type: 'links',
      links: [
        { label: 'E-Mail', text: 'sales@sicitalia.eu', href: 'mailto:sales@sicitalia.eu' },
        { label: 'WhatsApp', text: '+49 1590 5730 547', href: 'https://wa.me/4915905730547' },
        { label: 'Telefon', text: '0800 76225 48 (= 0800 SNACK IT)', href: 'tel:+498007622548' },
      ],
    },

    h2('Unser Tipp'),
    p(
      'Bewahre die Datenblätter digital oder ausgedruckt im Betrieb auf. So hast du sie bei jeder Kontrolle direkt griffbereit – und bist immer auf der sicheren Seite.',
    ),
  ],
};

/** Zuordnung über `data.doc` in den Routen. */
export const LEGAL_DOCS: Record<string, LegalDoc> = {
  impressum: {
    title: 'Impressum',
    blocks: [
      h2('Anbieter'),
      p('Sicitalia\nInhaber: Carmelo Marotta\nBeckerfelderstraße 96\n47269 Duisburg\nDeutschland'),
      h2('Kontakt'),
      { type: 'links', links: [
        { label: 'E-Mail', text: 'info@sicitalia.eu', href: 'mailto:info@sicitalia.eu' },
        { label: 'Telefon', text: '+49 178 357 2191', href: 'tel:+491783572191' },
      ] },
      h2('Umsatzsteuer-Identifikationsnummer'),
      p('DE254\u00a0217\u00a0036'),
    ],
  },
  datenschutz: DATENSCHUTZ,
  agb: AGB,
  tdb: TDB,
};

export const LEGAL_DOCS_IT: Record<string, LegalDoc> = {
  impressum: {
    title: 'Note legali',
    blocks: [
      h2('Fornitore'),
      p('Sicitalia\nTitolare: Carmelo Marotta\nBeckerfelderstraße 96\n47269 Duisburg\nGermania'),
      h2('Contatti'),
      { type: 'links', links: [
        { label: 'E-mail', text: 'info@sicitalia.eu', href: 'mailto:info@sicitalia.eu' },
        { label: 'Telefono', text: '+49 178 357 2191', href: 'tel:+491783572191' },
      ] },
      h2('Numero di identificazione IVA'),
      p('DE254\u00a0217\u00a0036'),
    ],
  },
  datenschutz: {
    title: 'Informativa sulla privacy',
    blocks: [
      h2('Titolare del trattamento'),
      p('Il titolare del trattamento dei dati personali su questo sito web è:'),
      p(
        'Sicitalia – Carmelo Marotta\nBeckerfelder Straße 96\n47269 Duisburg\nGermania\n\nE-mail: info@sicitalia.eu\nTelefono: 0049-203-738 718 15',
      ),

      h2('Informazioni generali'),
      p(
        'Trattiamo i dati personali solo nella misura necessaria a rendere disponibile questo sito web, gestire le richieste, svolgere attività precontrattuali o contrattuali oppure tutelare legittimi interessi.',
      ),
      p(
        'Per dati personali si intendono tutte le informazioni che consentono di identificare una persona direttamente o indirettamente, ad esempio nome, indirizzo e-mail, numero di telefono, indirizzo IP o dati forniti tramite i moduli di contatto.',
      ),

      h2('Visita del sito web, hosting e file di log del server'),
      p(
        'Quando visitate il nostro sito web vengono trattati i dati tecnicamente necessari per visualizzarlo, garantirne il funzionamento stabile e proteggerlo da usi impropri. Tra questi possono rientrare in particolare:',
      ),
      p(
        'indirizzo IP, data e ora dell’accesso, pagine visitate, browser utilizzato, sistema operativo, URL di provenienza (referrer) e dati tecnici di log del server.',
      ),
      p(
        'Il nostro sito web è ospitato da united-domains AG (Starnberg, Germania). I dati personali possono essere trattati sui server di united-domains o da fornitori di servizi incaricati da united-domains. Il trattamento è finalizzato alla messa a disposizione tecnica, alla sicurezza e alla gestione del sito web.',
      ),
      p(
        'La base giuridica è l’art. 6, par. 1, lett. f del GDPR. Il nostro legittimo interesse consiste nel garantire il funzionamento sicuro ed efficiente del sito web.',
      ),

      h2('Contatti'),
      p(
        'Se ci contattate tramite un modulo, per e-mail o per telefono, trattiamo i dati che ci trasmettete, ad esempio nome, azienda, indirizzo e-mail, numero di telefono, testo del messaggio ed eventualmente altre informazioni sulla vostra attività.',
      ),
      p(
        'Utilizziamo tali dati esclusivamente per gestire la vostra richiesta, comunicare con voi ed eventualmente preparare o avviare un rapporto commerciale.',
      ),
      p(
        'La base giuridica è l’art. 6, par. 1, lett. b del GDPR quando la richiesta riguarda un contratto o misure precontrattuali. In tutti gli altri casi, il trattamento si basa sull’art. 6, par. 1, lett. f del GDPR.',
      ),

      h2('Interesse alla collaborazione e alla fornitura'),
      p(
        'Se tramite il nostro sito web manifestate interesse a collaborare con noi o a ricevere forniture, trattiamo i dati aziendali e di contatto che avete indicato. Possono rientrare in particolare:',
      ),
      p(
        'nome, azienda, tipo di attività, indirizzo, numero di telefono, indirizzo e-mail, referente, dati rilevanti ai fini fiscali e informazioni sull’assortimento, sulla zona di consegna o sui prodotti di interesse.',
      ),
      p(
        'Il trattamento è effettuato per valutare e gestire la richiesta, creare un profilo cliente, preparare un possibile rapporto commerciale e organizzare internamente le attività di vendita.',
      ),
      p('La base giuridica è l’art. 6, par. 1, lett. b del GDPR.'),

      h2('Account cliente e area clienti'),
      p(
        'Se richiedete un account cliente tramite il nostro sito web, trattiamo i dati indicati in tale occasione: nome, qualifica, azienda, tipo di attività, forma societaria, indirizzo commerciale, di consegna e di fatturazione, indirizzi e-mail, numeri di telefono, modalità di contatto preferite, partita IVA o codice fiscale, data di inizio delle consegne desiderata, prodotti di interesse e password scelta da voi.',
      ),
      p(
        'La password non viene memorizzata in chiaro, ma esclusivamente sotto forma di hash protetto mediante una procedura aggiornata. Non possiamo visualizzarla. L’account viene attivato solo dopo una nostra verifica; vi informeremo dell’attivazione via e-mail all’indirizzo indicato.',
      ),
      p(
        'Dopo aver effettuato l’accesso all’area clienti, impostiamo un cookie di sessione tecnicamente necessario per mantenere attiva la vostra autenticazione. Il cookie viene eliminato quando uscite dall’account o chiudete il browser, oppure scade dopo un periodo prolungato di inattività. Per prevenire gli usi impropri (ad es. tentativi di accesso automatizzati), conserviamo inoltre per un breve periodo un identificativo non reversibile del vostro indirizzo IP insieme all’ora della richiesta.',
      ),
      p(
        'Le finalità del trattamento sono la creazione dell’account cliente, la verifica della qualifica di cliente professionale, la messa a disposizione dell’area clienti (ad es. listini prezzi) e la gestione del rapporto commerciale. La base giuridica è l’art. 6, par. 1, lett. b del GDPR; per la prevenzione degli usi impropri, è l’art. 6, par. 1, lett. f del GDPR. I dati vengono conservati per tutta la durata dell’account; su vostra richiesta elimineremo l’account, salvo che sussistano obblighi di conservazione previsti dalla legge.',
      ),

      h2('Download e cataloghi'),
      p(
        'Quando scaricate o richiedete cataloghi, presentazioni o informazioni sui prodotti dal nostro sito web, possono essere trattati dati tecnici relativi all’accesso. Se il download è associato a un modulo, trattiamo anche i dati di contatto inseriti nel modulo.',
      ),
      p(
        'Il trattamento è finalizzato a fornire le informazioni richieste e, se necessario, a gestire la vostra richiesta.',
      ),

      h2('WhatsApp e servizi di messaggistica'),
      p(
        'Sul nostro sito web possiamo offrire la possibilità di contattarci tramite WhatsApp, servizi di messaggistica o canali di comunicazione digitale analoghi.',
      ),
      p(
        'Se ci contattate tramite uno di questi canali, trattiamo i dati che ci trasmettete. Si tratta in particolare di nome, numero di telefono, contenuto dei messaggi, indicazioni temporali ed eventualmente altri dati forniti volontariamente.',
      ),
      p(
        'Per gestire e organizzare queste comunicazioni possiamo avvalerci di fornitori di servizi tecnici per la messaggistica, la posta elettronica e la gestione delle comunicazioni. Tali fornitori trattano i dati personali esclusivamente per nostro conto e secondo le nostre istruzioni.',
      ),
      p(
        'Il trattamento è finalizzato a gestire la vostra richiesta, comunicare con i clienti, ricevere ordini, fornire consulenza e svolgere attività precontrattuali o contrattuali.',
      ),
      p(
        'La base giuridica è l’art. 6, par. 1, lett. b del GDPR quando la comunicazione è finalizzata all’avvio o all’esecuzione di un contratto. Negli altri casi, il trattamento si basa sull’art. 6, par. 1, lett. f del GDPR. Il nostro legittimo interesse consiste nel garantire comunicazioni efficienti, orientate al cliente e tracciabili.',
      ),
      p(
        'Tenete presente che, quando utilizzate servizi di messaggistica esterni, il rispettivo fornitore può trattare a sua volta i dati. Utilizzate questo canale di comunicazione solo se acconsentite a tale trattamento. In alternativa, potete contattarci in qualsiasi momento per e-mail o telefono.',
      ),

      h2('Contenuti incorporati (YouTube)'),
      p(
        'Il nostro sito web può contenere contenuti incorporati di fornitori terzi, ad esempio video di YouTube. Quando accedete a tali contenuti, i dati possono essere trasmessi al rispettivo fornitore terzo, in particolare l’indirizzo IP, le informazioni sul dispositivo e i dati di utilizzo.',
      ),
      p(
        'Ove possibile, utilizziamo integrazioni rispettose della privacy oppure attiviamo i contenuti solo dopo aver ricevuto il vostro consenso.',
      ),
      p(
        'Se il servizio non è tecnicamente necessario, la base giuridica è il vostro consenso ai sensi dell’art. 6, par. 1, lett. a del GDPR.',
      ),

      h2('Caratteri tipografici'),
      p(
        'I caratteri tipografici utilizzati su questo sito web sono integrati localmente. Non vengono trasmessi dati a fornitori esterni.',
      ),

      h2('Cookie e tecnologie analoghe'),
      p(
        'Il nostro sito web può utilizzare cookie e tecnologie analoghe. I cookie sono piccoli file memorizzati sul vostro dispositivo.',
      ),
      p(
        'Distinguiamo tra cookie tecnicamente necessari e cookie facoltativi. I cookie tecnicamente necessari sono indispensabili per il funzionamento del sito web. Utilizziamo cookie facoltativi, ad esempio per analisi, marketing o contenuti incorporati, solo con il vostro consenso.',
      ),
      p(
        'Potete modificare o revocare le vostre impostazioni relative ai cookie tramite il banner dei cookie o le impostazioni sulla privacy del sito web. Alla prima visita vi chiediamo di esprimere la vostra scelta tramite un banner; potete modificarla in qualsiasi momento tramite il link «Impostazioni dei cookie» nel piè di pagina.',
      ),

      h2('Destinatari dei dati'),
      p(
        'I dati personali vengono comunicati a terzi solo quando ciò è necessario per gestire la vostra richiesta, adempiere un contratto, fornire tecnicamente il sito web, rispettare obblighi di legge o tutelare legittimi interessi.',
      ),
      p('I destinatari possono includere in particolare:'),
      p(
        'united-domains AG in qualità di fornitore di hosting, fornitori di servizi IT e hosting, fornitori di servizi di comunicazione, Superchat, consulenti fiscali, fornitori di servizi di pagamento o logistica e autorità, qualora sussista un obbligo di legge.',
      ),

      h2('Periodo di conservazione'),
      p(
        'Conserviamo i dati personali solo per il tempo necessario alla relativa finalità. Successivamente, i dati vengono cancellati, salvo che sussistano obblighi di conservazione previsti dalla legge.',
      ),
      p(
        'I documenti commerciali e fiscali possono essere conservati più a lungo in adempimento agli obblighi di conservazione previsti dalla legge.',
      ),

      h2('I vostri diritti'),
      p('Ai sensi del GDPR, avete i seguenti diritti:'),
      p(
        'diritto di accesso, rettifica, cancellazione, limitazione del trattamento e portabilità dei dati, diritto di revocare i consensi prestati e diritto di opporvi a determinati trattamenti.',
      ),
      p('Per esercitare i vostri diritti, potete contattarci in qualsiasi momento.'),

      h2('Diritto di reclamo'),
      p(
        'Avete il diritto di proporre reclamo a un’autorità di controllo per la protezione dei dati se ritenete che il trattamento dei vostri dati personali violi la normativa in materia di protezione dei dati.',
      ),
      p(
        'Può essere competente, in particolare, l’autorità di controllo per la protezione dei dati del luogo di residenza, del luogo di lavoro o della sede della nostra azienda.',
      ),

      h2('Data di aggiornamento e modifiche'),
      p('La presente informativa sulla privacy è in vigore da: novembre 2026'),
      p(
        'Ci riserviamo il diritto di modificare la presente informativa sulla privacy qualora cambino i requisiti di legge, le funzionalità tecniche o i fornitori di servizi utilizzati.',
      ),
    ],
  },
  agb: {
    title: 'Condizioni generali di contratto',
    blocks: [
      p('Sicitalia – titolare Carmelo Marotta\nBeckerfelderstr. 96 – 47269 Duisburg\nAggiornate a: dicembre 2025'),

      h2('Ambito di applicazione'),
      p(
        'Le presenti Condizioni generali di contratto si applicano a tutti i contratti di vendita e fornitura di merci da parte di Sicitalia, indipendentemente dal canale di vendita (agente esterno, personale interno, e-mail, telefono, ordine scritto, ritiro di persona o richiesta tramite il sito web). Le nostre offerte sono rivolte prevalentemente a clienti professionali (B2B). Sono possibili ordini da parte di consumatori (§ 13 BGB), ai quali si applicano le disposizioni di legge a tutela dei consumatori. Eventuali condizioni difformi si applicano solo se confermate per iscritto.',
      ),

      h2('Conclusione del contratto'),
      p(
        'Il contratto si conclude solo dopo che abbiamo esaminato una richiesta e trasmesso un’offerta vincolante o una conferma d’ordine. Il sito web non consente acquisti diretti; serve esclusivamente a fornire informazioni e a consentire di richiedere un’offerta o un appuntamento. Tutte le informazioni, le fotografie e i prezzi sono indicativi e non vincolanti.',
      ),

      h2('Prezzi'),
      p(
        'Tutti i prezzi si intendono al netto dell’IVA prevista dalla legge, salvo che si tratti di una transazione B2C. Le quantità minime d’ordine variano in base alla zona di consegna e al tipo di merce e saranno comunicate dal personale interno o dagli agenti esterni. Ci riserviamo il diritto di modificare i prezzi e di correggere eventuali errori.',
      ),

      h2('Pagamento'),
      p(
        'Se concordato, i pagamenti vengono effettuati in anticipo, tramite fattura o PayPal. Le fatture devono essere saldate entro i termini indicati. In caso di ritardo nel pagamento si applicano gli interessi moratori previsti dalla legge; le ulteriori consegne possono essere sospese.',
      ),

      h2('Consegna e passaggio del rischio'),
      p(
        'Le consegne vengono effettuate all’interno della Germania; le consegne nei Paesi limitrofi sono possibili solo previo accordo. I prodotti surgelati vengono consegnati con mezzi propri, mentre per i prodotti secchi possono essere utilizzati anche fornitori di servizi (DHL ecc.). Il rischio passa:',
      ),
      ul(['B2B: al momento dell’uscita della merce dal nostro magazzino', 'B2C: solo al momento della consegna al consumatore']),
      p('I tempi di consegna sono indicativi, salvo espressa garanzia.'),

      h2('Resi, recesso e reclami'),
      p(
        'I resi sono possibili solo per confezioni sigillate, se è possibile dimostrare il mantenimento della catena del freddo. Il diritto di recesso (volontario per i rapporti B2B e previsto dalla legge per i rapporti B2C) può essere esercitato fino al giorno della consegna; può essere applicata una commissione di gestione. I reclami devono essere comunicati immediatamente e, al più tardi, entro 24 ore dalla consegna.',
      ),

      h2('Riserva di proprietà'),
      p(
        'La merce rimane di proprietà di Sicitalia fino al pagamento integrale. Possiamo far valere in qualsiasi momento i nostri diritti derivanti dalla riserva di proprietà.',
      ),

      h2('Responsabilità'),
      p(
        'Rispondiamo in caso di dolo e colpa grave. In caso di colpa lieve, rispondiamo solo per la violazione di obblighi contrattuali essenziali e limitatamente ai danni tipici e prevedibili. È esclusa la responsabilità per lucro cessante e danni consequenziali (salvo nei rapporti B2C).',
      ),

      h2('Protezione dei dati'),
      p(
        'I dati personali sono trattati esclusivamente in conformità alla nostra informativa sulla privacy e utilizzati solo per i contatti, la gestione dei contratti e le consegne.',
      ),

      h2('Legge applicabile e foro competente'),
      p(
        'Si applica il diritto tedesco (con esclusione della Convenzione delle Nazioni Unite sui contratti di vendita internazionale di merci). Per gli imprenditori, il foro competente è Duisburg. Per i consumatori si applicano le disposizioni di legge.',
      ),

      h2('Clausola di salvaguardia'),
      p(
        'Qualora una clausola sia inefficace, ciò non pregiudica la validità delle restanti disposizioni. La clausola inefficace sarà sostituita da una disposizione giuridicamente valida che si avvicini il più possibile alla finalità economica perseguita.',
      ),

      h2('Nota applicabile all’intera catena di fatturazione'),
      p('Si applicano esclusivamente le Condizioni generali di contratto vigenti e le presenti integrazioni.'),
      p(
        'Le nostre Condizioni generali di contratto si applicano automaticamente anche alle operazioni future. Le condizioni difformi del cliente si applicano solo previo consenso scritto.',
      ),
      p(
        'Possiamo cedere i crediti derivanti dai contratti. Si applica esclusivamente il diritto tedesco. A nostra scelta, il foro competente è quello della sede aziendale oppure Francoforte sul Meno.',
      ),
      p('In caso di ritardo nel pagamento, tutti i crediti scaduti diventano immediatamente esigibili.'),
      p(
        'Siamo autorizzati a esercitare il diritto di riserva di proprietà senza una preventiva dichiarazione di recesso.',
      ),
      p('Tutti i pagamenti devono essere effettuati esclusivamente sul seguente conto bancario:'),
      p('AKTIVBANK AG\nHerriotstraße 1\n60528 Frankfurt am Main'),
      p('A tale istituto abbiamo ceduto i nostri crediti attuali e futuri.'),
      p(
        'È esclusa la compensazione da parte del cliente, salvo che i crediti siano incontestati o accertati con sentenza passata in giudicato.',
      ),
      p('Duisburg, 01.12.2025'),
    ],
  },
  tdb: {
    title: 'Come ottenere le schede tecniche (TDB)',
    blocks: [
      h2('Un tuo obbligo, un nostro servizio'),
      p(
        'In qualità di operatore della ristorazione, sei tenuto per legge a tenere a disposizione in loco le schede tecniche (TDB). Questi documenti vengono richiesti durante i controlli dell’autorità di vigilanza alimentare, dell’ufficio sanitario o dell’associazione professionale e ti tutelano in caso di richieste di chiarimenti o questioni di responsabilità.',
      ),

      h2('Perché è importante'),
      p('Le schede tecniche contengono tutte le informazioni pertinenti su:'),
      ul([
        'ingredienti e allergeni',
        'additivi e conservanti',
        'valori nutrizionali',
        'indicazioni per la conservazione e la lavorazione',
        'obblighi di etichettatura (LMIV, LMHV)',
      ]),
      p('In questo modo puoi dimostrare in qualsiasi momento di rispettare tutti i requisiti di legge.'),

      h2('Ti semplifichiamo le cose'),
      p(
        'Per tutti i prodotti che acquisti da noi, mettiamo gratuitamente a tua disposizione le relative schede tecniche e/o di sicurezza. Puoi richiedercele in qualsiasi momento, in modo rapido e semplice:',
      ),
      {
        type: 'links',
        links: [
          { label: 'E-mail', text: 'sales@sicitalia.eu', href: 'mailto:sales@sicitalia.eu' },
          { label: 'WhatsApp', text: '+49 1590 5730 547', href: 'https://wa.me/4915905730547' },
          { label: 'Telefono', text: '0800 76225 48 (= 0800 SNACK IT)', href: 'tel:+498007622548' },
        ],
      },

      h2('Il nostro consiglio'),
      p(
        'Conserva le schede tecniche in formato digitale o stampale e tienile presso la tua attività. Così le avrai subito a portata di mano durante ogni controllo e sarai sempre al sicuro.',
      ),
    ],
  },
};
