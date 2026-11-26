const animalForm = document.getElementById("animalForm");
const animalName = document.getElementById("animalName");
const animalSpecies = document.getElementById("animalSpecies");
const careNote = document.getElementById("careNote");
const nameError = document.getElementById("nameError");
const speciesError = document.getElementById("speciesError");
const noteError = document.getElementById("noteError");
const formResult = document.getElementById("formResult");

const STORAGE_KEY = "ws05Animal";

function setError(input, span, message) {
    span.textContent = message;
    input.classList.toggle("invalid", message !== "");
}

// Exercises 1 and 3
animalForm.addEventListener("submit", function (event) {
    event.preventDefault();

    setError(animalName, nameError, "");
    setError(animalSpecies, speciesError, "");
    setError(careNote, noteError, "");
    formResult.textContent = "";

    const name = animalName.value.trim();
    const species = animalSpecies.value.trim();
    const note = careNote.value.trim();

    let valid = true;
    if (name === "") {
        setError(animalName, nameError, "Anna eläimen nimi.");
        valid = false;
    }
    if (species === "") {
        setError(animalSpecies, speciesError, "Anna laji.");
        valid = false;
    }
    if (note.length < 1 || note.length > 150) {
        setError(careNote, noteError, "Hoito-ohjeen pituus: 1–150 merkkiä.");
        valid = false;
    }
    if (!valid) return;

    formResult.textContent = `Lisätty: ${name} (${species}) – ${note}`;

    const animal = { name, species, note };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(animal));
    loadAnimal();
    animalForm.reset();
});

// Harjoitus 2
const sponsorForm = document.getElementById("sponsorForm");
const animalType = document.getElementById("animalType");
const yearsInput = document.getElementById("years");
const cost = document.getElementById("cost");
const discountMessage = document.getElementById("discountMessage");

sponsorForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const fee = Number(animalType.value);
    const years = Number(yearsInput.value);

    if (!Number.isInteger(years) || years < 1) {
        cost.textContent = "Total: not calculated yet.";
        discountMessage.textContent = "Anna positiivinen kokonaisluku vuosiksi.";
        return;
    }

    const base = fee * years;
    let total = base;
    const parts = [];

    if (years > 2) {
        total = total * 0.8;
        parts.push("20 % alennus");
    }
    if (years >= 5) {
        total = total - 5;
        parts.push("lisäalennus 5 €");
    }

    cost.textContent = `Total: ${total.toFixed(2)} €`;
    discountMessage.textContent = parts.length
        ? `Alennus: ${parts.join(" + ")} (${(base - total).toFixed(2)} €)`
        : "Ei alennusta.";
});

// exercise 4
const loadButton = document.getElementById("loadAnimal");
const clearButton = document.getElementById("clearAnimal");
const savedAnimal = document.getElementById("savedAnimal");

function loadAnimal() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
        savedAnimal.textContent = "No saved animal yet";
        return;
    }
    try {
        const animal = JSON.parse(raw);
        savedAnimal.textContent =
            `Name: ${animal.name}\nSpecies: ${animal.species}\nNote: ${animal.note}`;
    } catch (e) {
        savedAnimal.textContent = "Saved data is broken.";
    }
}

loadButton.addEventListener("click", loadAnimal);
clearButton.addEventListener("click", function () {
    localStorage.removeItem(STORAGE_KEY);
    loadAnimal();
});

loadAnimal();