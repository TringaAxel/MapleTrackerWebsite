(() => {
  const shared = {
    en: {
      "skip": "Skip to content",
      "nav.label": "Primary navigation",
      "nav.home": "Maple Tracker home",
      "nav.how": "How it works",
      "nav.features": "Features",
      "nav.privacy": "Privacy",
      "nav.faq": "FAQ",
      "nav.cta": "Get the app",
      "language.label": "Language",
      "footer.tagline": "Independent presence tracking for Canadian citizenship, on iPhone and Android.",
      "footer.appTitle": "Get the app",
      "footer.infoTitle": "Information",
      "footer.privacy": "Privacy policy",
      "footer.terms": "Terms of service",
      "footer.disclaimer": "Maple Tracker is not affiliated with Immigration, Refugees and Citizenship Canada or the Government of Canada.",
      "footer.made": "Made in Canada"
    },
    fr: {
      "skip": "Aller au contenu",
      "nav.label": "Navigation principale",
      "nav.home": "Accueil de Maple Tracker",
      "nav.how": "Fonctionnement",
      "nav.features": "Fonctionnalités",
      "nav.privacy": "Confidentialité",
      "nav.faq": "FAQ",
      "nav.cta": "Télécharger",
      "language.label": "Langue",
      "footer.tagline": "Suivi indépendant de la présence physique pour la citoyenneté canadienne, sur iPhone et Android.",
      "footer.appTitle": "Télécharger",
      "footer.infoTitle": "Information",
      "footer.privacy": "Politique de confidentialité",
      "footer.terms": "Conditions d’utilisation",
      "footer.disclaimer": "Maple Tracker n’est affilié ni à Immigration, Réfugiés et Citoyenneté Canada ni au gouvernement du Canada.",
      "footer.made": "Fait au Canada"
    }
  };

  const pages = {
    home: {
      en: {
        "meta.title": "Maple Tracker",
        "meta.description": "Maple Tracker counts your days of physical presence in Canada, keeps your travel history in order and helps you prepare for the citizenship test. For iPhone and Android.",
        "hero.new": "New",
        "hero.announce": "Now available on Android",
        "hero.lead": "Track your physical presence, keep every trip organized, and see your path to Canadian citizenship in one calm, private place.",
        "hero.fine": "No account required · iOS 18.6 or later · Android 9 or later",
        "store.appleSmall": "Download on the",
        "store.appleLabel": "Download Maple Tracker on the App Store",
        "store.googleSmall": "Get it on",
        "store.googleLabel": "Get Maple Tracker on Google Play",
        "facts.label": "At a glance",
        "facts.oneTitle": "1,095 days",
        "facts.oneBody": "The presence goal, recalculated every day",
        "facts.twoTitle": "170 questions",
        "facts.twoBody": "To practise for the citizenship test",
        "facts.threeTitle": "14 languages",
        "facts.threeBody": "Including English and French",
        "facts.fourTitle": "No account",
        "facts.fourBody": "Your records stay on your phone",
        "how.lead": "To apply for citizenship, you need 1,095 days of physical presence in Canada during the five years before you apply. Maple Tracker estimates your total from your dates and trips.",
        "how.exampleTag": "Example",
        "how.exampleCase": "Permanent resident for 2 years, in Canada for 3 years before that, 60 days abroad.",
        "how.timelineLabel": "Five-year timeline: three years in Canada before permanent residence, then two years as a permanent resident with two trips abroad",
        "how.axisStart": "5 years ago",
        "how.axisPr": "PR date",
        "how.axisEnd": "Today",
        "how.legendPre": "Before PR: each day counts as half",
        "how.legendPr": "As a permanent resident: each day counts",
        "how.legendAway": "Outside Canada: not counted",
        "how.tallyPr": "Days in Canada as a permanent resident (730 − 60)",
        "how.tallyPre": "Credit for time before PR (half of 1,095, capped at 365)",
        "how.tallyTotal": "Total",
        "how.tallyValue": "1,035 <small>of 1,095</small>",
        "how.status": "60 days to go",
        "how.ruleOneTitle": "1,095 days in five years",
        "how.ruleOneBody": "Only the five years before your application count toward the total.",
        "how.ruleTwoTitle": "Time before PR counts half",
        "how.ruleTwoBody": "Each day spent in Canada as a temporary resident or protected person counts as half a day, up to 365 days.",
        "how.ruleThreeTitle": "Travel days count as present",
        "how.ruleThreeBody": "The day you leave and the day you return are both counted as days in Canada.",
        "how.note": "Maple Tracker provides an estimate and does not determine your eligibility. Check your dates against the <a href=\"https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-citizenship.html\">official IRCC guidance</a> before you apply.",
        "features.lead": "Maple Tracker turns dates, trips, and residency rules into a dashboard you can understand at a glance.",
        "features.dashTitle": "Your path, calculated daily.",
        "features.dashBody": "Days present, days outside Canada, days remaining and a projected date, without rebuilding a spreadsheet.",
        "features.tripsTitle": "Trips that stay organized.",
        "features.tripsBody": "Add a trip in a few seconds, with notes if you need them. Optional automatic detection records when you leave Canada and when you return.",
        "features.quizTitle": "Study when you have a minute.",
        "features.quizBody": "170 questions across six themes, with content for your province. Each answer comes with an explanation.",
        "features.reportTitle": "A record you can take with you.",
        "features.reportBody": "Export your presence summary and travel history as a PDF, in English and French, and share it from your phone.",
        "ui.tripOneDates": "Jul 3 – Jul 29, 2026",
        "ui.tripOneDays": "−25 days",
        "ui.tripTwoName": "Japan",
        "ui.tripTwoDates": "Jan 5 – Feb 10, 2026",
        "ui.tripTwoDays": "−35 days",
        "ui.tripAuto": "Detected automatically",
        "ui.quizTheme": "Politics",
        "ui.quizQuestion": "How many electoral districts are there in Canada?",
        "ui.quizWhy": "Canada is divided into 343 electoral districts, also called ridings or constituencies.",
        "ui.reportTitle": "Presence report",
        "ui.reportCredit": "Credit before PR",
        "ui.reportTrips": "Trips",
        "extras.widgetTitle": "On your home screen.",
        "extras.widgetBody": "A widget shows your count without opening the app.",
        "extras.langTitle": "In 14 languages.",
        "extras.langBody": "Study for the test in the language you are most comfortable with.",
        "extras.themeTitle": "Light or dark.",
        "extras.themeBody": "Follow your system setting or choose your own.",
        "download.lead": "The same tracking, trips, quiz and reports on both platforms.",
        "download.iosReq": "Requires iOS 18.6 or later",
        "download.iosOne": "Optional sync through your private iCloud account",
        "download.iosTwo": "Restore your records on a new iPhone",
        "download.iosThree": "Home screen widget",
        "download.androidReq": "Requires Android 9 or later",
        "download.androidOne": "Records stored on your device",
        "download.androidTwo": "Back up and restore with a file you control",
        "download.androidThree": "Home screen widget",
        "privacy.lead": "Maple Tracker works without an account and does not operate a server that receives your trips or your location. Backups and usage statistics are optional, and your data is never used for advertising.",
        "privacy.link": "Read the privacy policy",
        "faq.oneQuestion": "Is Maple Tracker an official IRCC app?",
        "faq.oneAnswer": "No. Maple Tracker is an independent personal tracking tool and is not affiliated with the Government of Canada. Always verify your eligibility and dates with IRCC before applying.",
        "faq.twoQuestion": "Does Maple Tracker tell me when I can apply?",
        "faq.twoAnswer": "It shows an estimate of your physical presence and a projected date. It does not assess the other citizenship requirements, so check the official IRCC guidance before you apply.",
        "faq.threeQuestion": "Is Maple Tracker available on Android?",
        "faq.threeAnswer": "Yes. Maple Tracker is on Google Play for Android 9 and later, and on the App Store for iPhone.",
        "faq.fourQuestion": "Does automatic trip detection send my location to a server?",
        "faq.fourAnswer": "No. Maple Tracker does not operate a server that receives your location. Your phone works out which country you are in; on Android, the system service that does this may use the network. On iPhone, location samples stay on the device unless you turn on both iCloud Sync and Location History Sync.",
        "faq.fiveQuestion": "Do I need to create an account?",
        "faq.fiveAnswer": "No. You can begin tracking without providing a name, email address or immigration documents.",
        "faq.sixQuestion": "Can I export my information?",
        "faq.sixAnswer": "Yes. Maple Tracker generates a PDF summary of your residency timeline, your trips and your current count, in English and French.",
        "closing.body": "A clearer view of your path to Canadian citizenship, on iPhone and Android.",
        "hero.title": "Know exactly<br><em>where you stand.</em>",
        "hero.statusLabel": "Citizenship status",
        "hero.status": "Eligibility reached",
        "hero.tripSub": "25 days away",
        "hero.quizLabel": "Citizenship quiz",
        "features.eyebrow": "The whole picture",
        "features.title": "Less counting.<br><em>More confidence.</em>",
        "ui.complete": "complete",
        "ui.present": "Days present",
        "ui.presentValue": "1,035",
        "ui.away": "Days outside Canada",
        "ui.remaining": "Days remaining",
        "ui.reportTotal": "1,035 days present",
        "ui.widgetLabel": "days present",
        "how.eyebrow": "The 1,095-day rule",
        "how.title": "Your count,<br><em>made clear.</em>",
        "download.eyebrow": "Two platforms",
        "download.title": "On iPhone.<br><em>And now on Android.</em>",
        "privacy.eyebrow": "Privacy by default",
        "privacy.title": "Your travel story<br><em>belongs to you.</em>",
        "privacy.chipOne": "No account",
        "privacy.chipTwo": "On your device",
        "privacy.chipThree": "Optional backup",
        "privacy.chipFour": "No advertising",
        "faq.eyebrow": "Good to know",
        "faq.title": "Questions,<br><em>answered clearly.</em>",
        "closing.title": "Make every day<br><em>count.</em>"
      },
      fr: {
        "meta.title": "Maple Tracker",
        "meta.description": "Maple Tracker compte vos jours de présence physique au Canada, garde votre historique de voyages en ordre et vous aide à préparer l’examen de citoyenneté. Pour iPhone et Android.",
        "hero.new": "Nouveau",
        "hero.announce": "Maintenant offert sur Android",
        "hero.lead": "Suivez votre présence physique, gardez chaque voyage bien organisé et visualisez votre parcours vers la citoyenneté canadienne dans un seul endroit calme et privé.",
        "hero.fine": "Aucun compte requis · iOS 18.6 ou version ultérieure · Android 9 ou version ultérieure",
        "store.appleSmall": "Télécharger dans l’",
        "store.appleLabel": "Télécharger Maple Tracker dans l’App Store",
        "store.googleSmall": "Disponible sur",
        "store.googleLabel": "Obtenir Maple Tracker sur Google Play",
        "facts.label": "En bref",
        "facts.oneTitle": "1 095 jours",
        "facts.oneBody": "L’objectif de présence, recalculé chaque jour",
        "facts.twoTitle": "170 questions",
        "facts.twoBody": "Pour vous exercer à l’examen de citoyenneté",
        "facts.threeTitle": "14 langues",
        "facts.threeBody": "Dont le français et l’anglais",
        "facts.fourTitle": "Aucun compte",
        "facts.fourBody": "Vos données restent sur votre téléphone",
        "how.lead": "Pour demander la citoyenneté, il faut avoir été effectivement présent au Canada pendant 1 095 jours au cours des cinq années précédant la demande. Maple Tracker estime votre total à partir de vos dates et de vos voyages.",
        "how.exampleTag": "Exemple",
        "how.exampleCase": "Résident permanent depuis 2 ans, au Canada depuis 3 ans auparavant, 60 jours à l’étranger.",
        "how.timelineLabel": "Chronologie de cinq ans : trois ans au Canada avant la résidence permanente, puis deux ans comme résident permanent avec deux voyages à l’étranger",
        "how.axisStart": "Il y a 5 ans",
        "how.axisPr": "Date de RP",
        "how.axisEnd": "Aujourd’hui",
        "how.legendPre": "Avant la RP : chaque jour compte pour une demi-journée",
        "how.legendPr": "Comme résident permanent : chaque jour compte",
        "how.legendAway": "Hors du Canada : non compté",
        "how.tallyPr": "Jours au Canada comme résident permanent (730 − 60)",
        "how.tallyPre": "Crédit pour le temps avant la RP (la moitié de 1 095, plafonné à 365)",
        "how.tallyTotal": "Total",
        "how.tallyValue": "1 035 <small>sur 1 095</small>",
        "how.status": "Il reste 60 jours",
        "how.ruleOneTitle": "1 095 jours en cinq ans",
        "how.ruleOneBody": "Seules les cinq années précédant votre demande entrent dans le total.",
        "how.ruleTwoTitle": "Le temps avant la RP compte à moitié",
        "how.ruleTwoBody": "Chaque jour passé au Canada comme résident temporaire ou personne protégée compte pour une demi-journée, jusqu’à concurrence de 365 jours.",
        "how.ruleThreeTitle": "Les jours de voyage comptent",
        "how.ruleThreeBody": "Le jour du départ et le jour du retour sont tous deux comptés comme des jours au Canada.",
        "how.note": "Maple Tracker fournit une estimation et ne détermine pas votre admissibilité. Vérifiez vos dates à l’aide des <a href=\"https://www.canada.ca/fr/immigration-refugies-citoyennete/services/citoyennete-canadienne.html\">renseignements officiels d’IRCC</a> avant de présenter une demande.",
        "features.lead": "Maple Tracker transforme les dates, les voyages et les règles de résidence en un tableau de bord compréhensible en un coup d’œil.",
        "features.dashTitle": "Votre parcours, calculé chaque jour.",
        "features.dashBody": "Jours de présence, jours hors du Canada, jours restants et date estimée, sans refaire une feuille de calcul.",
        "features.tripsTitle": "Des voyages bien organisés.",
        "features.tripsBody": "Ajoutez un voyage en quelques secondes, avec des notes au besoin. La détection automatique facultative consigne vos départs du Canada et vos retours.",
        "features.quizTitle": "Étudiez dès que vous avez une minute.",
        "features.quizBody": "170 questions réparties en six thèmes, avec du contenu propre à votre province. Chaque réponse est accompagnée d’une explication.",
        "features.reportTitle": "Un dossier que vous pouvez emporter.",
        "features.reportBody": "Exportez votre sommaire de présence et votre historique de voyages en PDF, en français et en anglais, puis partagez-le depuis votre téléphone.",
        "ui.tripOneDates": "3 juill. – 29 juill. 2026",
        "ui.tripOneDays": "−25 jours",
        "ui.tripTwoName": "Japon",
        "ui.tripTwoDates": "5 janv. – 10 févr. 2026",
        "ui.tripTwoDays": "−35 jours",
        "ui.tripAuto": "Détecté automatiquement",
        "ui.quizTheme": "Politique",
        "ui.quizQuestion": "Combien de circonscriptions électorales y a-t-il au Canada?",
        "ui.quizWhy": "Le Canada est divisé en 343 circonscriptions électorales, aussi appelées comtés.",
        "ui.reportTitle": "Rapport de présence",
        "ui.reportCredit": "Crédit avant la RP",
        "ui.reportTrips": "Voyages",
        "extras.widgetTitle": "Sur votre écran d’accueil.",
        "extras.widgetBody": "Un widget affiche votre total sans ouvrir l’application.",
        "extras.langTitle": "En 14 langues.",
        "extras.langBody": "Préparez l’examen dans la langue avec laquelle vous êtes le plus à l’aise.",
        "extras.themeTitle": "Clair ou sombre.",
        "extras.themeBody": "Suivez le réglage du système ou choisissez le vôtre.",
        "download.lead": "Le même suivi, les mêmes voyages, le même quiz et les mêmes rapports sur les deux plateformes.",
        "download.iosReq": "Nécessite iOS 18.6 ou une version ultérieure",
        "download.iosOne": "Synchronisation facultative au moyen de votre compte iCloud privé",
        "download.iosTwo": "Restauration de vos données sur un nouvel iPhone",
        "download.iosThree": "Widget d’écran d’accueil",
        "download.androidReq": "Nécessite Android 9 ou une version ultérieure",
        "download.androidOne": "Données enregistrées sur votre appareil",
        "download.androidTwo": "Sauvegarde et restauration au moyen d’un fichier que vous contrôlez",
        "download.androidThree": "Widget d’écran d’accueil",
        "privacy.lead": "Maple Tracker fonctionne sans compte et n’exploite aucun serveur qui reçoit vos voyages ou votre localisation. Les sauvegardes et les statistiques d’utilisation sont facultatives, et vos données ne servent jamais à la publicité.",
        "privacy.link": "Lire la politique de confidentialité",
        "faq.oneQuestion": "Maple Tracker est-elle une application officielle d’IRCC?",
        "faq.oneAnswer": "Non. Maple Tracker est un outil personnel indépendant qui n’est pas affilié au gouvernement du Canada. Vérifiez toujours votre admissibilité et vos dates auprès d’IRCC avant de présenter une demande.",
        "faq.twoQuestion": "Maple Tracker m’indique-t-elle quand je peux présenter une demande?",
        "faq.twoAnswer": "Elle affiche une estimation de votre présence physique et une date projetée. Elle n’évalue pas les autres exigences de la citoyenneté; consultez les renseignements officiels d’IRCC avant de présenter une demande.",
        "faq.threeQuestion": "Maple Tracker est-elle offerte sur Android?",
        "faq.threeAnswer": "Oui. Maple Tracker est offerte sur Google Play pour Android 9 et les versions ultérieures, ainsi que dans l’App Store pour iPhone.",
        "faq.fourQuestion": "La détection automatique des voyages envoie-t-elle ma localisation à un serveur?",
        "faq.fourAnswer": "Non. Maple Tracker n’exploite aucun serveur qui reçoit votre localisation. C’est votre téléphone qui détermine le pays où vous vous trouvez; sur Android, le service système qui s’en charge peut utiliser le réseau. Sur iPhone, les échantillons de localisation restent sur l’appareil, sauf si vous activez à la fois la synchronisation iCloud et celle de l’historique de localisation.",
        "faq.fiveQuestion": "Dois-je créer un compte?",
        "faq.fiveAnswer": "Non. Vous pouvez commencer le suivi sans fournir de nom, d’adresse courriel ni de documents d’immigration.",
        "faq.sixQuestion": "Puis-je exporter mes renseignements?",
        "faq.sixAnswer": "Oui. Maple Tracker génère un résumé PDF de votre parcours de résidence, de vos voyages et de votre total actuel, en français et en anglais.",
        "closing.body": "Une vision plus claire de votre parcours vers la citoyenneté canadienne, sur iPhone et Android.",
        "hero.title": "Sachez exactement<br><em>où vous en êtes.</em>",
        "hero.statusLabel": "Statut de citoyenneté",
        "hero.status": "Admissibilité atteinte",
        "hero.tripSub": "25 jours à l’étranger",
        "hero.quizLabel": "Quiz de citoyenneté",
        "features.eyebrow": "Une vue d’ensemble",
        "features.title": "Moins de calculs.<br><em>Plus de confiance.</em>",
        "ui.complete": "complété",
        "ui.present": "Jours présents",
        "ui.presentValue": "1 035",
        "ui.away": "Jours hors du Canada",
        "ui.remaining": "Jours restants",
        "ui.reportTotal": "1 035 jours présents",
        "ui.widgetLabel": "jours présents",
        "how.eyebrow": "La règle des 1 095 jours",
        "how.title": "Votre calcul,<br><em>sans mystère.</em>",
        "download.eyebrow": "Deux plateformes",
        "download.title": "Sur iPhone.<br><em>Et maintenant sur Android.</em>",
        "privacy.eyebrow": "Confidentialité par défaut",
        "privacy.title": "Vos déplacements<br><em>vous appartiennent.</em>",
        "privacy.chipOne": "Aucun compte",
        "privacy.chipTwo": "Sur votre appareil",
        "privacy.chipThree": "Sauvegarde facultative",
        "privacy.chipFour": "Aucune publicité",
        "faq.eyebrow": "Bon à savoir",
        "faq.title": "Des réponses<br><em>claires à vos questions.</em>",
        "closing.title": "Faites que chaque jour<br><em>compte.</em>"
      }
    },
    privacy: {
      en: {
        "meta.title": "Privacy Policy — Maple Tracker",
        "meta.description": "How Maple Tracker handles your information.",
        "legal.title": "Privacy<br><em>Policy.</em>",
        "legal.updated": "Last updated: December 5, 2026",
        "privacy.1.title": "1. Introduction",
        "privacy.1.body": "Axel Tringa (\"we\", \"us\", \"our\") operates Maple Tracker (the \"App\"). This policy explains how the iOS and Android versions handle information. Platform-specific features are identified below; iCloud synchronization is available on iOS, not Android.",
        "privacy.2.title": "2. Data Stored Locally",
        "privacy.2.body": "The App stores on your device the people you track, each with a name, an optional photo, residency dates, trips and quiz progress, along with your preferences and settings. On iOS, if automatic trip detection is enabled, recent location samples may include latitude, longitude, timestamp, and detected country. Location history is limited and used to identify border crossings.",
        "privacy.2.note": "On iOS, this information remains on your device unless you turn on iCloud sync. On Android, it remains on your device unless you save a backup file. The Android version does not save location coordinates, only the country it detects.",
        "privacy.3.title": "3. iCloud Sync and Android Backups",
        "privacy.3.body": "On iOS, enabling iCloud sync synchronizes trip and residency data, including the names of the people you track, through your private Apple iCloud account. Location samples, trips in progress and profile photos are never synchronized. Apple manages this synchronization. Maple Tracker does not operate a server that receives your trip or location history.",
        "privacy.3.android": "The Android version has no iCloud or other cloud sync. It turns off Android Auto Backup and excludes its data from cloud backup and device-to-device transfer. In the App’s Settings, you can save a backup file to a place you choose and restore it later. The file contains every person in the App with their name, photo, residency dates, trips, trip notes and quiz progress, along with your preferences. The App does not encrypt it, so anyone who can open the file can read this information. Restoring a file replaces the people, trips and quiz progress on the device and leaves automatic tracking and reminders off until you turn them on.",
        "privacy.4.title": "4. Location Data",
        "privacy.4.body": "Location permission is optional; you can enter trips manually without it. With permission, the App uses the location available under your permission settings to identify your country and detect departures from and returns to Canada. On iOS, to find the country, the App passes coordinates to Apple’s geocoding service, which may use a network connection. The iOS app keeps location samples in app storage on the device. They are not synchronized through iCloud and are not sent to Google Firebase, PostHog or a Maple Tracker server.",
        "privacy.4.android": "On Android, country lookup may pass latitude and longitude to the Android geocoding service, which may contact its provider over the network. This lookup is not guaranteed to remain entirely on the device. The App does not save the coordinates. While automatic tracking is on, a visible Android service keeps tracking when you leave the App, and an ongoing notification shows it with a Stop tracking action. Background location access is optional. With it, the App also receives border region alerts, which request a new location near the border.",
        "privacy.4.note": "To stop automatic tracking, turn off location access for Maple Tracker in iOS or Android settings. On Android, a force-stop, process termination or device restart can interrupt tracking; reopen the App to resume it.",
        "privacy.5.title": "5. Notifications and Optional Analytics",
        "privacy.5.intro": "We use Google Firebase for:",
        "privacy.5.push": "<strong>Push notifications:</strong> Firebase Messaging processes an app instance identifier and a device notification token so notifications can be delivered. On iOS and Android, the App registers with Firebase Messaging when it starts, whether or not you allow notifications or usage statistics. Whether a notification appears depends on the notification permission you give Maple Tracker. Maple Tracker does not send the token to a server of its own.",
        "privacy.5.config": "<strong>Update checks:</strong> the app asks Firebase Remote Config whether an update is required. Remote Config processes an app instance identifier and app and device information, such as the app version, language and country. No trip, residency or profile data is sent.",
        "privacy.5.analytics": "<strong>Optional usage analytics on iOS:</strong> Firebase Analytics may process the usage events described below, along with app and device information, identifiers used to measure feature usage, and an approximate location derived from the connection’s IP address. The Android version does not include Firebase Analytics.",
        "privacy.5.note": "On iOS, Firebase Analytics and PostHog run only if you allow tracking when iOS asks at the first launch of Maple Tracker. You can change your answer at any time in iOS Settings, Privacy & Security, Tracking. Asking the App not to track stops future capture and attempts to clear the local Firebase Analytics and PostHog identifiers and queued events.",
        "privacy.5.android": "On Android, the App uses only PostHog for usage statistics, and only if you tap Accept when the App asks for your consent. To change your answer, use Reset App & Redo Setup in the App’s Settings. This erases the App’s data on the device, and the App then asks again. Restoring a backup file never changes your answer.",
        "privacy.5.posthog": "PostHog receives only events from a fixed list that name the screens you open and the buttons, switches and options you use, plus a random analytics identifier, event timestamps and event identifiers. It never receives the dates, countries, provinces, names, photos, notes or anything else you enter, nor which option you pick in a list. Events that happen before you answer stay on your device. They are sent only if you agree, and erased if you refuse. Session recording, automatic interaction capture and person profiles are disabled. PostHog also receives the IP address of your network connection and uses it to determine the country you connect from. Changing your answer does not delete data the providers already received. We do not use Firebase Analytics or PostHog for advertising or cross-app tracking.",
        "privacy.6.title": "6. Information You Choose to Provide",
        "privacy.6.body": "The App does not require your real name, email address, immigration documents, financial information, contacts or photos to track your presence. No Maple Tracker account is required. If you email us, your email provider and the recipient receive the information you choose to send. Maple Tracker does not sell personal data.",
        "privacy.6.people": "Each person you track has a name that you type, which can be a nickname, and an optional photo. You pick the photo with the system photo picker. The App does not ask for access to your photo library. It keeps a square copy of the photo, at most 256 pixels on each side, without the original file’s metadata. Names and photos are stored on your device and are never sent to Firebase, PostHog or a Maple Tracker server. On iOS, names are synchronized through iCloud when iCloud sync is on. Photos are not synchronized and are excluded from iPhone backups. On Android, names and photos are included in the backup files you save.",
        "privacy.7.title": "7. Data Retention",
        "privacy.7.body": "Trip, residency, and location data, including the people you track with their names and photos, remains on your device until you delete it or reset Maple Tracker with Reset App & Redo Setup in the App’s Settings. Deleting the App normally removes its local data. On Android, the reset also deletes the PDF files the App generated and stops sending usage statistics until you answer the consent question again.",
        "privacy.7.cloud": "On iOS, data synchronized to iCloud may remain in your private iCloud account until you use Reset Cloud Data in Maple Tracker Settings or manage the App’s iCloud data through your Apple ID settings. On Android, backup files you save stay where you saved them until you delete them. Firebase and PostHog retain the data they receive according to their service terms and project retention settings. A reset on the device does not delete copies held by iCloud, Firebase or PostHog.",
        "privacy.7.export": "PDF reports are generated on your device. Opening a report in another app gives that app access to the selected file; it handles saved or shared copies under its own policies. Resetting Maple Tracker does not delete exported copies. Website links open in your browser or an external handler, and feedback opens an email composer that you choose whether to send.",
        "privacy.8.title": "8. Third-Party Services",
        "privacy.8.intro": "The App uses the following third-party services:",
        "privacy.8.cloud": "Apple iCloud (optional iOS synchronization)",
        "privacy.8.firebase": "Google Firebase (notifications, update checks and optional analytics on iOS)",
        "privacy.8.geocoding": "Apple and Android geocoding services (finding the country of a location)",
        "privacy.8.posthog": "PostHog (optional usage statistics)",
        "privacy.8.note": "Each provider and external app processes data under its own privacy terms. On Android, the geocoding provider depends on the device.",
        "privacy.9.title": "9. Children’s Privacy",
        "privacy.9.body": "The App is not intended for use by children under the age of 13. We do not knowingly collect information from children.",
        "privacy.10.title": "10. Changes to This Policy",
        "privacy.10.body": "We may update this Privacy Policy from time to time. Changes will be reflected in the \"Last updated\" date above.",
        "privacy.11.title": "11. Contact Us",
        "privacy.11.body": "If you have questions about this Privacy Policy, contact us at <a href=\"mailto:axel@mapletracker.ca\">axel@mapletracker.ca</a>."
      },
      fr: {
        "meta.title": "Politique de confidentialité — Maple Tracker",
        "meta.description": "Comment Maple Tracker traite vos renseignements.",
        "legal.title": "Politique de<br><em>confidentialité.</em>",
        "legal.updated": "Dernière mise à jour : 5 décembre 2026",
        "privacy.1.title": "1. Introduction",
        "privacy.1.body": "Axel Tringa (« nous », « notre », « nos ») exploite Maple Tracker (l’« Application »). Cette politique explique comment les versions iOS et Android traitent les renseignements. Les fonctions propres à chaque plateforme sont précisées ci-dessous ; la synchronisation iCloud est disponible sur iOS, pas sur Android.",
        "privacy.2.title": "2. Données stockées localement",
        "privacy.2.body": "L’Application stocke sur votre appareil les personnes que vous suivez, chacune avec un nom, une photo facultative, ses dates de résidence, ses voyages et sa progression au quiz, ainsi que vos préférences et vos réglages. Sur iOS, si la détection automatique des voyages est activée, les échantillons de localisation récents peuvent comprendre la latitude, la longitude, l’horodatage et le pays détecté. L’historique de localisation est limité et sert à repérer les passages frontaliers.",
        "privacy.2.note": "Sur iOS, ces renseignements restent sur votre appareil, sauf si vous activez la synchronisation iCloud. Sur Android, ils restent sur votre appareil, sauf si vous enregistrez un fichier de sauvegarde. La version Android n’enregistre pas les coordonnées de localisation, seulement le pays qu’elle détecte.",
        "privacy.3.title": "3. Synchronisation iCloud et sauvegardes Android",
        "privacy.3.body": "Sur iOS, l’activation de la synchronisation iCloud synchronise les données de voyage et de résidence, y compris le nom des personnes que vous suivez, par l’intermédiaire de votre compte Apple iCloud privé. Les échantillons de localisation, les voyages en cours et les photos de profil ne sont jamais synchronisés. Apple gère cette synchronisation. Maple Tracker n’exploite aucun serveur qui reçoit votre historique de voyages ou de localisation.",
        "privacy.3.android": "La version Android ne propose ni iCloud ni autre synchronisation cloud. Elle désactive la sauvegarde automatique d’Android et exclut ses données de la sauvegarde dans le cloud et du transfert entre appareils. Dans les réglages de l’Application, vous pouvez enregistrer un fichier de sauvegarde à l’endroit de votre choix, puis le restaurer plus tard. Ce fichier contient chaque personne de l’Application avec son nom, sa photo, ses dates de résidence, ses voyages, les notes de ses voyages et sa progression au quiz, ainsi que vos préférences. L’Application ne le chiffre pas, donc toute personne qui peut ouvrir le fichier peut lire ces renseignements. La restauration d’un fichier remplace les personnes, les voyages et la progression au quiz sur l’appareil, et laisse le suivi automatique et les rappels désactivés jusqu’à ce que vous les activiez.",
        "privacy.4.title": "4. Données de localisation",
        "privacy.4.body": "L’autorisation de localisation est facultative ; vous pouvez saisir vos voyages manuellement sans l’accorder. Avec cette autorisation, l’Application utilise la localisation disponible selon les permissions accordées pour identifier le pays et détecter vos départs du Canada et vos retours. Sur iOS, pour trouver le pays, l’Application transmet les coordonnées au service de géocodage d’Apple, qui peut utiliser une connexion réseau. L’app iOS conserve les échantillons de localisation dans son stockage, sur l’appareil. Ils ne sont pas synchronisés par iCloud et ne sont envoyés ni à Google Firebase, ni à PostHog, ni à un serveur de Maple Tracker.",
        "privacy.4.android": "Sur Android, la recherche du pays peut transmettre la latitude et la longitude au service de géocodage Android, qui peut contacter son fournisseur par le réseau. Cette recherche n’est pas garantie entièrement locale. L’Application n’enregistre pas les coordonnées. Lorsque le suivi automatique est activé, un service Android visible poursuit le suivi quand vous quittez l’Application, et une notification permanente l’indique avec une action Arrêter le suivi. L’accès à la localisation en arrière-plan est facultatif. Avec cet accès, l’Application reçoit aussi des alertes aux frontières, qui demandent une nouvelle position près de la frontière.",
        "privacy.4.note": "Pour arrêter le suivi automatique, retirez l’accès à la localisation pour Maple Tracker dans les réglages d’iOS ou d’Android. Sur Android, un arrêt forcé, la fermeture du processus ou un redémarrage peuvent interrompre le suivi ; rouvrez l’app pour le reprendre.",
        "privacy.5.title": "5. Notifications et statistiques facultatives",
        "privacy.5.intro": "Nous utilisons Google Firebase pour :",
        "privacy.5.push": "<strong>Notifications poussées :</strong> Firebase Messaging traite un identifiant d’instance de l’application et un jeton de notification de l’appareil afin de distribuer les notifications. Sur iOS et Android, l’Application s’enregistre auprès de Firebase Messaging à son démarrage, que vous autorisiez ou non les notifications ou les statistiques d’utilisation. L’affichage d’une notification dépend de l’autorisation de notification que vous accordez à Maple Tracker. Maple Tracker n’envoie pas ce jeton à un serveur qui lui est propre.",
        "privacy.5.config": "<strong>Vérifications de mise à jour :</strong> l’application demande à Firebase Remote Config si une mise à jour est requise. Remote Config traite un identifiant d’instance de l’application et des informations sur l’application et l’appareil, comme la version de l’application, la langue et le pays. Aucune donnée de voyage, de résidence ou de profil n’est envoyée.",
        "privacy.5.analytics": "<strong>Statistiques d’utilisation facultatives sur iOS :</strong> Firebase Analytics peut traiter les événements d’utilisation décrits plus bas, ainsi que des informations sur l’application et l’appareil, des identifiants de mesure et une localisation approximative déduite de l’adresse IP de la connexion. La version Android n’inclut pas Firebase Analytics.",
        "privacy.5.note": "Sur iOS, Firebase Analytics et PostHog ne fonctionnent que si vous autorisez le suivi quand iOS le demande au premier lancement de Maple Tracker. Vous pouvez modifier votre réponse à tout moment dans Réglages d’iOS, Confidentialité et sécurité, Suivi. Demander à l’app de ne pas suivre vos activités bloque les nouvelles captures et tente de supprimer les identifiants locaux de Firebase Analytics et de PostHog, ainsi que les événements en attente.",
        "privacy.5.android": "Sur Android, l’Application utilise seulement PostHog pour les statistiques d’utilisation, et seulement si vous touchez Accepter lorsqu’elle vous demande votre consentement. Pour modifier votre réponse, utilisez Réinitialiser et refaire le setup dans les réglages de l’Application. Cette action efface les données de l’Application sur l’appareil, puis l’Application vous pose de nouveau la question. La restauration d’un fichier de sauvegarde ne modifie jamais votre réponse.",
        "privacy.5.posthog": "PostHog reçoit uniquement des événements d’une liste fixe, qui nomment les écrans ouverts et les boutons, interrupteurs et options utilisés, ainsi qu’un identifiant analytique aléatoire, les horodatages et les identifiants des événements. Il ne reçoit jamais les dates, pays, provinces, noms, photos, notes ni rien d’autre de ce que vous saisissez, ni l’option choisie dans une liste. Les événements qui précèdent votre réponse restent sur votre appareil. Ils ne sont envoyés que si vous acceptez, et sont effacés si vous refusez. L’enregistrement de session, la capture automatique des interactions et les profils de personnes sont désactivés. PostHog reçoit aussi l’adresse IP de votre connexion réseau et s’en sert pour déterminer le pays d’où vous vous connectez. Modifier votre réponse ne supprime pas les données déjà reçues par ces fournisseurs. Nous n’utilisons ni Firebase Analytics ni PostHog pour la publicité ou le suivi entre applications.",
        "privacy.6.title": "6. Informations que vous choisissez de fournir",
        "privacy.6.body": "L’Application n’exige pas votre vrai nom, adresse courriel, documents d’immigration, renseignements financiers, contacts ou photos pour suivre votre présence. Aucun compte Maple Tracker n’est nécessaire. Si vous nous écrivez, votre fournisseur de courriel et le destinataire reçoivent les informations que vous choisissez d’envoyer. Maple Tracker ne vend pas de données personnelles.",
        "privacy.6.people": "Chaque personne que vous suivez a un nom que vous saisissez, qui peut être un surnom, et une photo facultative. Vous choisissez la photo avec le sélecteur de photos du système. L’Application ne demande pas l’accès à votre photothèque. Elle conserve une copie carrée de la photo, d’au plus 256 pixels de côté, sans les métadonnées du fichier d’origine. Les noms et les photos sont stockés sur votre appareil et ne sont jamais envoyés à Firebase, à PostHog ni à un serveur de Maple Tracker. Sur iOS, les noms sont synchronisés par iCloud lorsque la synchronisation iCloud est activée. Les photos ne sont pas synchronisées et sont exclues des sauvegardes de l’iPhone. Sur Android, les noms et les photos sont inclus dans les fichiers de sauvegarde que vous enregistrez.",
        "privacy.7.title": "7. Conservation des données",
        "privacy.7.body": "Les données de voyage, de résidence et de localisation, y compris les personnes que vous suivez avec leur nom et leur photo, restent sur votre appareil jusqu’à leur suppression ou jusqu’à la réinitialisation de Maple Tracker avec Réinitialiser et refaire le setup, dans les réglages de l’Application. Supprimer l’Application efface normalement ses données locales. Sur Android, la réinitialisation supprime aussi les fichiers PDF générés par l’Application et interrompt l’envoi des statistiques d’utilisation jusqu’à ce que vous répondiez de nouveau à la demande de consentement.",
        "privacy.7.cloud": "Sur iOS, les données synchronisées avec iCloud peuvent rester dans votre compte iCloud privé jusqu’à ce que vous utilisiez Réinitialiser les données cloud dans les réglages de Maple Tracker ou que vous les gériez dans les réglages de votre identifiant Apple. Sur Android, les fichiers de sauvegarde que vous enregistrez restent à l’endroit choisi jusqu’à ce que vous les supprimiez. Firebase et PostHog conservent les données qu’ils reçoivent selon leurs conditions de service et les paramètres de conservation du projet. Une réinitialisation sur l’appareil ne supprime pas les copies conservées par iCloud, Firebase ou PostHog.",
        "privacy.7.export": "Les rapports PDF sont générés sur votre appareil. L’ouverture d’un rapport dans une autre app lui donne accès au fichier choisi ; elle gère les copies enregistrées ou partagées selon ses propres règles. Réinitialiser Maple Tracker ne supprime pas les copies exportées. Les liens ouvrent le navigateur ou une app externe, et l’envoi de commentaires ouvre un courriel que vous décidez d’envoyer ou non.",
        "privacy.8.title": "8. Services tiers",
        "privacy.8.intro": "L’Application utilise les services tiers suivants :",
        "privacy.8.cloud": "Apple iCloud (synchronisation facultative sur iOS)",
        "privacy.8.firebase": "Google Firebase (notifications, vérifications de mise à jour et statistiques facultatives sur iOS)",
        "privacy.8.geocoding": "Services de géocodage d’Apple et d’Android (recherche du pays d’une position)",
        "privacy.8.posthog": "PostHog (statistiques d’utilisation facultatives)",
        "privacy.8.note": "Chaque fournisseur et chaque app externe traite les données selon ses propres règles de confidentialité. Sur Android, le fournisseur de géocodage dépend de l’appareil.",
        "privacy.9.title": "9. Protection de la vie privée des enfants",
        "privacy.9.body": "L’Application n’est pas destinée aux enfants de moins de 13 ans. Nous ne recueillons pas sciemment de renseignements auprès d’enfants.",
        "privacy.10.title": "10. Modifications de la présente politique",
        "privacy.10.body": "Nous pouvons mettre à jour la présente politique de confidentialité de temps à autre. Les changements seront indiqués par la date de « Dernière mise à jour » ci-dessus.",
        "privacy.11.title": "11. Nous joindre",
        "privacy.11.body": "Pour toute question concernant la présente politique de confidentialité, écrivez-nous à <a href=\"mailto:axel@mapletracker.ca\">axel@mapletracker.ca</a>."
      }
    },
    terms: {
      en: {
        "meta.title": "Terms of Service — Maple Tracker",
        "legal.title": "Terms of<br><em>Service.</em>",
        "legal.updated": "Last updated: October 9, 2026",
        "terms.1.title": "1. Acceptance of Terms",
        "terms.1.body": "By downloading, installing, or using Maple Tracker (the \"App\"), you agree to be bound by these Terms of Service (\"Terms\"). If you do not agree to these Terms, do not use the App.",
        "terms.2.title": "2. Description of Service",
        "terms.2.body": "Maple Tracker is an independent personal tool for iOS and Android that helps users keep residence and travel records, estimate days of presence in Canada, practise citizenship questions and generate PDF reports. Features and backup options vary by platform. Estimates and automatic detection can be incomplete or inaccurate; review and correct your records.",
        "terms.3.title": "3. Disclaimer",
        "terms.3.body": "Maple Tracker is NOT an official tool of Immigration, Refugees and Citizenship Canada (IRCC) or any government agency. The calculations and information provided by the App are for personal reference only and should not be considered legal advice. Always verify your eligibility with IRCC or a qualified immigration professional before applying for citizenship.",
        "terms.4.title": "4. User Data",
        "terms.4.body": "Trip and residence records are stored on your device. On iOS, you can optionally synchronize them through your private iCloud account; location samples are included only when Location History Sync is separately enabled. Android has no iCloud or Maple Tracker cloud synchronization, but system backup or device transfer may include app data according to your device settings. You are responsible for checking your records and retaining any reports or backups you need.",
        "terms.5.title": "5. Location Services",
        "terms.5.body": "Automatic trip detection is optional and requires the relevant location permissions. On Android, country lookup may use the system geocoding provider over the network and is not guaranteed to be available or accurate. Background tracking uses a visible Android location service and requires background location and notification permissions. The ongoing notification and the app’s Settings let you stop tracking; you can also revoke permissions in device settings.",
        "terms.6.title": "6. Intellectual Property",
        "terms.6.body": "All content, design, and code in Maple Tracker are the property of Axel Tringa. The maple leaf design elements are inspired by the Canadian flag and are used in a non-commercial, informational context.",
        "terms.7.title": "7. Limitation of Liability",
        "terms.7.body": "Maple Tracker is provided \"as is\" without warranties of any kind. Axel Tringa shall not be held liable for any damages, losses, or consequences arising from the use of the App, including but not limited to incorrect day calculations, missed deadlines, or rejected citizenship applications.",
        "terms.8.title": "8. Modifications",
        "terms.8.body": "We reserve the right to modify these Terms at any time. Continued use of the App after changes constitutes acceptance of the updated Terms.",
        "terms.9.title": "9. Contact",
        "terms.9.body": "For questions about these Terms, contact us at <a href=\"mailto:axel@mapletracker.ca\">axel@mapletracker.ca</a>.",
        "legal.tagline": "Independent citizenship presence tracking for iOS and Android.",
        "terms.5.note": "On Android, tracking can stop if permissions are revoked, the process is terminated, the app is force-stopped or the device restarts; reopening the app may be required. Manual trip entry remains available. The Privacy Policy describes platform-specific location, backup, analytics and deletion behavior."
      },
      fr: {
        "meta.title": "Conditions d’utilisation — Maple Tracker",
        "legal.title": "Conditions<br><em>d’utilisation.</em>",
        "legal.updated": "Dernière mise à jour : 9 octobre 2026",
        "terms.1.title": "1. Acceptation des conditions",
        "terms.1.body": "En téléchargeant, installant ou utilisant Maple Tracker (l’« Application »), vous acceptez d’être lié par les présentes conditions d’utilisation (les « Conditions »). Si vous n’acceptez pas ces Conditions, n’utilisez pas l’Application.",
        "terms.2.title": "2. Description du service",
        "terms.2.body": "Maple Tracker est un outil personnel indépendant pour iOS et Android qui permet de conserver ses données de résidence et de voyages, d’estimer ses jours de présence au Canada, de réviser les questions de citoyenneté et de générer des rapports PDF. Les fonctions et les options de sauvegarde varient selon la plateforme. Les estimations et la détection automatique peuvent être incomplètes ou inexactes ; vérifiez et corrigez vos données.",
        "terms.3.title": "3. Avis de non-responsabilité",
        "terms.3.body": "Maple Tracker N’EST PAS un outil officiel d’Immigration, Réfugiés et Citoyenneté Canada (IRCC) ni d’un organisme gouvernemental. Les calculs et renseignements fournis par l’Application sont destinés à votre usage personnel seulement et ne constituent pas des conseils juridiques. Vérifiez toujours votre admissibilité auprès d’IRCC ou d’un professionnel qualifié en immigration avant de présenter une demande de citoyenneté.",
        "terms.4.title": "4. Données de l’utilisateur",
        "terms.4.body": "Les données de voyage et de résidence sont enregistrées sur votre appareil. Sur iOS, vous pouvez les synchroniser avec votre compte iCloud privé ; les échantillons de localisation sont inclus uniquement si leur synchronisation est activée séparément. Android ne propose ni iCloud ni synchronisation cloud propre à Maple Tracker, mais la sauvegarde système ou le transfert entre appareils peut inclure les données de l’app selon les réglages du téléphone. Vous devez vérifier vos données et conserver les rapports ou sauvegardes dont vous avez besoin.",
        "terms.5.title": "5. Services de localisation",
        "terms.5.body": "La détection automatique des voyages est facultative et nécessite les autorisations de localisation correspondantes. Sur Android, la recherche du pays peut utiliser le fournisseur de géocodage système par le réseau ; sa disponibilité et son exactitude ne sont pas garanties. Le suivi en arrière-plan utilise un service Android visible et nécessite les autorisations de localisation en arrière-plan et de notification. La notification permanente et les paramètres de l’app permettent d’arrêter le suivi ; vous pouvez aussi retirer les autorisations dans les paramètres du téléphone.",
        "terms.6.title": "6. Propriété intellectuelle",
        "terms.6.body": "Tout le contenu, la conception et le code de Maple Tracker sont la propriété d’Axel Tringa. Les éléments graphiques de feuille d’érable sont inspirés du drapeau canadien et sont utilisés dans un contexte non commercial et informatif.",
        "terms.7.title": "7. Limitation de responsabilité",
        "terms.7.body": "Maple Tracker est fournie « telle quelle », sans garantie d’aucune sorte. Axel Tringa ne peut être tenu responsable des dommages, pertes ou conséquences découlant de l’utilisation de l’Application, y compris, sans s’y limiter, un calcul erroné des jours, une échéance manquée ou le rejet d’une demande de citoyenneté.",
        "terms.8.title": "8. Modifications",
        "terms.8.body": "Nous nous réservons le droit de modifier les présentes Conditions en tout temps. L’utilisation continue de l’Application après une modification constitue votre acceptation des Conditions mises à jour.",
        "terms.9.title": "9. Contact",
        "terms.9.body": "Pour toute question concernant les présentes Conditions, écrivez-nous à <a href=\"mailto:axel@mapletracker.ca\">axel@mapletracker.ca</a>.",
        "legal.tagline": "Suivi indépendant de présence pour la citoyenneté sur iOS et Android.",
        "terms.5.note": "Sur Android, le suivi peut s’arrêter si les autorisations sont retirées, le processus fermé, l’app arrêtée de force ou le téléphone redémarré ; il peut être nécessaire de rouvrir l’app. La saisie manuelle des voyages reste disponible. La politique de confidentialité décrit les comportements de localisation, de sauvegarde, de statistiques et de suppression propres à chaque plateforme."
      }
    }
  };

  const STORES = {
    ios: "https://apps.apple.com/ca/app/maple-tracker/id6758927692",
    android: "https://play.google.com/store/apps/details?id=com.axeltringa.mapletracker"
  };

  const normalizeLanguage = value => value && value.toLowerCase().startsWith("fr") ? "fr" : "en";
  const initialLanguage = normalizeLanguage(document.documentElement.dataset.lang || "en");
  const page = document.body?.dataset.page || "home";

  function updateInternalLinks(language) {
    document.querySelectorAll("a[href]").forEach(link => {
      const href = link.getAttribute("href");
      if (!href || !/^(index|privacy-policy|terms-of-service)\.html/.test(href)) return;
      const url = new URL(href, window.location.href);
      url.searchParams.set("lang", language);
      link.setAttribute("href", `${url.pathname.split("/").pop()}${url.search}${url.hash}`);
    });
  }

  function applyLanguage(language, { persist = false, updateUrl = false } = {}) {
    const locale = normalizeLanguage(language);
    const copy = { ...shared[locale], ...(pages[page]?.[locale] || {}) };

    document.documentElement.lang = locale;
    document.documentElement.dataset.lang = locale;
    document.title = copy["meta.title"] || document.title;

    const description = document.querySelector('meta[name="description"]');
    if (description && copy["meta.description"]) description.content = copy["meta.description"];

    document.querySelectorAll("[data-i18n]").forEach(element => {
      const value = copy[element.dataset.i18n];
      if (value !== undefined) element.textContent = value;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(element => {
      const value = copy[element.dataset.i18nHtml];
      if (value !== undefined) element.innerHTML = value;
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
      const value = copy[element.dataset.i18nAriaLabel];
      if (value !== undefined) element.setAttribute("aria-label", value);
    });

    document.querySelectorAll("[data-language]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.language === locale));
    });

    updateInternalLinks(locale);

    if (persist) {
      try { localStorage.setItem("maple-tracker-language", locale); } catch (_) {}
    }
    if (updateUrl) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("lang", locale);
        window.history.replaceState({}, "", url);
      } catch (_) {}
    }
  }

  function pointStoreLinksAtThisDevice() {
    const agent = navigator.userAgent || "";
    const store = /android/i.test(agent) ? STORES.android : /iphone|ipad|ipod/i.test(agent) ? STORES.ios : null;
    if (!store) return;
    document.querySelectorAll("[data-store-link]").forEach(link => link.setAttribute("href", store));
  }

  applyLanguage(initialLanguage);
  pointStoreLinksAtThisDevice();
  document.querySelectorAll("[data-language]").forEach(button => {
    button.addEventListener("click", () => applyLanguage(button.dataset.language, { persist: true, updateUrl: true }));
  });
})();
