document.addEventListener("DOMContentLoaded", () => {
  const sentenceElement =
    document.getElementById("sentence") ||
    document.getElementById("sentence-container");

  // Récupération du CSV via fetch
  fetch("jeu-des-phrases.csv")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Erreur réseau : ${response.status}`);
      }
      return response.text();
    })
    .then((csvText) => {
      // Découpage et nettoyage des lignes
      const lines = csvText
        .trim()
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0);

      // Ignorer la ligne d'en-tête (Sujet,Verbe,Complément)
      const dataLines = lines.slice(1);

      if (dataLines.length === 0) {
        if (sentenceElement)
          sentenceElement.textContent = "Aucune donnée disponible.";
        return;
      }

      const sujets = [];
      const verbes = [];
      const complements = [];

      // Distribution des mots dans 3 tableaux distincts
      dataLines.forEach((line) => {
        const parts = line.split(",");
        if (parts.length >= 3) {
          sujets.push(parts[0].trim());
          verbes.push(parts[1].trim());
          complements.push(parts.slice(2).join(",").trim());
        }
      });

      // Tirage aléatoire indépendant dans chaque colonne
      const randomSujet = sujets[Math.floor(Math.random() * sujets.length)];
      const randomVerbe = verbes[Math.floor(Math.random() * verbes.length)];
      const randomComplement =
        complements[Math.floor(Math.random() * complements.length)];

      // Assemblage et affichage
      if (sentenceElement) {
        sentenceElement.textContent = `${randomSujet} ${randomVerbe} ${randomComplement}.`;
      }
    })
    .catch((error) => {
      console.error("Erreur lors du chargement du CSV :", error);
      if (sentenceElement) {
        sentenceElement.textContent = "Erreur lors du chargement de la phrase.";
      }
    });
});
