//---------------------------------------Traccia1: somma--------------------------------------
//Crea una funzione che prende due numeri e restituisce la loro somma.
//Output richiesto: 8

//evocazione funzione
console.log(somma(4, 4)); //4 e 4 sono argomenti

//dichiarazione funzione
function somma(a, b) { //a e b sono parametri
    return  a + b;
};

//----------------------------------------Traccia2: saluto------------------------------------------------
//Scrivi una funzione che prende un nome e stampa un saluto.
//Output richiesto: Marco

//evocazione funzione 
saluta("Marco")

//dichiarazione funzione
function saluta (string){
    console.log("Ciao " + string);
};

//-------------------------------------------Traccia3: pari disoari----------------------
//Crea una funzione che riceve un numero e restituisce "Pari" o "Dispari".
//Output richiesto: pari o dispari

//evocazione funzione
console.log(pariDispari(16));

//dichiarazone funzione
function pariDispari(number){
    let type = "dispari";
    if(number %2 === 0){
        type ="pari";
    }
    return type ;
};

//-----------------------------------------Traccia4: Moltiplicazione---------------------------
//Scrivi una funzione che moltiplica due numeri.
//Output richiesto: 20

//evocazione funzione
console.log(moltiplica(2, 10));

//dichiarazione funzione
function moltiplica (a, b){
    return a * b ;
}


//-----------------------------------Traccia5: lunghezza di una stringa------------------------------
//Crea una funzione che prende una parola e restituisce la sua lunghezza.
//Output richiesto: 10

//evocazione funzione
console.log(lunghezza("alessandro"));

//dichiarazione funzione
function lunghezza (string){
    return string.length;
}

//------------------------------------Traccia6:funzione anonima ---------------------------------------
//Crea una funzione anonima che restituisce "Hello World".
//Output richiesto: Hello World

//evocazione funzione


//dichiarazione funzione
const ciaoMondo = function () {
    return "Hello World";
}
console.log(ciaoMondo()); //non posso piazzarla prima della funzione, da errore di lettura 

//----------------------------Traccia 7 :funzione di callback-----------------------------------------
//Scrivi una funzione che accetta una callback e la esegue.

//Output richiesto: Funzione esegita

//evocazione funzione
esegui (function(){
    console.log("Funzione eseguita");
})

//dichiarazione funzione
function esegui (callback){
    callback();
}

//------------------------------------Esercizio 5 – Area del rettangolo-----------------------------------

//Crea una funzione areaRettangolo che riceve base e altezza.

//Output: 20

//evocazione funzione
console.log(areaRettangolo(5, 4));


//dichiarazione funzione 
function areaRettangolo (a, b){
    return a * b;
};

//---------------------------------Esercizio 6 – Numero al quadrato-------------------------------------------------

//Crea una funzione quadrato che restituisce il quadrato di un numero.

//Output: 16 

//evocazione funzoine
console.log(quadrato(4));

//dichiarazione funzione
function quadrato (number){
    return number * number ;
}

//-----------------------------------------Esercizio 8 – Numero maggiore-----------------------------------------------

//Crea una funzione maggiore che restituisce il numero più grande.

//Output: 7 è il numero più grande

//evocazione funzione 
console.log(maggiore(7, 3));

//dichiarazione funzione
function maggiore (a, b){
    if(a > b){
        messaggio = `il numero più grande è ${a} `
    }else{
        messaggio = `il numero più grande è ${b} `
    }

    return messaggio;
};

//----------------------------------------------------Esercizio 9 – Sconto--------------------------------------------------

//Crea una funzione calcolaSconto:

//se il prezzo ≥ 50 → sconto di 10% altrimenti prezzo invariato

//evocazione funzione
console.log(calcolaSconto(30));


//dichiarazione funzione
function calcolaSconto (number) {
    let prezzoFinale;
    if(number >=50){
        prezzoFinale = number * 0.90;
    }else{
        prezzoFinale = number;
    }

    return prezzoFinale;
}

//------------------------------------------------Esercizio 10 – Valutazione voto-------------------------
//Crea una funzione valutaVoto:
//≥ 6 → "Promosso" < 6 → "Bocciato"

//evocazione funzione
console.log(valutaVoto(7));

//dichiarazione funzione
function valutaVoto (number){
    let messaggio = "bocciato";
    if (number >= 6){
        messaggio = "Promosso"
    }
    return messaggio;  
}

//---------------------------------------------------- LIVELLO 8 – Mini-problemi reali------------------------------
//Esercizio 16 – Email semplice

//Crea una funzione creaEmail che riceve nome e cognome e restituisce:
//output : mario.rossi@email.com

//evocazione funzione
console.log(createEmail("alessandro", "ledda"));

//dichiarazione funzione
function createEmail (name, surname){
    return `${name}.${surname}@gmail.com `;

};

//---------------------------------------------------Esercizio 17 – Prezzo finale con IVA--------------------------------

//Crea una funzione prezzoConIVA che aggiunge il 22% di IVA a un prezzo.

//evocazione funzione
console.log(calcoloIva(7893));
//dichiarazione iva

function calcoloIva (number){
    let iva = 22 / 100 ;
    const percentuale = number * iva;
    return number + percentuale;
};

//---------------------------------------------------- LIVELLO 9 – Mini-logica combinata--------------------------------------
//Esercizio 19 – Nome completo formattato
//Crea una funzione nomeCompleto che:
//rende la prima lettera maiuscola il resto minuscolo

