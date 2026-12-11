(() => {
  const D = window.WEBDOC;
  const $ = (s, el = document) => el.querySelector(s);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ramp = (a, b, v) => clamp((v - a) / (b - a));

  // ---------- Textes ----------
  document.querySelectorAll("[data-txt]").forEach((el) => {
    el.textContent = el.dataset.txt.split(".").reduce((o, k) => (o ? o[k] : ""), D) || "";
  });
  const img = $("#image-cadre");
  img.src = typeof D.image === "string" ? D.image : D.image.src;
  img.alt = D.image.titre || "";
  const question = $(".question");

  // ---------- Déroulé (en hauteurs d'écran) ----------
  const ETAPES = [
    ["titre", 1.0], ["versImage", 1.0], ["image", 1.2], ["versStats", 0.8], ["stats", 3.6],
    ["versFrise", 0.6], ["frise", 4.8], ["versEcoleTravail", 0.8], ["ecoleTravail", 2.4],
    ["versReseau", 1.0], ["reseau", 0.5],
  ];
  const E = {};
  let total = 0;
  for (const [nom, duree] of ETAPES) { E[nom] = { debut: total, fin: total + duree, duree }; total += duree; }

  // ---------- Statistiques ----------
  const plan = $("#plan-stats");
  const VITESSE = { grande: 1.25, moyenne: 1.0, petite: 0.75 };
  const PARCOURS = 380; // en % de hauteur d'écran
  const stats = D.stats.map((s, i, tab) => {
    const el = document.createElement("div");
    el.className = `stat ${s.taille}`;
    el.style.left = `${s.x}vw`;
    el.innerHTML = `<span class="chiffre"></span><span class="texte"></span><span class="source"></span>`;
    el.querySelector(".chiffre").textContent = s.chiffre;
    el.querySelector(".texte").textContent = s.texte;
    el.querySelector(".source").textContent = s.source;
    plan.appendChild(el);
    const vitesse = VITESSE[s.taille] || 1;
    // Chaque statistique passe au centre de l'écran à tour de rôle
    const passage = 0.12 + (i * 0.76) / Math.max(1, tab.length - 1);
    return { el, vitesse, depart: 38 + passage * PARCOURS * vitesse };
  });

  // ---------- Frise ----------
  const piste = $("#piste-frise");
  const ligne = $(".ligne-frise");
  const remplie = $(".ligne-remplie");
  const dates = D.frise.dates.map((d) => {
    const el = document.createElement("div");
    el.className = "date";
    el.innerHTML = `<div class="annee"></div><p class="titre"></p><p class="texte"></p>`;
    el.querySelector(".annee").textContent = d.annee;
    el.querySelector(".titre").textContent = d.titre;
    el.querySelector(".texte").textContent = d.texte;
    piste.appendChild(el);
    return el;
  });
  let ecart = 0, debutFrise = 0;
  function placerFrise() {
    const vw = innerWidth / 100;
    ecart = 42 * vw; debutFrise = 50 * vw;
    dates.forEach((el, i) => { el.style.left = `${debutFrise + i * ecart}px`; });
    const longueur = debutFrise + (dates.length - 1) * ecart + 22 * vw;
    ligne.style.width = `${longueur}px`;
    piste.style.width = `${longueur + 50 * vw}px`;
  }

  // ---------- L'école et le travail ----------
  const trait = $(".trait-et");
  const centreET = $(".centre-et");
  function remplirColonne(sel, items) {
    const ul = $(`${sel} ul`);
    return items.map((it) => {
      const li = document.createElement("li");
      li.className = "item-et";
      li.innerHTML = `<span class="repere"></span><span class="texte"></span><span class="source"></span>`;
      li.querySelector(".repere").textContent = it.repere;
      li.querySelector(".texte").textContent = it.texte;
      li.querySelector(".source").textContent = it.source || "";
      ul.appendChild(li);
      return li;
    });
  }
  const itemsEcole = remplirColonne("#col-ecole", D.ecoleTravail.ecole.items);
  const itemsTravail = remplirColonne("#col-travail", D.ecoleTravail.travail.items);
  const lignesET = Math.max(itemsEcole.length, itemsTravail.length);
  const REVELE_ET = 1.8; // durée (en écrans) pendant laquelle les lignes apparaissent

  // ---------- Dernier écran : étudiants à gauche, entreprises à droite ----------
  // Au départ, seuls les deux ronds « racines » sont visibles. Quand on ferme le fichier d'un rond,
  // les ronds dont tous les « parents » ont été lus apparaissent. Les ronds du centre (liés aux deux côtés)
  // s'installent dans un trou qui s'ouvre dans le trait.
  const SVG = "http://www.w3.org/2000/svg";
  const reseau = $("#reseau");
  const svg = $("#liens");
  const traitSvg = $("#trait-svg");
  const traitReseau = $(".trait-reseau");
  const points = new Map();
  D.reseau.points.forEach((p, i) => {
    const racine = !(p.parents && p.parents.length);
    const b = document.createElement("button");
    b.type = "button";
    b.className = `rond ${p.cote || ""} ${racine ? "racine" : "debloquable"}`;
    b.style.left = `${p.x}%`; b.style.top = `${p.y}%`;
    b.setAttribute("aria-label", p.titre);
    b.innerHTML = `<span class="nom"></span>`;
    b.querySelector(".nom").textContent = p.court;
    b.addEventListener("click", () => ouvrir(p, i));
    reseau.appendChild(b);
    points.set(p.id, { ...p, parents: p.parents || [], bouton: b, vu: false, rang: i, racine, visible: racine, trou: 0 });
  });
  // Un lien part de chaque parent vers le rond qu'il débloque
  const liens = [];
  for (const p of points.values()) {
    for (const id of p.liens || p.parents) {
      const pa = points.get(id);
      if (!pa) continue;
      // Pas de lien qui traverse le trait d'un côté à l'autre : le lien passe par les ronds du centre
      const opposes = (pa.cote === "gauche" && p.cote === "droite") || (pa.cote === "droite" && p.cote === "gauche");
      if (opposes) continue;
      const l = document.createElementNS(SVG, "line");
      l.setAttribute("x1", pa.x); l.setAttribute("y1", pa.y);
      l.setAttribute("x2", p.x); l.setAttribute("y2", p.y);
      svg.appendChild(l);
      liens.push({ l, a: id, b: p.id });
    }
  }

  // Le trait du milieu, découpé en morceaux pour laisser des trous autour des ronds du centre
  function dessinerTrait() {
    const h = reseau.clientHeight || 1;
    const r = (points.get(D.reseau.points.find((p) => p.cote === "centre")?.id)?.bouton.offsetHeight || 46) / 2;
    const haut = ((r + 8) / h) * 100;   // au-dessus du rond
    const bas = ((r + 8) / h) * 100;    // en dessous (le nom des ronds du centre est à droite)
    const trous = [...points.values()]
      .filter((p) => p.cote === "centre" && p.trou > 0.01)
      .map((p) => [p.y - haut * p.trou, p.y + bas * p.trou])
      .sort((a, b) => a[0] - b[0]);
    const morceaux = [];
    let y = 0;
    for (const [a, b] of trous) { if (a > y) morceaux.push([y, a]); y = Math.max(y, b); }
    if (y < 100) morceaux.push([y, 100]);
    traitSvg.replaceChildren(...morceaux.map(([a, b]) => {
      const l = document.createElementNS(SVG, "line");
      l.setAttribute("x1", 50); l.setAttribute("x2", 50); l.setAttribute("y1", a); l.setAttribute("y2", b);
      return l;
    }));
  }
  let trousEnCours = false;
  function animerTrous() {
    let encore = false;
    for (const p of points.values()) {
      if (p.cote !== "centre") continue;
      const cible = p.visible ? 1 : 0;
      const d = cible - p.trou;
      if (Math.abs(d) > 0.005) { p.trou += d * 0.14; encore = true; } else p.trou = cible;
    }
    dessinerTrait();
    if (encore) requestAnimationFrame(animerTrous); else trousEnCours = false;
  }
  function lancerTrous() { if (!trousEnCours) { trousEnCours = true; requestAnimationFrame(animerTrous); } }

  const compteur = $("#compteur");
  function majReseau() {
    // 1. Quels ronds sont débloqués ? (tous leurs parents ont été lus)
    for (const p of points.values()) {
      if (p.racine) continue;
      p.visible = p.parents.every((id) => points.get(id)?.vu);
      if (!p.visible) p.vu = false;
      p.bouton.style.setProperty("--s", p.visible ? 1 : 0);
      p.bouton.classList.toggle("cache", !p.visible);
      p.bouton.tabIndex = p.visible ? 0 : -1;
      p.bouton.setAttribute("aria-hidden", p.visible ? "false" : "true");
    }
    // 2. État lu / non lu, liens visibles et liens verts
    let n = 0;
    for (const p of points.values()) { p.bouton.classList.toggle("vu", p.vu); if (p.vu) n++; }
    for (const { l, a, b } of liens) {
      l.classList.toggle("visible", points.get(b).visible);
      l.classList.toggle("vert", points.get(a).vu && points.get(b).vu);
    }
    const tot = points.size;
    compteur.textContent = n === tot ? "Tous les points ont été explorés ✓" : `${n} / ${tot} points explorés`;
    compteur.classList.toggle("fini", n === tot);
    // 3. Les trous du trait s'ouvrent (ou se referment) autour des ronds du centre
    lancerTrous();
  }
  $("#reinit").addEventListener("click", () => { for (const p of points.values()) p.vu = false; majReseau(); });

  // ---------- Le « petit fichier » ----------
  const fichier = $("#fichier");
  let pointOuvert = null;
  function ouvrir(p, i) {
    pointOuvert = points.get(p.id);
    $("#fichier-nom").textContent = `${String(i + 1).padStart(2, "0")} — ${p.court}.txt`;
    $("#fichier-titre").textContent = p.titre;
    const texte = $("#fichier-texte");
    texte.replaceChildren(...p.texte.map((t) => { const e = document.createElement("p"); e.textContent = t; return e; }));
    $("#fichier-source").textContent = p.source ? `Source : ${p.source}` : "";
    fichier.hidden = false;
    $(".fichier-fermer").focus();
  }
  function fermer() {
    if (fichier.hidden) return;
    fichier.hidden = true;
    if (pointOuvert) { pointOuvert.vu = true; majReseau(); pointOuvert.bouton.focus(); }
    pointOuvert = null;
  }
  fichier.querySelectorAll("[data-fermer]").forEach((el) => el.addEventListener("click", fermer));

  // ---------- Rendu au défilement ----------
  const calques = {
    titre: $("#calque-titre"), image: $("#calque-image"), stats: $("#calque-stats"),
    frise: $("#calque-frise"), et: $("#calque-et"), reseau: $("#calque-reseau"),
  };
  const indice = $("#indice-scroll");
  const barre = $("#barre");
  const montrer = (el, o) => { el.style.opacity = o; el.classList.toggle("actif", o > 0.6); };

  function rendu() {
    const s = scrollY / innerHeight;

    // 1. Titre : disparaît sur place
    const oTitre = 1 - ramp(E.versImage.debut, E.versImage.debut + 0.6, s);
    montrer(calques.titre, oTitre);
    calques.titre.style.transform = `scale(${1 - 0.03 * (1 - oTitre)})`;
    calques.titre.style.filter = oTitre < 1 ? `blur(${(1 - oTitre) * 6}px)` : "";

    // 2. Ma question de départ : elle monte doucement à l'écran, puis s'efface
    const entree = ramp(E.versImage.debut + 0.2, E.versImage.fin, s);
    const oImage = entree * (1 - ramp(E.versStats.debut, E.versStats.fin, s));
    montrer(calques.image, oImage);
    question.style.transform = `translateY(${(1 - entree) * 30}px) scale(${0.96 + 0.04 * entree})`;

    // 3. Statistiques qui défilent (les grandes plus vite, comme si elles étaient plus proches)
    const oStats = ramp(E.versStats.debut + 0.3, E.versStats.fin, s) * (1 - ramp(E.versFrise.debut, E.versFrise.fin, s));
    montrer(calques.stats, oStats);
    if (oStats > 0) {
      const p = ramp(E.versStats.debut, E.versFrise.fin, s);
      for (const st of stats) st.el.style.transform = `translate3d(0, ${st.depart - p * PARCOURS * st.vitesse}vh, 0)`;
    }

    // 4. Frise horizontale
    const oFrise = ramp(E.versFrise.debut, E.versFrise.fin, s) * (1 - ramp(E.versEcoleTravail.debut, E.versEcoleTravail.debut + 0.5, s));
    montrer(calques.frise, oFrise);
    if (oFrise > 0) {
      const q = ramp(E.frise.debut, E.frise.fin, s);
      const decalage = q * (dates.length - 1) * ecart;
      piste.style.transform = `translate3d(${-decalage}px, 0, 0)`;
      remplie.style.width = `${debutFrise + decalage}px`;
      dates.forEach((el, i) => el.classList.toggle("vue", q >= i / (dates.length - 1) - 0.03));
    }

    // 5. L'école et le travail : le trait se dessine, puis les informations apparaissent deux par deux
    const oET = ramp(E.versEcoleTravail.debut + 0.3, E.versEcoleTravail.fin, s) * (1 - ramp(E.versReseau.debut, E.versReseau.debut + 0.5, s));
    montrer(calques.et, oET);
    if (oET > 0) {
      trait.style.setProperty("--t", ramp(E.versEcoleTravail.debut + 0.3, E.ecoleTravail.debut + 0.2, s).toFixed(3));
      const r = ramp(E.ecoleTravail.debut, E.ecoleTravail.debut + REVELE_ET, s);
      for (let i = 0; i < lignesET; i++) {
        const vu = s >= E.ecoleTravail.debut && r >= i / lignesET;
        itemsEcole[i]?.classList.toggle("vu", vu);
        itemsTravail[i]?.classList.toggle("vu", vu);
      }
      centreET.classList.toggle("vu", r >= 1);
    }

    // 6. Dernier écran : le trait se dessine, puis les deux ronds de départ apparaissent
    const oReseau = ramp(E.versReseau.debut + 0.3, E.versReseau.fin, s);
    montrer(calques.reseau, oReseau);
    if (oReseau > 0) {
      const r = ramp(E.versReseau.debut + 0.3, E.reseau.fin, s);
      traitReseau.style.setProperty("--t", ramp(0, 0.6, r).toFixed(3));
      for (const p of points.values()) {
        if (p.racine) p.bouton.style.setProperty("--s", ramp(0.45, 0.95, r).toFixed(3));
      }
    }

    indice.style.opacity = 1 - ramp(0, 0.4, s);
    barre.style.width = `${(s / total) * 100}%`;
  }

  let enAttente = false;
  addEventListener("scroll", () => {
    if (enAttente) return;
    enAttente = true;
    requestAnimationFrame(() => { enAttente = false; rendu(); });
  }, { passive: true });

  // Réduit la taille du texte de l'écran « école / travail » jusqu'à ce que tout tienne dans l'écran
  // Chaque date « école » est à la même hauteur que la date « travail » qui lui fait face
  function alignerPaires() {
    for (let i = 0; i < lignesET; i++) {
      const a = itemsEcole[i], b = itemsTravail[i];
      if (a) a.style.minHeight = ""; if (b) b.style.minHeight = "";
    }
    for (let i = 0; i < lignesET; i++) {
      const a = itemsEcole[i], b = itemsTravail[i];
      const h = Math.max(a?.offsetHeight || 0, b?.offsetHeight || 0);
      if (a) a.style.minHeight = `${h}px`; if (b) b.style.minHeight = `${h}px`;
    }
  }

  function ajusterEcoleTravail() {
    const c = calques.et;
    let fs = Math.min(20, Math.max(13, innerHeight / 52));
    c.style.setProperty("--fs", `${fs}px`);
    alignerPaires();
    while (c.scrollHeight > c.clientHeight + 1 && fs > 9) {
      fs -= 0.5;
      c.style.setProperty("--fs", `${fs}px`);
      alignerPaires();
    }
  }

  function dimensionner() {
    $("#defilement").style.height = `${(total + 1) * innerHeight}px`;
    ajusterEcoleTravail();
    placerFrise();
    dessinerTrait();
    rendu();
  }
  addEventListener("resize", dimensionner);

  // ---------- Navigation au clavier / à la télécommande de présentation ----------
  // Flèches, Espace, Page suivante/précédente : passe à l'étape suivante. F : plein écran. Échap : ferme le fichier.
  const arrets = [
    E.titre.debut,
    E.image.debut + 0.3,
    E.stats.debut + 0.6, E.stats.debut + 2.2,
    ...dates.map((_, i) => E.frise.debut + (i / (dates.length - 1)) * E.frise.duree),
    // L'école et le travail : un arrêt par ligne (école + travail), puis la phrase de conclusion
    ...Array.from({ length: lignesET }, (_, i) => E.ecoleTravail.debut + (i / lignesET) * REVELE_ET + 0.02),
    E.ecoleTravail.debut + REVELE_ET + 0.05,
    total,
  ];
  function allerA(sens) {
    const s = scrollY / innerHeight;
    const cible = sens > 0 ? arrets.find((a) => a > s + 0.05) : [...arrets].reverse().find((a) => a < s - 0.05);
    if (cible !== undefined) scrollTo({ top: cible * innerHeight, behavior: "smooth" });
  }
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") { fermer(); return; }
    if (!fichier.hidden) return;
    const surBouton = document.activeElement?.tagName === "BUTTON";
    if (["ArrowDown", "ArrowRight", "PageDown"].includes(e.key) || (e.key === " " && !surBouton)) { e.preventDefault(); allerA(1); }
    else if (["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); allerA(-1); }
    else if (e.key.toLowerCase() === "f" && !e.ctrlKey && !e.metaKey) {
      if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.();
    }
  });

  majReseau();
  dimensionner();
  document.fonts?.ready.then(ajusterEcoleTravail); // les polices changent la hauteur du texte une fois chargées
})();
