document.addEventListener("DOMContentLoaded", () => {
  const generateBtn = document.getElementById("generate-btn");
  const historyList = document.getElementById("history-list");

  let sujets = [];
  let verbes = [];
  let complements = [];
  const generatedSentences = new Set();

  // Chargement initial du fichier CSV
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

  // Tirer un élément aléatoire dans un tableau
  const getRandomElement = (array) =>
    array[Math.floor(Math.random() * array.length)];

  // Génération au clic
  generateBtn.addEventListener("click", () => {
    if (
      sujets.length === 0 ||
      verbes.length === 0 ||
      complements.length === 0
    ) {
      alert("Les données CSV ne sont pas encore chargées.");
      return;
    }

    // Vérification de la limite théorique de combinaisons uniques
    const maxCombinations = sujets.length * verbes.length * complements.length;

    if (generatedSentences.size >= maxCombinations) {
      alert("Toutes les combinaisons uniques possibles ont été générées !");
      generateBtn.disabled = true;
      return;
    }

    let sentence = "";

    // Boucle tant que la phrase tirée existe déjà dans le Set
    do {
      const randomSujet = getRandomElement(sujets);
      const randomVerbe = getRandomElement(verbes);
      const randomComplement = getRandomElement(complements);
      sentence = `${randomSujet} ${randomVerbe} ${randomComplement}.`;
    } while (generatedSentences.has(sentence));

    // Ajout de la nouvelle phrase unique au Set
    generatedSentences.add(sentence);

    // Insertion du li en haut de la liste (prepend)
    const li = document.createElement("li");
    li.textContent = sentence;
    historyList.prepend(li);
  });
});
