import type { BaseDictionary } from "./types";

export const de: BaseDictionary = {
  meta: {
    title: "{app} – Kinderspiele, Geschichten & Einschlafgeräusche für iPhone und iPad",
    description:
      "{app} ist eine ruhige, werbefreie Kinder-App für 2- bis 10-Jährige: 14 Denkspiele, 52 vorgelesene Geschichten, Gutenachtgeschichten, Schlaflieder und echte Einschlafgeräusche, eine Fragenecke und ein KI-Geschichtenmacher. Sechs Sprachen, ein gesperrter Kindermodus – und alles bleibt auf Ihrem Gerät.",
  },
  nav: {
    features: "Funktionen",
    games: "Spiele",
    stories: "Geschichten",
    sleep: "Schlafen",
    pro: "Pro",
    privacy: "Sicherheit",
    faq: "FAQ",
    download: "Download",
    comingSoon: "Demnächst",
    language: "Sprache",
    menu: "Menü",
    skip: "Zum Inhalt springen",
  },
  appStore: { small: "Laden im", large: "App Store", soonSmall: "Demnächst im", soonLarge: "App Store" },
  footer: {
    tagline: "Spiele, Geschichten und Einschlafgeräusche für Kinder von 2 bis 10 Jahren, mit Nubbo, dem Wolkenhündchen. Keine Werbung, kein Konto, kein Tracking.",
    product: "Produkt",
    legal: "Rechtliches",
    privacy: "Datenschutzerklärung",
    terms: "Nutzungsbedingungen",
    support: "Support",
    rights: "Alle Rechte vorbehalten.",
    trademarks: "Apple, iPhone, iPad, Face ID, Apple Intelligence und App Store sind Marken der Apple Inc.",
  },
  legal: {
    updated: "Zuletzt aktualisiert: 28. November 2026",
    back: "Zurück zur Startseite",
    privacyTitle: "Datenschutzerklärung",
    privacyIntro:
      "Diese Datenschutzerklärung erläutert, wie die App {app} für iPhone und iPad („{app}“, „die App“), entwickelt von {developer}, mit Informationen umgeht. {app} ist für Kinder von 2 bis 10 Jahren und die Erwachsenen gemacht, die sich um sie kümmern. Kurz gesagt: Alles, was Ihre Kinder betrifft, bleibt auf Ihrem Gerät. Die App hat keine Konten, keine Werbung, keine Analysen und kein Tracking, und der Entwickler betreibt keinen Server. Informationen verlassen das Gerät nur beim Kauf von {app} Pro und wenn ein Erwachsener die optionale natürliche Stimme herunterlädt.",
    privacySections: [
      {
        title: "1. Welche Daten wir erheben",
        paragraphs: [
          "Der Entwickler erhebt oder erhält keinerlei personenbezogene Daten – weder von Kindern noch von Erwachsenen. {app} hat keine Registrierung, keine Benutzerkonten, keine Werbung, keine Analysen und kein Tracking und verwendet keine Werbe-ID.",
          "Was Sie in der App eingeben, bleibt in einer Datenbank auf Ihrem Gerät: Vorname oder Spitzname, Alter und Avatar jedes Kindes, was es gespielt, gelesen und gehört hat, Sticker, Bilder, gespeicherte Geschichten und die Regeln, die Sie festlegen (Tageslimits, Schlafenszeit, welche Welten geöffnet sind). Die Eltern-PIN wird ausschließlich als gesalzener Hash im Schlüsselbund des Geräts gespeichert. Face ID wird von iOS verarbeitet; {app} sieht Ihre Gesichtsdaten nie.",
        ],
      },
      {
        title: "2. Datenschutz für Kinder",
        paragraphs: [
          "{app} ist im App Store in der Kategorie „Kinder“ eingeordnet. Kinder können nichts kaufen, keine Links öffnen, keine Einstellungen ändern und den Kindermodus nicht verlassen: All das befindet sich im Elternbereich, geschützt durch Face ID oder die Eltern-PIN. Im Kinderbereich gibt es keine Chats, kein Teilen, keine sozialen Funktionen und keine Links aus der App heraus.",
          "Da wir keine personenbezogenen Daten von Kindern erheben, gibt es nichts, was wir weitergeben, verkaufen oder löschen könnten. Eltern können ein Kind mitsamt seinem gesamten Fortschritt jederzeit im Elternbereich entfernen.",
        ],
      },
      {
        title: "3. Apple Intelligence",
        paragraphs: [
          "Auf Geräten mit Apple Intelligence können neue Geschichten im Geschichtenmacher und Antworten bei „Warum, {app}?“ vom On-Device-Modell von Apple geschrieben werden. Die Auswahl und die Fragen des Kindes werden auf dem Gerät verarbeitet und weder an den Entwickler noch an sonst jemanden gesendet. Das freie Eintippen von Fragen ist ausgeschaltet, solange ein Erwachsener es nicht einschaltet. Alles, was das Modell schreibt, durchläuft auf dem Gerät einen Kinderschutzfilter; auf anderen Geräten nutzt die App ihr eigenes Offline-Geschichtenbuch.",
        ],
      },
      {
        title: "4. Natürliche Stimme",
        paragraphs: [
          "{app} kann mit den integrierten Stimmen des iPhone oder mit einer optionalen natürlichen Stimme vorlesen. Lädt ein Erwachsener die natürliche Stimme herunter, lädt die App eine öffentliche Stimmmodell-Datei von GitHub (github.com) herunter, wo das Projekt k2-fsa/sherpa-onnx sie veröffentlicht. Mit dieser Anfrage wird nichts über Sie oder Ihre Kinder übermittelt; wie bei jedem Download kann GitHub Ihre IP-Adresse sehen. Die Stimme wird auf Ihrem Gerät erzeugt.",
        ],
      },
      {
        title: "5. Käufe und RevenueCat",
        paragraphs: [
          "{app} Pro wird als In-App-Kauf angeboten: als sich automatisch verlängerndes Monats- oder Jahresabo oder als einmaliger Kauf auf Lebenszeit. Käufe werden von Apple über Ihren Apple Account abgewickelt; der Entwickler erhält Ihre Zahlungsdaten nie.",
          "Um zu erkennen, ob Pro aktiv ist, nutzt die App RevenueCat, einen Kaufdienst eines Drittanbieters. RevenueCat erhält Kauf- und Transaktionsinformationen sowie eine anonyme App-Benutzer-ID. RevenueCat erhält keine Namen, keine Altersangaben, keine Informationen darüber, was Ihre Kinder in der App tun, und auch sonst nichts, was Sie eingeben, und wird nicht für Werbung oder Tracking verwendet. Datenschutzerklärung von RevenueCat: https://www.revenuecat.com/privacy",
          "Die Gratis-Versuche in jeder Welt werden auf Ihrem Gerät gezählt.",
        ],
      },
      {
        title: "6. Backups und Löschen von Daten",
        paragraphs: [
          "{app} nutzt keine iCloud-Synchronisierung. Wie bei anderen Apps können die Daten in das eigene iCloud- oder Computer-Backup Ihres Geräts aufgenommen werden, sofern Sie diese aktiviert haben; dafür ist Apple zuständig.",
          "Im Elternbereich können Sie ein Kind mit seinem gesamten Fortschritt entfernen, die geladene Stimme entfernen oder alle Daten löschen (alle Kinder, ihren Fortschritt, ihre Geschichten und Bilder sowie die PIN). Wenn Sie die App löschen, wird ebenfalls alles entfernt, was sie auf Ihrem Gerät gespeichert hat. Abos werden in den Einstellungen Ihres Apple Accounts verwaltet und gekündigt.",
        ],
      },
      {
        title: "7. Änderungen und Kontakt",
        paragraphs: ["Wenn sich diese Datenschutzerklärung ändert, aktualisieren wir diese Seite und das oben genannte Datum. Fragen? Schreiben Sie an {email}."],
      },
    ],
    termsTitle: "Nutzungsbedingungen",
    termsIntro:
      "{app} wird Ihnen auf Grundlage des Standard-Endbenutzer-Lizenzvertrags von Apple für lizenzierte Apps (EULA) lizenziert, ergänzt durch die folgenden Bedingungen, einschließlich der Nutzungsbeschränkungen des Modells für die natürliche Stimme.",
    termsSections: [
      {
        title: "1. Lizenz",
        paragraphs: ["Für Ihre Nutzung von {app} gilt der Standard-Endbenutzer-Lizenzvertrag (EULA) von Apple: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"],
      },
      {
        title: "2. {app} Pro, Abos und Käufe",
        paragraphs: [
          "Jede Welt (Spiele, Geschichten, Kreativ, Staunen und Schlafen) lässt sich auf jedem Gerät dreimal kostenlos ausprobieren. {app} Pro schaltet alles frei: alle Spiele und Level, die gesamte Geschichtenbücherei, den Geschichtenmacher sowie alle Schlafklänge und Schlaflieder.",
          "Pro ist als sich automatisch verlängerndes Monats- oder Jahresabo oder als einmaliger Kauf auf Lebenszeit erhältlich. Das Jahresabo kann mit einer kostenlosen Woche beginnen. Der Preis jedes Angebots wird vor dem Kauf in der App angezeigt, und die Zahlung wird bei Ihrer Bestätigung über Ihren Apple Account abgerechnet. Ein nicht genutzter Teil einer kostenlosen Testphase verfällt, wenn Sie ein Abo kaufen.",
          "Abos verlängern sich am Ende jedes Zeitraums automatisch, bis Sie kündigen. Damit Ihnen der nächste Zeitraum nicht berechnet wird, kündigen Sie spätestens 24 Stunden vor dessen Ende in den Einstellungen Ihres Apple Accounts. Durch das Löschen der App wird ein Abo nicht gekündigt. Erstattungen werden von Apple abgewickelt. „Käufe wiederherstellen“ im Elternbereich stellt Pro auf einem Gerät wieder her, das mit demselben Apple Account angemeldet ist.",
        ],
      },
      {
        title: "3. Hinweise für Eltern",
        paragraphs: [
          "{app} ist dafür gedacht, dass Kinder die App nutzen, während ein Erwachsener in der Nähe ist. Erwachsene entscheiden, welche Welten geöffnet sind, wie lange und wann ein Kind spielen darf und ob KI-Funktionen eingeschaltet sind. Antworten und Geschichten sind für Kinder geschrieben und vereinfacht; sie stellen keine medizinische, sicherheitsbezogene oder pädagogische Beratung dar. Mit Apple Intelligence erstellte Geschichten und Antworten werden auf dem Gerät erzeugt und gefiltert, können aber dennoch Fehler enthalten.",
        ],
      },
      {
        title: "4. Natürliche Stimme und ihre Lizenz",
        paragraphs: [
          "Die optionale natürliche Stimme wird von einem KI-Modell erzeugt, Supertonic 3 von Supertone Inc., das mit sherpa-onnx auf Ihrem Gerät läuft. Die Stimme ist computergeneriert und keine Aufnahme eines Menschen. Das Modell steht unter der Lizenz BigScience OpenRAIL-M, und Ihre Nutzung des Modells über {app} unterliegt dieser Lizenz, einschließlich ihrer Nutzungsbeschränkungen. Eine vollständige Kopie der Lizenz finden Sie in der App unter Eltern › Info & Datenschutz.",
          "Gemäß diesen Beschränkungen dürfen Sie das Modell oder seine Ausgaben nicht verwenden: auf eine Weise, die gegen geltendes Recht verstößt; um Minderjährige auszubeuten oder ihnen zu schaden oder dies zu versuchen; um nachweislich falsche Informationen zu erzeugen oder zu verbreiten, die anderen schaden sollen; um personenbezogene Informationen zu erzeugen oder zu verbreiten, mit denen einer Person geschadet werden könnte; um andere zu diffamieren, herabzuwürdigen oder zu belästigen; für vollautomatisierte Entscheidungen, die die Rechte einer Person nachteilig beeinträchtigen oder bindende Verpflichtungen begründen; um Menschen aufgrund ihres Sozialverhaltens oder persönlicher Merkmale zu diskriminieren oder ihnen zu schaden; um die Schwächen einer bestimmten Personengruppe aufgrund ihres Alters oder ihrer sozialen, körperlichen oder geistigen Merkmale so auszunutzen, dass Schaden entsteht; um aufgrund gesetzlich geschützter Merkmale zu diskriminieren; um medizinischen Rat zu erteilen oder medizinische Ergebnisse zu interpretieren; oder um Informationen zu erzeugen oder zu verbreiten, die in der Rechtspflege, der Strafverfolgung oder in Einwanderungs- oder Asylverfahren verwendet werden sollen.",
        ],
      },
      {
        title: "5. Inhalte und Quellenangaben",
        paragraphs: [
          "Die Spiele, Nubbos eigene Geschichten und die Staunen-Antworten wurden für {app} geschrieben. Klassische Märchen sind gemeinfreie Geschichten (etwa von den Brüdern Grimm, Hans Christian Andersen, Äsop sowie Volksmärchen aus vielen Ländern), für kleine Kinder neu erzählt und neu illustriert. Die Bilderbücher aus aller Welt stehen unter der freien Lizenz CC BY 4.0 und wurden für {app} bearbeitet und übersetzt; jedes Buch nennt seine Autorinnen und Autoren, Illustratorinnen und Illustratoren sowie die Quelle. Die Naturfilme der Essenszeit verwenden gemeinfreie und frei lizenzierte Fotos, die in der App nachgewiesen sind. Schlaflieder und Lieder sind traditionelle, gemeinfreie Melodien, für die App arrangiert und mit frei lizenzierten gesampelten Instrumenten (GeneralUser GS) gespielt. Naturgeräusche sind Aufnahmen unter der CC0-Gemeinfreiheitserklärung. Alle Nachweise stehen in der App unter Eltern › Info & Datenschutz › Nachweise für Geschichten, Fotos und Musik.",
        ],
      },
      { title: "6. Kontakt", paragraphs: ["Fragen zu diesen Bedingungen: {email}."] },
    ],
  },
  support: {
    title: "Support",
    intro: "Funktioniert etwas nicht, oder haben Sie eine Idee, wie {app} für Ihre Familie noch besser werden kann? Wir freuen uns auf Ihre Nachricht.",
    emailLabel: "Schreiben Sie uns",
    emailHint: "Wenn Sie ein Problem melden, nennen Sie bitte Ihr Gerätemodell, Ihre iOS-Version und die Altersgruppe Ihres Kindes.",
    topics: [
      { title: "Kindermodus verlassen", text: "Tippen Sie oben auf dem Startbildschirm Ihres Kindes auf das Schloss und nutzen Sie Face ID oder Ihre Eltern-PIN. Kinder können den Kindermodus nicht allein verlassen – auch nicht, wenn sie die App schließen oder das Gerät neu starten." },
      { title: "Eltern-PIN vergessen", text: "Nach mehreren falschen Versuchen wartet die App, bevor sie den nächsten zulässt. Wenn Face ID eingerichtet ist, können Sie stattdessen Face ID verwenden und dann unter Eltern › Sicherheit eine neue PIN festlegen." },
      { title: "Mein Kind soll in der App bleiben", text: "Apps können die Home-Geste nicht selbst sperren. Aktivieren Sie in der App „Einstellungen“ › „Bedienungshilfen“ den „Geführten Zugriff“ und drücken Sie dann in {app} dreimal die Seitentaste. Unter Eltern › Sicherheit finden Sie die einzelnen Schritte." },
      { title: "Ein weiteres Kind hinzufügen", text: "Öffnen Sie „Eltern“ und fügen Sie ein Kind mit Namen und Alter hinzu. {app} wählt Spiele, Geschichten und Schwierigkeit passend zum Alter jedes Kindes." },
      { title: "Zeitlimits und Schlafenszeit", text: "Legen Sie unter Eltern › Ihr Kind › Regeln für jedes Kind ein Tageslimit und eine Schlafenszeit fest. Wenn die Zeit um ist, verabschiedet sich Nubbo freundlich, und die Welten bleiben bis morgen geschlossen – oder bis Sie sie freischalten." },
      { title: "Die natürliche Stimme", text: "Laden Sie sie einmalig unter Eltern › Einstellungen › Nubbos Stimme herunter. Danach funktioniert sie offline. Bis sie geladen ist, liest {app} mit der Stimme des Geräts vor." },
      { title: "Geschichtenmacher ohne Apple Intelligence", text: "Auf Geräten ohne Apple Intelligence oder in einer Sprache, die Apple Intelligence noch nicht unterstützt, baut der Geschichtenmacher Geschichten aus Nubbos handgeschriebenem Offline-Geschichtenbuch." },
      { title: "Klänge spielen weiter", text: "Schlafklänge und Schlaflieder laufen weiter, wenn der Bildschirm gesperrt ist. Stellen Sie in der Welt „Schlafen“ einen Schlaf-Timer ein, damit sie von selbst ausklingen." },
      { title: "Käufe wiederherstellen", text: "Tippen Sie unter Eltern › {app} Pro auf „Käufe wiederherstellen“, während Sie mit dem Apple Account angemeldet sind, mit dem Sie Pro gekauft haben." },
      { title: "Abo verwalten oder kündigen", text: "Öffnen Sie die App „Einstellungen“ › Ihr Name › „Abonnements“. Durch das Löschen der App wird ein Abo nicht gekündigt. Für Erstattungen wenden Sie sich bitte an Apple." },
    ],
  },
};
