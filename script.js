let lives = 3;
let normalStep = 0;
let battleStep = 0;

// Texte Monde Normal
const normalTexts = [
  "Tu arrives devant une maison sombre. Quelle direction ?", 
  "Tu entends un bruit étrange. Que fais-tu ?", 
  "Un objet brille au sol. Le prends-tu ?", 
  "Une route est bloquée. Que fais-tu ?", 
  "Tu vois un portail mystérieux. L'ouvres-tu ?", 
  "Un chien aboie. Suis-le ?", 
  "Une lumière apparaît au loin. Vas-y ?", 
  "Un chemin se divise en deux. Choisis !", 
  "Tu trouves une clé étrange. La prends ?", 
  "Dernière étape du Monde Normal !"
];

const choices = [
  ["Gauche","Droite"],
  ["Courir","Se cacher"],
  ["Oui","Non"],
  ["Contourner","Forcer le passage"],
  ["Oui","Non"],
  ["Oui","Non"],
  ["Suivre","Ignorer"],
  ["Gauche","Droite"],
  ["Oui","Non"],
  ["Continuer","Revenir"]
];

// Texte Combat
const battleTexts = [
  "Vecna attaque ! Que fais-tu ?", 
  "Vecna tente de te piéger !", 
  "Il se rapproche !", 
  "Il tente un sort puissant !", 
  "Ton timing est crucial !", 
  "Il charge une attaque !", 
  "Il vacille un peu !", 
  "C'est presque fini !", 
  "Tu vois une ouverture !", 
  "Frappe finale !"
];

const battleChoices = Array(10).fill(["Esquiver","Attaquer"]);

// --- PHASE MONDE NORMAL ---
function startGame() {
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("normal").classList.remove("hidden");
  lives = 3;
  normalStep = 0;
  showNormalStep();
  document.body.classList.add("searching");
}

function showNormalStep() {
  if(normalStep >= normalTexts.length) {
    document.getElementById("normal").classList.add("hidden");
    document.getElementById("bravo").classList.remove("hidden");
    return;
  }
  document.getElementById("normal-text").innerText = normalTexts[normalStep];
  document.getElementById("choice1").innerText = choices[normalStep][0];
  document.getElementById("choice2").innerText = choices[normalStep][1];
  document.getElementById("lives-normal").innerText = lives;
}

document.getElementById("choice1").onclick = () => normalChoice();
document.getElementById("choice2").onclick = () => normalChoice();

function normalChoice() {
  if(Math.random()<0.2) {
    lives--;
    if(lives<=0){
      alert("Tu as perdu toutes les vies ! Recommence la phase de recherche.");
      lives = 3;
      normalStep = 0;
    }
  }
  normalStep++;
  showNormalStep();
}

// BRAVO
function showElevenMessage() {
  document.getElementById("bravo").classList.add("hidden");
  document.getElementById("eleven").classList.remove("hidden");
}

// Monde à l'Envers
function enterUpsideDown() {
  document.getElementById("eleven").classList.add("hidden");
  document.getElementById("upside").classList.remove("hidden");
  document.body.classList.remove("searching");
  document.body.style.background = "#220000";
}

// Combat final
function startBattle() {
  document.getElementById("upside").classList.add("hidden");
  document.getElementById("battle").classList.remove("hidden");
  lives = 3;
  battleStep = 0;
  showBattleStep();
}

function showBattleStep() {
  if(battleStep >= battleTexts.length) {
    document.getElementById("battle").classList.add("hidden");
    document.getElementById("end").classList.remove("hidden");
    return;
  }
  document.getElementById("battle-text").innerText = battleTexts[battleStep];
  document.getElementById("attack1").innerText = battleChoices[battleStep][0];
  document.getElementById("attack2").innerText = battleChoices[battleStep][1];
  document.getElementById("lives-battle").innerText = lives;
}

document.getElementById("attack1").onclick = () => battleChoice();
document.getElementById("attack2").onclick = () => battleChoice();

function battleChoice() {
  if(Math.random()<0.3) {
    lives--;
    if(lives<=0){
      alert("Tu as perdu toutes les vies ! Recommence le combat.");
      lives = 3;
      battleStep = 0;
    }
  }
  battleStep++;
  showBattleStep();
}
