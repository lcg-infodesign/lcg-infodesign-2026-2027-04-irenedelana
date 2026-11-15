// Variabili condivise per i fiumi
let data;
let maxLength = 0;

let margine = 40;

let altezzaBarre = 15;
let gutter = 6; //spazio verticale tra le barre

let etichettaPaese = ""; //conterrà il testo del tooltip
let hoveredId; //conterrà l'id del fiume hovered
let hovered; //variabile booleana per sapere se il mouse si trova sopra una barra


async function setup() {
  createCanvas(windowWidth, 2200);

  data = await loadTable("assets/rivers.csv", ",", "header");

  for (let rowNumber = 0; rowNumber < data.getRowCount(); rowNumber++) {
    let length = data.getNum(rowNumber, "length"); //"lenght" come nel dataset

    //maxLenght conserva il valore massimo della lunghezza per scalare le barre
    if (length > maxLength) {
      maxLength = length;
    }
  }
}

function draw() {
  background('#eef9ff');

  //testo titolo
  fill(0);
  textSize(24);
  textStyle(BOLD);
  text("Rivers of the world", margine, 45);

  let yBarre = 70; //punto di partenza verticale delle barre
  let totalRows = data.getRowCount(); // numero totale di fiumi nel dataset


  hovered = false; //prima del ciclo è falsa così non rimane "in memoria" nessun nome di paese, che senno si vedrebbe anche quando l'hover non è su una barra

  for (let rowNumber = 0; rowNumber < totalRows; rowNumber++) {
    let lunghezzaFiume = data.getNum(rowNumber, "length"); //legge i km del fiume
    let nome = data.getString(rowNumber, "name"); //legge il nome
    let id = data.getNum(rowNumber, "id"); //legge l'id del csv

    //mappo i km del fiume in lunghezza della barra
    let lunghezzaBarra = map(lunghezzaFiume, 0, maxLength, 20, width - margine*2);

    //barre
    fill('#2563EB');
    noStroke();
    rect(margine, yBarre, lunghezzaBarra, altezzaBarre, 3);

    
    if ( // se le coordinate del mouse si trovano all'interno della barra 
      mouseX >= margine &&
      mouseX <= margine + lunghezzaBarra &&
      mouseY >= yBarre &&
      mouseY <= yBarre + altezzaBarre) { //allora memorizza le info del fiume
      
       etichettaPaese = nome + " (" + lunghezzaFiume + " km)";
       hoveredId = id;
       hovered = true;
      
       fill('#103c9c'); //e al passaggio del mouse la barra si scurisce
       rect(margine, yBarre, lunghezzaBarra, altezzaBarre, 3);
      }

    yBarre += altezzaBarre + gutter; //sposta la coordinata Y della barra successiva 
  }


  // disegno tooltip
  if (hovered) { // se la variabile hovered è true
    textSize(13);
    textStyle(BOLD); //metto tutti i dati tranne il corpo del testo perchè mii servono per calcolare larghezzaTesto

    let larghezzaTesto = textWidth(etichettaPaese); //calcolo larghezza nome+km per paese
    fill(0);
    noStroke();
    rect(mouseX + 12, mouseY + 10, larghezzaTesto + 16, 24, 3); //rettangolo di sfondo
    
    fill(255);
    text(etichettaPaese, mouseX + 20, mouseY + 26); //il testo lo scrivo qui altrimenti è coperto dal rettangolo
  }
}

function mousePressed() {
  if (hovered && hoveredId !== null) { //se l'utente clicca su una barra valida e non con id nullo
    let newURL = "detail.html?id=" + hoveredId; 
    window.location.href = newURL; // allora va all'URL della pagina di dettaglio
  }
}