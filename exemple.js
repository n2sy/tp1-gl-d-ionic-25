function Etudiant(prenom, nom) {
  this.prenom = prenom;
  this.nom = nom;
}

let e1 = new Etudiant("Eya", "Ben Attig");
e1.age = 23;
let e2 = new Etudiant("Yosri", "Harrabi");
delete e2.nom;

console.log(e1, e2);
