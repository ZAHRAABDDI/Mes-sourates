// ===== Les données (ne pas modifier) =====
const recitateurs = ["Al-Afasy", "Al-Husary", "Abdul Basit"];

const sourates = [
  { nom: "Al-Fatiha",  recitateur: "Al-Afasy",    duree: 1,  type: "mecquoise", favori: true },
  { nom: "Al-Mulk",    recitateur: "Al-Husary",   duree: 9,  type: "mecquoise", favori: false },
  { nom: "Yasin",      recitateur: "Abdul Basit", duree: 15, type: "mecquoise", favori: true },
  { nom: "Al-Hujurat", recitateur: "Al-Afasy",    duree: 8,  type: "médinoise", favori: true },
  { nom: "An-Nasr",    recitateur: "Al-Husary",   duree: 1,  type: "médinoise", favori: false }
];

const nouveautes = [
  { nom: "Al-Kahf", recitateur: "Al-Ghamidi", duree: 35, type: "mecquoise", favori: false }
];

//let fitreActive="tous"   //pour choisi tous pardefaut lorsque en refreche

// ======================================================
// PARTIE A · CONSOLE
// ======================================================




// 1. push · includes · join

if(!recitateurs.includes("Al-Ghamidi")){ 
   
      recitateurs.push("Al-Ghamidi")
      recitateurs.join(",")
    console.log(recitateurs);
  
 
}else if( !recitateurs.includes("Al-Afasy")){
        recitateurs.push("Al-Afasy")
          recitateurs.join(",")
        console.log(recitateurs);
    }
      // 2. for
    for(let i=0 ; i<=recitateurs.length;i++){
    
        console.log(`Récitateur ${i+1} : ${recitateurs[i]}`)
    }
   
    // 3. objet

    for(let i=0; i<sourates.length;i++ ){
        
    }
    console.log(`${sourates[1].nom}`);
    console.log(`${sourates[sourates.length-1]. duree}`);
    
    // 4. spread
    const tout =[...sourates,...nouveautes]
    console.log(tout);
    const copy = {...tout[0],favori:false};
    console.log(copy);
    console.log(tout[0]);

    
// 5. forEach
sourates .forEach((sourate,i)=>{
    
    console.log(`${i+1}. ${sourate.nom} . ${sourate.recitateur} (${sourate.duree} min ) ` );
})
// 6. map
const tabNom=sourates.map((sourate)=>{
    return sourate.nom
})
console.log(tabNom);

const tabNomMajuscule = sourates.map((sourate)=>{
    return`${sourate.nom.toUpperCase()}`
})
console.log(tabNomMajuscule);
const dureeSecond=sourates.map((sourate)=>{
    return sourate.duree*60;
})
console.log(dureeSecond);


// 7. filter
const sourateFilter=sourates.filter((sourate)=>(sourate.favori===true))
console.log(sourateFilter)
const sourateMedinoise=sourates.filter((sourate)=>(sourate.type==="médinoise"))
console.log(sourateMedinoise)
const dureeFilter=sourates.filter((sourate)=>(sourate.duree >3))
console.log(dureeFilter)

// 8. find
const sourateYasin=sourates.find((sourate)=>
    (sourate.nom==="Yasin")
)
console.log(sourateYasin.recitateur);

const sourateIntrouvable=sourates.find((sourate)=>
    (sourate.nom==="Inconnue"))

if(sourateIntrouvable){
    console.log(sourateIntrouvable)
}else{
    console.log("Introuvable");
}

// 9. reduce
const dureeTotal=sourates.reduce((acc,somme)=>
    (acc+somme.duree),0)
console.log(dureeTotal);
// const moyenneDuree= dureeTotal/sourates.length    
// console.log(moyenneDuree)
const moyenneDuree=sourates.reduce((acc,sourate)=>{
    return (acc+sourate.duree)
},0)/sourates.length
console.log(moyenneDuree);


// 10. filter → map → join
const mesFavoris=sourates.filter((sourate)=>sourate.favori===true)
.map((sourate)=>{
    return sourate.nom
})
.join(",")
console.log(`Mes favoris : ${mesFavoris}`);


// ======================================================
// PARTIE B · PAGE
// ======================================================

// 11. afficher(liste)
const list=document.querySelector("#liste")
function afficher(liste){
    list.replaceChildren("")
     list.innerHTML=liste.map((element)=>{
        return`
             
      <li class="flex items-center gap-3 p-3">
        <span class="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">📖</span>
        <div class="flex-1">
          <p class="font-semibold">${element.nom}</p>
          <p class="text-sm text-slate-500">${element.recitateur} · ${element.type}</p>
        </div>
        <span class="text-sm text-slate-500">${element.duree} min </span>
        <button class="coeur text-xl" data-nom="${element.nom}"> ${element.favori?"❤️":"🤍 "}</button> 
      </li>
   
        `
     }).join("")

     
     // 12. statistiques (dans afficher)
     
     const nombreSourates =document.querySelector("#nb")
     const duree=document.querySelector("#duree")
     const nombreFavoris=document.querySelector("#favoris")

    nombreSourates.textContent=liste.length

    const dureeTotal=liste.reduce((acc,somme)=>(acc+somme.duree),0)
    duree.textContent=dureeTotal

    const favoriSourates=liste.filter((sourate)=>(sourate.favori===true))
    nombreFavoris.textContent=favoriSourates.length;


}
afficher(sourates)


//gérer les favoris (ajouter ou supprimer des favoris)
 
list.addEventListener("click",(event)=>{
    const bouton = event.target.closest(".coeur");
    const sourate=sourates.find((element)=>{
        if (!bouton) return;
        return element.nom === bouton.dataset.nom
    })
    
    if (sourate.favori === true) {
    sourate.favori = false;
} else {
    sourate.favori = true;
}
afficher(sourates);
})




// 13. filtres

const boutonsFiltres = document.querySelectorAll(".filtre");
boutonsFiltres.forEach((button)=>{
    button.addEventListener("click",()=>{
boutonsFiltres.forEach((btn) => {
    btn.classList.remove("bg-emerald-500", "text-white");
    btn.classList.add("bg-white", "text-slate-700");
});

button.classList.remove("bg-white", "text-slate-700");
button.classList.add("bg-emerald-500", "text-white");

    // console.log(button.dataset.type)
    
if (button.dataset.type === "tous") {
    afficher(sourates);

} else if (button.dataset.type === "favoris") {
    const favoris = sourates.filter((sourate) => sourate.favori === true);
    afficher(favoris);
}

else if (button.dataset.type === "mecquoise") {
    const mecquoise=sourates.filter((sourate)=>sourate.type==="mecquoise")
    afficher(mecquoise);
}else if(button.dataset.type === "médinoise"){
    const medinoise=sourates.filter((sourate)=>sourate.type==="médinoise")
    afficher(medinoise)
}

    })


})

// 14. ajouter (submit)

const formulaire = document.getElementById("form")
const nomChamp = document.getElementById("nomChamp");
const recitateur = document.getElementById("recitateur");
const dureeChamp = document.getElementById("dureeChamp");
const type = document.getElementById("type");
const messageErreur = document.getElementById("erreur");

   formulaire.addEventListener("submit", (event) => {
    event.preventDefault();
    const nom = nomChamp.value;
    const nomRecitateur=recitateur.value;
    const typeSourate=type.value;
    const dureSourate=Number(dureeChamp.value)
    
    const noms = sourates.map((sourate)=>sourate.nom.trim().toLocaleLowerCase())
    if(nom.trim() === ""){
        messageErreur.textContent = "Veuillez saisir le nom de la sourate";
        messageErreur.classList.remove("hidden")

    } else if (nomRecitateur.trim() === "") {
    messageErreur.textContent = "Veuillez saisir le nom du réciteur";
    messageErreur.classList.remove("hidden");

} else if (noms.includes(nom.trim().toLocaleLowerCase())) {
    messageErreur.textContent = "Cette sourate existe déjà";
    messageErreur.classList.remove("hidden");

} else if (dureSourate <= 0) {
    messageErreur.textContent = "Veuillez saisir une durée valide";
    messageErreur.classList.remove("hidden");
}else{

    const nouvelleSourate = {
        nom: nom,
        recitateur: nomRecitateur,
        duree: dureSourate,
        type: typeSourate,
        favori: false
    };
     
    sourates.push(nouvelleSourate);
    afficher(sourates);
    formulaire.reset();
    messageErreur.classList.add("hidden");
}

});



