const fs = require('fs');
const readline = require('readline-sync');
const { isValidNumber } = require('./components/inputValidator');

function spela() {
  const nummer = Math.floor(Math.random() * 100) + 1;
  let gissning = 0;
  let försök = 0;

  console.log("Välkommen till Nummergissning!");
  console.log("Gissa ett nummer mellan 1 och 100.");

  while (gissning !== nummer) {
    gissning = parseInt(readline.question("Din gissning: "), 10);
    försök++;

    if (!isValidNumber(gissning)) {
      console.log("Ange ett giltigt nummer mellan 1 och 100!");
      continue;
    }

    if (gissning < nummer) {
      console.log("För lågt!");
    } else if (gissning > nummer) {
      console.log("För högt!");
    } else {
      console.log(`Rätt! Du gissade rätt på ${försök} försök.`);
      const resultat = `Försök: ${försök}, Rätt nummer: ${nummer}\n`;
      fs.appendFileSync('resultat.txt', resultat);
      console.log("Resultatet sparat i resultat.txt");
    }
  }

  const igen = readline.question("Vill du spela igen? (ja/nej): ").toLowerCase();
  if (igen === "ja") {
    spela();
  } else {
    console.log("Tack för att du spelade!");
  }
}

spela();
