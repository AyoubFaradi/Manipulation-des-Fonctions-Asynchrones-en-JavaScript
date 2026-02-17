/***********************
 * Partie 1 : setTimeout
 ***********************/

// Q1
function chargerProduits() {
  console.log("Chargement en cours...");

  setTimeout(() => {
    console.log("Produits chargés");
  }, 2000);
}

// Q2 (observer l'ordre)
chargerProduits();
console.log("Fin du script"); // s'affiche avant "Produits chargés"


/****************************
 * Partie 2 : Callbacks
 ****************************/

// Q3
function getProduits(callback) {
  setTimeout(() => {
    const produits = [
      { id: 1, nom: "PC Portable", prix: 9000 },
      { id: 2, nom: "Souris", prix: 150 },
      { id: 3, nom: "Clavier", prix: 300 }
    ];

    callback(produits);
  }, 2000);
}

// Q4
getProduits((produits) => {
  console.log("Produits (callback) :", produits);
});


/****************************
 * Partie 3 : Promises
 ****************************/

// Q5 + Q7
function getProduitsPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const produits = [
        { id: 1, nom: "PC Portable", prix: 9000 },
        { id: 2, nom: "Souris", prix: 150 },
        { id: 3, nom: "Clavier", prix: 300 }
      ];

      // Erreur aléatoire (simulation serveur)
      if (Math.random() > 0.5) {
        resolve(produits);
      } else {
        reject("Erreur serveur");
      }
    }, 2000);
  });
}

// Q6
getProduitsPromise()
  .then((produits) => {
    console.log("Produits (promise .then) :", produits);
  })
  .catch((err) => {
    console.error("Erreur (promise .catch) :", err);
  });


/****************************
 * Partie 4 : async / await
 ****************************/

// Q8
async function afficherProduits() {
  try {
    const produits = await getProduitsPromise();
    console.log("Produits (async/await) :", produits);
  } catch (error) {
    console.error("Erreur (async/await) :", error);
  }
}

// Test
afficherProduits();


/****************************
 * Partie 5 : DOM (bouton)
 ****************************/

// Fonction qui branche l’événement du bouton (Q9)
function activerBoutonDOM() {
  const btn = document.getElementById("btn");
  const resultat = document.getElementById("resultat");

  // Sécurité si l'HTML n'a pas les éléments
  if (!btn || !resultat) {
    console.warn("Bouton ou zone #resultat introuvable dans index.html");
    return;
  }

  btn.addEventListener("click", async () => {
    resultat.textContent = "Chargement...";

    try {
      const produits = await getProduitsPromise();

      resultat.innerHTML = "";
      produits.forEach((p) => {
        const ligne = document.createElement("div");
        ligne.textContent = `Nom : ${p.nom} - Prix : ${p.prix} DH`;
        resultat.appendChild(ligne);
      });
    } catch (err) {
      resultat.textContent = `Erreur : ${err}`;
    }
  });
}

// Exécuter la partie DOM seulement si on est dans un navigateur
if (typeof document !== "undefined") {
  // Attendre le chargement du DOM
  document.addEventListener("DOMContentLoaded", activerBoutonDOM);
}
