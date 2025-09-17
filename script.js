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

btnAjouter.addEventListener("click", () => {
  let newLabel = document.createElement("ion-label");
  newLabel.textContent = `${inpIntitule.value} : ${inpMontant.value} $`;

  let newBadge = document.createElement("ion-badge");
  newBadge.className = "category-badge";
  newBadge.color = categoriesConfig[categorie.value]["color"]; // ou .color
  newBadge.textContent = `${categoriesConfig[categorie.value]["emoji"]} ${
    categorie.value
  }`;

  let newItem = document.createElement("ion-item");
  newItem.appendChild(newBadge);
  newItem.appendChild(newLabel);

  listeDepenses.appendChild(newItem);

  //total += Number(inpMontant.value);
  total += +inpMontant.value;
  spanTotal.textContent = `${total} $`;
});

// let btnAjouter = document.getElementById("btn-add");
// let inpIntitule = document.getElementById("intitule").value;
// let inpMontant = document.getElementById("montant").value;
// let categorie = document.getElementById("categorie").value;

// btnAjouter.addEventListener("click", () => {
//   console.log(inpIntitule, inpMontant, categorie);
// });
