/*
  CONTENU DU WEBDOCUMENTAIRE
  --------------------------
  Tous les textes sont ici : tu peux les modifier sans toucher au reste.
  Ouvre ce fichier avec le Bloc-notes (ou VS Code), change le texte entre les guillemets, enregistre,
  puis recharge la page (F5).
  Astuce :   est une espace insécable (elle évite qu'un « % » ou un « ? » se retrouve seul en début de ligne).
*/
window.WEBDOC = {
  // ---------- Écran titre : le titre + mon histoire (image de mon application dans un cadre) ----------
  // Peu de texte exprès : c'est à l'oral que je raconte pourquoi j'ai choisi ce sujet.
  titre: {
    surtitre: "Webdocumentaire · PFE Bachelor 3 Webdesign · ICAN",
    nom: "L'alternance, un parcours du combattant",
    auteur: "Kiliann Chevanche",
    accroche: "Trois ans à chercher une alternance.",
  },
  image: {
    src: "img/ecran-1.png",
    titre: "Mon application de suivi de candidatures",
  },

  // ---------- Deuxième écran : ma question de départ ----------
  question: {
    etiquette: "Ma question de départ",
    texte: "Pourquoi la recherche d'une alternance est-elle devenue si difficile pour les étudiants, et quels freins rencontrent les entreprises dans le recrutement d'alternants ?",
  },

  // ---------- Statistiques qui défilent ----------
  // taille : "grande", "moyenne" ou "petite" (les grandes défilent plus vite, comme si elles étaient plus proches)
  // x : position horizontale en % de la largeur de l'écran
  stats: [
    { chiffre: "67 %", texte: "des étudiants du supérieur jugent leur recherche d'alternance difficile", source: "Apec, mars 2025", taille: "grande", x: 8 },
    { chiffre: "3 ans", texte: "que je cherche une alternance pour valider mon diplôme", source: "Mon parcours", taille: "petite", x: 62 },
    { chiffre: "–5 %", texte: "de nouveaux contrats d'apprentissage en 2025, le premier recul depuis des années", source: "Dares", taille: "grande", x: 58 },
    { chiffre: "88 264", texte: "demandeurs d'emploi cherchaient explicitement une alternance en 2023", source: "France Travail", taille: "moyenne", x: 30 },
    { chiffre: "1 093", texte: "candidatures envoyées par un seul étudiant, selon un témoignage", source: "Presse, 2025-2026", taille: "grande", x: 14 },
    { chiffre: "48 jours", texte: "délai médian pour pourvoir une offre d'emploi, tous contrats confondus", source: "France Travail", taille: "petite", x: 70 },
    { chiffre: "10 000 à 20 000", texte: "jeunes inscrits en CFA se retrouvent sans contrat en début d'année", source: "Walt, Observatoire de l'alternance", taille: "moyenne", x: 52 },
    { chiffre: "846 700", texte: "nouveaux contrats d'apprentissage signés en 2025", source: "Dares", taille: "grande", x: 34 },
    { chiffre: "≈ 1 million", texte: "d'apprentis en contrat en France", source: "Dares", taille: "moyenne", x: 6 },
  ],

  // ---------- Frise : uniquement les dates les plus importantes ----------
  frise: {
    titre: "Les dates clés de l'alternance",
    dates: [
      { annee: "1851", titre: "Première loi sur l'apprentissage", texte: "Quelques règles pour les métiers manuels, peu appliquées." },
      { annee: "1919", titre: "Loi Astier", texte: "Cours professionnels obligatoires et création du CAP : les bases de l'alternance." },
      { annee: "1971", titre: "Loi sur l'apprentissage", texte: "L'apprentissage n'est plus limité au seul CAP." },
      { annee: "1987", titre: "Loi Séguin", texte: "Ouverture à tous les diplômes, jusqu'à 25 ans : l'alternance arrive dans le supérieur." },
      { annee: "2018", titre: "« Avenir professionnel »", texte: "Le financement est réformé : l'apprentissage se rapproche des autres formations en alternance." },
      { annee: "2020", titre: "Des aides pour relancer", texte: "En pleine crise du Covid, l'État crée une aide allant jusqu'à 8 000 € par apprenti pour éviter que les jeunes se retrouvent au chômage." },
      { annee: "2025", titre: "Les aides baissent", texte: "5 000 € pour les PME, 2 000 € pour les grandes entreprises, et 750 € à payer par contrat bac+3 et plus. Les contrats reculent : –16,3 % dans le supérieur à fin mars." },
      { annee: "2026", titre: "Nouvelle baisse", texte: "Au printemps, l'aide unique de 6 000 € laisse place à des montants modulés selon la taille de l'entreprise et le niveau du diplôme." },
    ],
    source: "Sources : J.-L. Déjeans, AFDET Paris ; ISFJ, 2023 ; L'Étudiant, 2025 ; Assemblée nationale, 2026 ; Dares",
  },

  // ---------- L'école et le travail : les deux mondes que relie l'alternance ----------
  // Un trait au milieu : l'école à gauche, le travail à droite. Les lignes apparaissent deux par deux (une de chaque côté).
  ecoleTravail: {
    surtitre: "Dézoomer : les deux mondes que relie l'alternance",
    titre: "L'école et le travail",
    // Les lignes apparaissent deux par deux : chaque date « école » est liée à la date « travail » en face.
    ecole: {
      nom: "L'école",
      items: [
        { repere: "1833", texte: "Loi Guizot : chaque commune doit enfin avoir au moins une école primaire.", source: "AFDET" },
        { repere: "1882", texte: "Lois Ferry : l'école devient gratuite, laïque et obligatoire jusqu'à 13 ans.", source: "AFDET" },
        { repere: "1888", texte: "Jaurès écrit aux instituteurs : « Vous tenez en vos mains l'intelligence et l'âme des enfants. » L'école devient un pilier de la République.", source: "J. Jaurès, La Dépêche, 15 janvier 1888" },
        { repere: "13 → 16 ans", texte: "La scolarité obligatoire s'allonge : 14 ans en 1936, 16 ans avec la réforme de 1959.", source: "AFDET" },
        { repere: "Une hiérarchie", texte: "Le savoir « intellectuel » est valorisé, le savoir « manuel » beaucoup moins : le lycée pro est souvent vécu comme une sanction.", source: "A. Jellab" },
      ],
    },
    travail: {
      nom: "Le travail",
      items: [
        { repere: "1793", texte: "Après la fin des corporations, l'apprentissage ne concerne plus que les enfants pauvres, placés aux frais de l'État : apprendre un métier devient la voie de ceux qui n'ont pas le choix.", source: "AFDET" },
        { repere: "1841", texte: "Première loi sur le travail des enfants : interdit avant 8 ans, 8 heures par jour maximum jusqu'à 12 ans. Elle sera très peu appliquée.", source: "AFDET" },
        { repere: "1874 → 1882", texte: "Le travail est interdit avant 12 ans (1874), puis avant 13 ans (1882) : le même âge que la fin de l'école obligatoire.", source: "AFDET" },
        { repere: "34,5 %", texte: "seulement des 15-24 ans ont un emploi en 2025 : la plupart sont encore en études.", source: "Insee, 2026" },
      ],
    },
    // Au milieu, sous le trait : ce qui relie les deux mondes (apparaît en dernier)
    centre: { repere: "62 % contre 41 %", texte: "Six mois après leurs études, 62 % des apprentis sont en emploi, contre 41 % des élèves passés par la voie scolaire.", source: "DEPP-Dares, 2025" },
  },

  // ---------- Dernier écran : étudiants à gauche, entreprises à droite ----------
  // Chaque point s'ouvre comme un « petit fichier ».
  // x, y : position en % (x = 50 : sur le trait du milieu).
  // cote : "gauche" (étudiants), "droite" (entreprises) ou "centre" (lié aux deux : le rond s'installe dans un trou du trait).
  // parents : les ronds qu'il faut avoir lus pour que celui-ci apparaisse (un lien est tracé depuis chacun).
  //           [] = visible dès le départ (les deux ronds de départ).
  //           Un lien n'est jamais tracé directement d'un côté à l'autre du trait (gauche ↔ droite) :
  //           le parent compte pour l'apparition, mais le lien passe par les ronds du centre.
  // liens (facultatif) : depuis quels ronds tracer un lien, si on ne veut pas en tracer depuis tous les parents.
  reseau: {
    consigne: "Clique sur les ronds",
    points: [
      // --- Les deux points de départ ---
      { id: 14, x: 25, y: 3, cote: "gauche", parents: [], court: "Les étudiants", titre: "Ce que vivent les étudiants", texte: ["67 % des étudiants du supérieur jugent leur recherche d'alternance difficile.", "Les témoignages parlent de centaines de candidatures, jusqu'à 1 093 pour un seul étudiant, de réponses qui n'arrivent jamais et d'une forte démotivation."], source: "Apec, mars 2025 ; Ouest-France, 20 Minutes, Le Parisien Étudiant" },
      { id: 5, x: 75, y: 3, cote: "droite", parents: [], court: "Entreprises", titre: "Des entreprises freinées", texte: ["Manque de temps ou de ressources humaines pour trier les candidatures et accompagner un apprenti, coût d'un recrutement : les TPE et PME sont les plus freinées.", "Certaines reçoivent tellement de candidatures qu'elles ne peuvent plus y répondre."], source: "France Apprentissage, 2026 ; L'Usine Nouvelle, 2026" },
      // --- Ce que disent les chiffres et les recherches ---
      { id: 10, x: 18, y: 15, cote: "gauche", parents: [14], court: "Sans contrat", titre: "Des jeunes sans contrat", texte: ["En 2023, 88 264 demandeurs d'emploi cherchaient explicitement un contrat en alternance.", "Chaque début d'année, 10 000 à 20 000 jeunes inscrits en CFA se retrouvent sans entreprise."], source: "France Travail ; Walt, Observatoire de l'alternance" },
      { id: 11, x: 82, y: 15, cote: "droite", parents: [5], court: "Les aides", titre: "La baisse des aides", texte: ["Avant 2025, le coût était un frein mineur : seules 6 % des entreprises qui ne recrutaient pas d'apprentis citaient une aide insuffisante ou un coût trop élevé.", "Depuis la baisse des aides, il est devenu central pour les TPE et PME : un dirigeant de TPE sur trois dit qu'elle a déjà freiné ses embauches d'alternants, et leurs offres chutent de 19 % au premier semestre 2026.", "C'est l'une des raisons du recul des contrats depuis 2025."], source: "France compétences, enquête 2024 ; SDI, bilan 2025 ; JobTeaser, 2026" },
      { id: 4, x: 50, y: 20, cote: "centre", parents: [10, 11], court: "Moins de contrats", titre: "Le premier recul des contrats", texte: ["846 700 nouveaux contrats d'apprentissage ont été signés en 2025, soit environ 5 % de moins que l'année précédente.", "C'est le premier recul depuis des années, alors qu'environ un million d'apprentis sont en contrat en France."], source: "Dares" },
      { id: 8, x: 50, y: 31, cote: "centre", parents: [4], court: "Marché saturé", titre: "Un marché saturé", texte: ["Depuis la loi de 1987, l'alternance s'est ouverte à tous les diplômes, jusqu'au supérieur. Le nombre de candidats a fortement augmenté.", "Les entreprises n'ont pas suivi : moins de places pour toujours plus de candidats."], source: "AFDET ; ISFJ ; Dares" },
      { id: 9, x: 50, y: 42, cote: "centre", parents: [8], court: "Délai de recrutement", titre: "Le temps de recruter", texte: ["Il faut en médiane 48 jours pour pourvoir une offre d'emploi, tous contrats confondus.", "Pour un étudiant, chaque semaine d'attente compte : sans contrat, il ne peut pas suivre sa formation en alternance."], source: "France Travail" },
      { id: 6, x: 50, y: 53, cote: "centre", parents: [9, 7], court: "Plateformes", titre: "Des plateformes qui diffusent sans rapprocher", texte: ["LinkedIn, Welcome to the Jungle ou La Bonne Alternance recensent des offres, mais aident peu à faire correspondre les profils et les besoins.", "Les candidatures peu ciblées se multiplient et la concurrence s'intensifie."], source: "Analyse personnelle des plateformes, 2026" },
      { id: 7, x: 78, y: 42, cote: "droite", parents: [8], court: "Tri automatique", titre: "Le tri automatique (ATS)", texte: ["Beaucoup d'entreprises utilisent un ATS (logiciel de suivi des candidatures) qui reçoit, range et filtre automatiquement les CV selon des critères : mots-clés, diplôme, parcours…", "Une candidature peut donc être écartée avant même d'être lue par un humain. Une étude de Harvard Business School montre que ces filtres écartent souvent des candidats capables d'occuper le poste, simplement parce que leur CV ne correspond pas exactement aux critères fixés.", "L'Union européenne classe d'ailleurs les systèmes d'IA qui trient les candidatures parmi les usages « à haut risque »."], source: "J. Fuller, M. Raman et al., Hidden Workers: Untapped Talent, Harvard Business School et Accenture, 2021 ; règlement européen sur l'IA (UE) 2024/1689, annexe III" },
      // --- Mes trois constats (onglet 02 de mon tableau de recherche) ---
      { id: 15, x: 18, y: 64, cote: "gauche", parents: [6], court: "Constat 1", titre: "Constat 1 — Plus de candidats que de places", texte: ["Depuis 2025, le nombre de contrats d'apprentissage recule alors que le nombre de candidats reste élevé.", "Résultat : une concurrence accrue et de la frustration côté étudiants."], source: "Synthèse de mes recherches (Dares, Apec)" },
      { id: 17, x: 50, y: 65, cote: "centre", parents: [6], court: "Constat 3", titre: "Constat 3 — Des plateformes qui ne rapprochent pas", texte: ["Les plateformes actuelles rassemblent des offres, mais leur matching est insuffisant.", "Elles ne motivent pas non plus suffisamment les entreprises à recruter."], source: "Synthèse de mes recherches (analyse des plateformes)" },
      { id: 16, x: 82, y: 64, cote: "droite", parents: [6], court: "Constat 2", titre: "Constat 2 — Des entreprises freinées", texte: ["Les entreprises, surtout les TPE et PME, sont freinées par le coût, la baisse des aides publiques, le manque de temps et de ressources pour accompagner un alternant."], source: "Synthèse de mes recherches (France Apprentissage, L'Usine Nouvelle)" },
      // --- Ouverture : une nouvelle piste de problématique, centrée sur les étudiants ---
      { id: 18, x: 50, y: 77, cote: "centre", parents: [15, 16, 17], court: "Nouvelle piste", titre: "Ouverture — Ma problématique de projet", texte: ["Mes trois constats expliquent déjà en grande partie pourquoi la recherche est devenue difficile : ils répondent à ma première problématique.", "Je pars donc de ces constats pour chercher une réponse par le design :", "« Face à la concurrence accrue entre les étudiants, à la baisse des aides financières et aux limites des outils de matching actuels, comment le design numérique peut-il améliorer la mise en relation entre étudiants et entreprises dans le cadre de la recherche d'alternance ? »"], source: "Ma problématique de projet" },
      // --- La suite ---
      { id: 12, x: 50, y: 90, cote: "centre", parents: [18], court: "L'enquête", titre: "L'enquête de terrain", texte: ["Un questionnaire en ligne anonyme auprès des étudiants, puis des entretiens de 25 à 30 minutes avec des étudiants et quelques recruteurs.", "Objectif : comprendre, auprès des personnes concernées, où la mise en relation bloque, pour savoir ce que le design peut améliorer."], source: "Protocole d'enquête" },
    ],
  },
};
