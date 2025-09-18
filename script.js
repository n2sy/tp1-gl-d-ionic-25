let btnAjouter = document.getElementById("btn-add");
let inpIntitule = document.getElementById("intitule");
let inpMontant = document.getElementById("montant");
let categorie = document.getElementById("categorie");
let listeDepenses = document.getElementById("liste-dep");
let spanTotal = document.getElementById("total-dep");

const categoriesConfig = {
  alimentation: { emoji: "🍽️", label: "Alimentation", color: "success" },
  transport: { emoji: "🚗", label: "Transport", color: "primary" },
  loisirs: { emoji: "🎮", label: "Loisirs", color: "warning" },
  sante: { emoji: "⚕️", label: "Santé", color: "danger" },
  education: { emoji: "📚", label: "Éducation", color: "tertiary" },
  autres: { emoji: "📦", label: "Autres", color: "secondary" },
};

let total = 0;
let showPasDeDepenses = true;

btnAjouter.addEventListener("click", () => {
  if (
    !inpIntitule.value.trim().length ||
    !inpMontant.value.length ||
    !categorie.value.length
  ) {
    afficherAlerteErreur();
    return;
  }

  if (showPasDeDepenses) {
    listeDepenses.innerHTML = "";
    showPasDeDepenses = false;
  }
  let newLabel = document.createElement("ion-label");
  newLabel.textContent = `${inpIntitule.value} : ${inpMontant.value} $`;

  let newBadge = document.createElement("ion-badge");
  newBadge.className = "category-badge";
  newBadge.color = categoriesConfig[categorie.value]["color"]; // ou .color
  newBadge.textContent = `${categoriesConfig[categorie.value]["emoji"]} ${
    categorie.value
  }`;

  let newIcon = document.createElement("ion-icon");
  newIcon.name = "close-outline";
  newIcon.color = "danger";

  let newItem = document.createElement("ion-item");
  newItem.appendChild(newBadge);
  newItem.appendChild(newLabel);
  newItem.appendChild(newIcon);
  newItem.nidhal = inpMontant.value;

  newIcon.addEventListener("click", () => {
    supprimerDepense(newItem);
  });

  listeDepenses.appendChild(newItem);

  //total += Number(inpMontant.value);
  total += +inpMontant.value;
  spanTotal.textContent = `${total} $`;

  reInit();
});

function reInit() {
  inpIntitule.value = "";
  inpMontant.value = "";
  categorie.value = "";
}

document.getElementById("btn-reset").addEventListener("click", reInit);

async function supprimerDepense(itemToDelete) {
  console.log(itemToDelete);

  const alert = document.createElement("ion-alert");
  alert.message = "Que voulez-vous faire ?";
  alert.header = "Supprimer une dépense";
  alert.buttons = [
    {
      text: "Supprimer cette dépense",
      handler: () => {
        listeDepenses.removeChild(itemToDelete);
        total = total - itemToDelete.nidhal;
        spanTotal.textContent = `${total} $`;
      },
    },
    {
      text: "Supprimer toutes les dépenses",
      handler: () => {
        listeDepenses.innerHTML = `  <ion-item>
            <ion-badge class="category-badge" color="medium"
              >💼 Aucune dépense</ion-badge
            >
            <ion-label>Aucune dépense enregistrée</ion-label>
          </ion-item>`;
        total = 0;
        spanTotal.textContent = `${total} $`;
      },
    },
    {
      text: "Annuler",
      role: "cancel",
    },
  ];

  document.body.appendChild(alert);
  await alert.present();
}
async function afficherAlerteErreur() {
  const alert = document.createElement("ion-alert");
  alert.message = "Veuillez remplir les trois champs";
  alert.header = "Erreur de saisie";
  alert.buttons = ["Ok"];

  document.body.appendChild(alert);
  await alert.present();
}

// let btnAjouter = document.getElementById("btn-add");
// let inpIntitule = document.getElementById("intitule").value;
// let inpMontant = document.getElementById("montant").value;
// let categorie = document.getElementById("categorie").value;

// btnAjouter.addEventListener("click", () => {
//   console.log(inpIntitule, inpMontant, categorie);
// });
