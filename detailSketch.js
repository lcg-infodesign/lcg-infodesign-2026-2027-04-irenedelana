let data;
let idFiume;


async function setup() {
  data = await loadTable("assets/rivers.csv", ",", "header");

  idFiume = Number(getURLParams().id); // converte il parametro testuale id in un numero 

  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background('#eef9ff');

  //trova la riga corrispondente al fiume selezionato tramite l'id
  let rigaFiume = data.findRow(String(idFiume), "id");

  if (rigaFiume) {
    let nome = rigaFiume.get("name"); //nome fiume
    let nazioni = rigaFiume.get("countries"); //nazioni che attraversa
    let lunghezza = Number(rigaFiume.get("length")); //km
    let area = Number(rigaFiume.get("area")); //area del bacino (kn^2)
    let portata = Number(rigaFiume.get("discharge")); //portata d'acqua
    let continente = rigaFiume.get("continent"); //continente

    //testo in alto
    fill(0);
    noStroke();
    textSize(24);
    textStyle(BOLD);
    text(nome, 40, 50);

    textSize(14);
    textStyle(NORMAL);
    fill(0);
    noStroke();
    text(`Located in ${continente}, it crosses ${nazioni} for ${lunghezza} km`, 40, 80);

    text(`Average river discharge: ${portata.toLocaleString()} m³/s`, 40, 130);
   

   // PORTATA
   //1 cerchio ogni 1.000 m³/s di portata --> tipo se la portata è 33.000 diviso 1000 fa 33 cerchi
    let numPallini = Math.ceil(portata / 1000); //math.ceil() arrotonda sempre per eccesso
    let diametro = 14; //diametro dei cerchi
    let padding = 6;
    let posX = 45;
    let posY = 155;

    for (let i = 0; i < numPallini; i++) {
      fill('#2563EB');
      noStroke();
      circle(posX, posY, diametro);

      posX += diametro + padding; //sposta la X verso destra aggiungendo diametro del cerchio + padding

      if (posX + diametro > width - 40) { // se il bordo destro del cerchio supera la larghezza dello schermo meno il margine
        posX = 45; //allora riporta il cerchio all'inizio della riga
        posY += diametro + padding; //spostandolo più in basso di altezza del cerchio + padding
      }
    }

    //posY ora è sull'ultima riga disegnata di cerchi --> metto la scritta a distanza relativa a posY, così non importa quante righe di pallini ci sono, la scritta è sempre ala stessa distanza 
    let yTestoPortata = posY + 30; 

    fill('#6494fa');
    textStyle(NORMAL);
    textSize(13);
    text("(1 circle = 1.000 m³/s)", 40, yTestoPortata);
    

    //AREA DEL BACINO
    let yInfoBacino = yTestoPortata + 45;

    fill(0);
    textSize(14);
    text(`River basin area: ${area.toLocaleString()} km²`, 40, yInfoBacino);

    //partenza della riga di quadratini sotto la scritta
    posY = yInfoBacino + 20;
    posX = 40;

    //1 quadratino ogni 200.000 km² di area del bacino --> se l'area è 880.000 km² diviso 200000 fa 4.4
    let numQuadratiniArea = Math.ceil(area / 200000);

    let lato = 14; // lato quadrati

    for (let i = 0; i < numQuadratiniArea; i++) {
      fill('#10b29a');
      noStroke();
      rect(posX, posY, lato, lato, 1);

      posX += lato + padding; //movimento orizzontale dei quadratini

      //se va a capo aumeta la posY della riga di quadratini
      if (posX + lato > width - 40) {
        posX = 40;
        posY += lato + padding;
      }
    }

    //posY è sull'ultima riga di quadratini --> la scritta va sotto i quadratini
    let yTestoArea = posY + 40;

    fill('#34d8c0');
    noStroke();
    textSize(13);
    text("(1 square = 200.000 km²)", 40, yTestoArea);

  } else {
    fill(200, 0, 0);
    textSize(18);
    text("Fiume non trovato", 40, 80);
  }
}