//Esercizio 1 – Stampare i numeri da 1 a 10
//Consegna:
//Usa un ciclo for per stampare i numeri da 1 a 10.

for(let i = 0; i < 11; i++){
    console.log(i);
}

// Esercizio 2 – Numeri pari da 0 a 20
//Consegna:
//Stampa tutti i numeri pari da 0 a 20.

for(let i = 0; i < 21; i++){ 
    if(i %2 === 0){
        console.log(i);
    }
}

//alternativo esercizio 2
for(let i = 0; i < 21; i += 2 ){
    console.log(i);
}

// Esercizio 3 – Somma dei numeri da 1 a 100

//Consegna:
//Calcola e stampa la somma dei numeri da 1 a 100.

let somma = 0;
for(let i = 0; i < 101; i++){
    somma += i ;
    
}
console.log(somma);

//Esercizio 4 – Scorrere un array
//Consegna:
//Dato l’array ["rosso", "verde", "blu"], stampa ogni elemento.

const colori = ["rosso", "verde", "blu"]

for(let i = 0; i < colori.length; i++){
    let colore = colori[i]
    console.log(colore);
}

//Esercizio 5 – Conta i numeri maggiori di 10

//Testo:
//Dato l’array [3, 15, 7, 20, 9], conta quanti numeri sono maggiori di 10.

const numeri = [3, 15, 7, 20, 9];
let count = 0;
for(let i = 0; i < numeri.length; i++){
    let numero = numeri[i]
    if(numero > 10){
        count ++;
    }
}
console.log(count);

// Esercizio 6 – Stampa una piramide di asterischi
//Testo:
//Stampa una piramide di 5 righe fatta di *.
let risultato = "";
for (i = 1; i <= 5; i++ ){
    risultato += "*";
    console.log(risultato);
}

//🟡 Esercizio 7 – Somma dei numeri pari in un array

//Consegna:
//Dato l’array [4, 7, 10, 3, 8], calcola la somma solo dei numeri pari.

const numerii = [4, 7, 10, 3, 8];
let sommaPari = 0;
for(let i = 0; i < numerii.length; i++){
    if(numerii[i] % 2 ===0){
        sommaPari += numerii[i];
    }
}
 console.log(sommaPari);

// Esercizio 8 – Trova il numero più grande
//Consegna:
//Dato l’array [12, 5, 23, 7, 16], trova e stampa il numero più grande.

const num =[12, 5, 23, 7, 16];
let numMag = 0;

for(let i = 0; i < num.length; i++){
    if(num[i] > numMag){
        numMag = num[i];
    }
}
console.log(numMag);

// Esercizio 3 – Invertire una stringa
//Consegna:
//Data la stringa "ciao", stampala al contrario usando un ciclo for.

let stringa = "ciao";
let reverse= "";

for(let i = stringa.length - 1; i >= 0; i--){
    reverse += stringa[i];
}
console.log(reverse);

//Esercizio 4 – Contare le vocali
//Consegna:
//Data la stringa "javascript", conta quante vocali contiene.

const parola = "javascript";
let counter = 0;

for(i = 0; i < parola.length; i++){
    const lettere = parola[i];
    if(lettere === "a" || lettere === "e" || lettere ==="i" || lettere ==="o" || lettere === "u" )
        counter ++
}
console.log(counter);

//versione alternativa

const parolaa= "javascript";
const vocali = "aeiou";
let counterr = 0;

for(i = 0; i < parolaa.length; i++){
    const letteree = parolaa[i];
    if(vocali.includes(letteree)){
        counterr ++;
    }
}
console.log(counterr);