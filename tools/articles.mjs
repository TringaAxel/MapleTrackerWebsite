// An article lives at its slug in each language (English at the root, French under /fr/). A language can name its
// own slug when the address should read in that language.
export const articleSlug = (article, language) => article.languages[language]?.slug ?? article.slug;

export const ARTICLES = [
  {
    slug: "maple-tracker-vs-mapletrackdays",
    trackPage: "Website Maple Tracker vs MapleTrackDays",
    languages: {
      en: {
        source: "articles/maple-tracker-vs-mapletrackdays.en.html",
        title: "Maple Tracker vs MapleTrackDays: Free App or Web Tracker?",
        description: "Maple Tracker is a free iPhone and Android app with no account. MapleTrackDays is a web app with paid Premium. See the side-by-side comparison."
      },
      fr: {
        source: "articles/maple-tracker-vs-mapletrackdays.fr.html",
        title: "Maple Tracker c. MapleTrackDays : application ou web?",
        description: "Maple Tracker est gratuite, sans compte, sur iPhone et Android. MapleTrackDays est web, avec Premium payant. Comparez les deux pour la citoyenneté."
      }
    }
  },
  {
    slug: "calcul-presence-effective-citoyennete",
    trackPage: "Website Presence Guide",
    languages: {
      en: {
        slug: "how-to-count-1095-days-citizenship",
        source: "articles/how-to-count-1095-days-citizenship.en.html",
        title: "How to Count Your 1,095 Days for Canadian Citizenship",
        description: "How to count your 1,095 days of physical presence in Canada: IRCC's rules, a worked example with numbers and a free app to track your trips."
      },
      fr: {
        source: "articles/calcul-presence-effective-citoyennete.fr.html",
        title: "Calculer ses 1 095 jours de présence effective (guide)",
        description: "Comment compter vos 1 095 jours de présence effective au Canada : règles d'IRCC, exemple chiffré et une application gratuite pour suivre vos voyages."
      }
    }
  }
];
