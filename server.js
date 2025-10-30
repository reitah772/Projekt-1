import express from 'express';
import fs from 'fs';
import dotenv from 'dotenv';
import { db } from './db.js'; // OBS: i ESM måste du ange filändelsen .js

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let nummer = Math.floor(Math.random() * 100) + 1;
let försök = 0;
let allaGissningar = []; // sparar alla gissningar

function generatePage(message = '') {
  const gissningarHtml = allaGissningar.length
    ? '<p>Dina gissningar: ' + allaGissningar.join(', ') + '</p>'
    : '';

  return `
  <html>
    <head>
      <title>Nummergissning</title>
      <style>
        body {
          margin: 0;
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background-color: #1e90ff;
          font-family: Arial, sans-serif;
          color: white;
          text-align: center;
        }
        form input, form button {
          padding: 0.5rem;
          font-size: 1rem;
          margin: 0.5rem 0;
        }
      </style>
    </head>
    <body>
      <div>
        <h1>Nummergissning</h1>
        <p>Gissa ett nummer mellan 1 och 100</p>
        ${message ? `<p>${message}</p>` : ''}
        <form method="POST" action="/gissa">
          <input name="gissning" type="number" min="1" max="100" required />
          <br/>
          <button>Gissa</button>
        </form>
        <p>Antal försök: ${försök}</p>
        ${gissningarHtml}
      </div>
    </body>
  </html>
  `;
}

app.get('/', (req, res) => {
  res.send(generatePage());
});

app.post('/gissa', (req, res) => {
  const gissning = parseInt(req.body.gissning, 10);
  försök++;
  allaGissningar.push(gissning);

  let meddelande = '';

  if (gissning < nummer) {
    meddelande = 'För lågt!';
  } else if (gissning > nummer) {
    meddelande = 'För högt!';
  } else {
    meddelande = `Rätt! Du gissade på ${försök} försök.`;
    const resultat = `Försök: ${försök}, Rätt nummer: ${nummer}\n`;
    fs.appendFileSync('resultat.txt', resultat);
    db.query('INSERT INTO score(score) VALUES($1)', [försök]).then(() => {
      console.log('Resultatet sparat i databasen');
    }).catch(err => {
      console.error('Fel vid sparande i databasen', err);
    });

    // Starta nytt spel
    nummer = Math.floor(Math.random() * 100) + 1;
    försök = 0;
    allaGissningar = [];
  }

  res.send(generatePage(meddelande));
});

app.listen(port, () => {
  console.log(`Servern körs på http://localhost:${port}`);
});
