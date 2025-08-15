
//Aloitus taulukko ja elementtien käsittely
let kaverit = []

const nimisarake = document.getElementById("nimisarake");
const lista = document.getElementById("lista");

//Tapahtumat ja napit

document.getElementById("Lisaa kaveri").addEventListener("click", () => {
    const nimi = nimisarake.value.trim(); 
    if (nimi && !kaverit.includes(nimi)) {
        kaverit.push(nimi);
        paivita();
        nimisarake.value = '';
    }
});

document.getElementById("Poista").addEventListener("click", () => {
    const nimi = nimisarake.value.trim();
    kaverit = kaverit.filter(n => n !== nimi);
    paivita();
    nimisarake.value = '';
});

document.getElementById("Lajittele").addEventListener("click", () => {
    kaverit.sort((a, b) => a.localeCompare(b));
    paivita();
});

function paivita() {
    lista.innerHTML = "<ul>" + 
    kaverit.map(n => `<li>${n}</li>`).join('') + 
    "</ul>";
}

