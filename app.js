document.addEventListener("DOMContentLoaded", () => {
  const generateBtn = document.getElementById("generate-btn");
  const resetBtn = document.getElementById("reset-btn");
  const historyList = document.getElementById("history-list");

  const STORAGE_KEY = "generated_sentences_v3";

  let sujets = [];
  let verbes = [];
  let complements = [];

  // Récupération des phrases sauvegardées dans le localStorage
  let savedSentences = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  const generatedSentences = new Set(savedSentences);

  // Helper pour insérer une phrase dans l'interface
  const addSentenceToDOM = (sentenceText) => {
    const li = document.createElement("li");
    li.textContent = sentenceText;
    historyList.prepend(li);
  };

  // Chargement initial du DOM avec les phrases déjà sauvegardées
  savedSentences.forEach((sentence) => addSentenceToDOM(sentence));

  // Chargement unique des données depuis le fichier CSV
  fetch("jeu-des-phrases.csv")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Erreur réseau : ${response.status}`);
      }
      return response.text();
    })
    .then((csvText) => {
      const lines = csvText
        .trim()
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0);

      const dataLines = lines.slice(1);

      dataLines.forEach((line) => {
        const parts = line.split(",");
        if (parts.length >= 3) {
          sujets.push(parts[0].trim());
          verbes.push(parts[1].trim());
          complements.push(parts.slice(2).join(",").trim());
        }
      });
    })
    .catch((error) => {
      console.error("Erreur lors du chargement du CSV :", error);
    });

  const getRandomElement = (array) =>
    array[Math.floor(Math.random() * array.length)];

  // Génération d'une nouvelle phrase sans doublons
  generateBtn.addEventListener("click", () => {
    if (
      sujets.length === 0 ||
      verbes.length === 0 ||
      complements.length === 0
    ) {
      alert("Les données CSV ne sont pas encore chargées.");
      return;
    }

    const maxCombinations = sujets.length * verbes.length * complements.length;

    if (generatedSentences.size >= maxCombinations) {
      alert("Toutes les combinaisons uniques possibles ont été générées !");
      generateBtn.disabled = true;
      return;
    }

    let sentence = "";

    do {
      const randomSujet = getRandomElement(sujets);
      const randomVerbe = getRandomElement(verbes);
      const randomComplement = getRandomElement(complements);
      sentence = `${randomSujet} ${randomVerbe} ${randomComplement}.`;
    } while (generatedSentences.has(sentence));

    // Enregistrement dans le Set et dans le localStorage
    generatedSentences.add(sentence);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(Array.from(generatedSentences)),
    );

    // Ajout à l'affichage
    addSentenceToDOM(sentence);
  });

  // Action de réinitialisation (Reset)
  resetBtn.addEventListener("click", () => {
    if (
      confirm("Voulez-vous vraiment réinitialiser l'historique des phrases ?")
    ) {
      generatedSentences.clear();
      localStorage.removeItem(STORAGE_KEY);
      historyList.innerHTML = "";
      generateBtn.disabled = false;
    }
  });
});
