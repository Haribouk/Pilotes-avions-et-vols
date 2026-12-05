// =====================================================
// Kata JS 10 — Pilotes, avions et vols
// Les questions du TP 7, en JavaScript.
// Suis les TODO dans l'ordre. pilotes, avions et vols viennent de avion.js.
// Chaque fonction RETOURNE son résultat : les affichages sont en bas du fichier.
// =====================================================


// ---------- Partie 1 — Sur une seule table ----------

// TODO 1 — Question 1
// Les numéros des pilotes en service et les villes de départ de leurs vols.
// Retourne un tableau d'objets { numPil, villeDep }.
function pilotesEtVillesDepart() {
    return vols.map(vol => ({ numPil: vol.numPil, villeDep: vol.villeDep }))
}


// TODO 2 — Question 2
// Les vols au départ d'Oslo allant à Paris et décollant avant 18 heures.
// Retourne les vols entiers.
function volsOsloParis() {
    return vols.filter(vol => vol.villeDep === "Oslo" && vol.villeAr === "Paris" && vol.heureDep < 18)
}


// ---------- Partie 2 — Jointures et calculs ----------

// TODO 3 — Les jointures
// trouverPilote(3) retourne l'objet du pilote numéro 3.
// trouverAvion(4) retourne l'objet de l'avion numéro 4.
function trouverPilote(numPil) {
    return pilotes.find(pilote => pilote.numPil === numPil)
}

function trouverAvion(numAvion) {
    return avions.find(avion => avion.numAvion === numAvion)
}


// TODO 4 — Question 3
// Les villes de départ des vols des pilotes habitant à Nice.
// Retourne un tableau de villes.
function villesDepartPilotesNice() {
    return vols.filter(vol => trouverPilote(vol.numPil).adresse === "Nice").map(vol => vol.villeDep)
}


// TODO 5 — Question 4
// a. dureeVol(vol) retourne la durée d'un vol, en heures.
// b. dureeMoyenneVersParis() retourne le temps moyen d'un vol à destination de Paris.
function dureeVol(vol) {
    return vol.heureAr - vol.heureDep
}

function dureeMoyenneVersParis() {
    const volsParis = vols.filter(vol => vol.villeAr === "Paris")
    let total = 0
    for (let i = 0; i < volsParis.length; i++) {
        total += dureeVol(volsParis[i])
    }
    return total / volsParis.length
}


// TODO 6 — Question 5
// Le nombre de vols de chaque pilote.
// Retourne un tableau d'objets { nomPil, nbVols }.
function nombreDeVolsParPilote() {
    return pilotes.map(pilote => ({ nomPil: pilote.nomPil, nbVols: vols.filter(vol => vol.numPil === pilote.numPil).length }))
}


// TODO 7 — Question 6
// Le nom des pilotes qui ont volé sur un avion localisé à Paris,
// chaque nom une seule fois. Retourne un tableau de noms.
function pilotesAvionsDeParis() {
    const nomsPilotes = []
    vols.filter(vol => trouverAvion(vol.numAvion).loc === "Paris").forEach(vol => {
        const noms = trouverPilote(vol.numPil).nomPil
        if (!nomsPilotes.includes(noms)) {
            nomsPilotes.push(noms)
        }
    })
    return nomsPilotes
}


// TODO 8 — Question 7
// Pour chaque avion, son nom et le nombre de vols effectués,
// y compris les avions qui n'ont fait aucun vol.
// Retourne un tableau d'objets { nomAvion, nbVols }.
function nombreDeVolsParAvion() {
    return avions.map(avion => ({ nomAvion: avion.nomAvion, nbVols: vols.filter(vol => vol.numAvion === avion.numAvion).length }))
}


// ---------- Affichages (ne pas modifier) ----------

console.log("Question 1")
console.table(pilotesEtVillesDepart())

console.log("Question 2")
console.table(volsOsloParis())

console.log("Question 3")
console.table(villesDepartPilotesNice())

console.log("Question 4")
console.log(dureeMoyenneVersParis())

console.log("Question 5")
console.table(nombreDeVolsParPilote())

console.log("Question 6")
console.table(pilotesAvionsDeParis())

console.log("Question 7")
console.table(nombreDeVolsParAvion())


// =====================================================
// Questions de recul (réponds en commentaire ici)
// 1. Non, car on utilise .map() donc tous les avions apparaissent dans le résultat, même ceux qui n'ont pas de vols.
// 2. La question 3 est plsu simple que se soit en SQL ou en JS. Mais le SQL reste plus simple car en JS, il y a des étapes en plus et il y a des fonctions en SQL qui n'existent pas en JS.
// 3. Avec un million de vols, ça fait des millions de comparaisons à faire donc l'exécution du programme deviendra plus lente.
// =====================================================
