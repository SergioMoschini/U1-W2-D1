/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per visualizzare l'output, lancia il file HTML a cui è collegato e apri la console dagli strumenti di sviluppo del browser. 
- Utilizza dei console.log() per testare le tue variabili e/o i risultati delle espressioni che stai creando.
*/

/* ESERCIZIO 1
 Elenca e descrivi i principali datatype in JavaScript. Prova a spiegarli come se volessi farli comprendere a un bambino.
*/

/*Nel linguaggio JavaScript esistono 5 tipi di dato, che sono: numeri, stringhe, booleani, null e undefined. 
 Numeri: i numeri quando scritti come dato devono essere indicati senza le virgolette (o apici); es: let number= 2
 Stringhe: Le stringhe sono delle sequenze di caratteri (numeri e lettere o simboli) e vanno indicate con gli apici; es: let Nome_Anno = "Sergio 2002"
 Booleani: I dati Booleani sono quei tipi di dato che ammettono solamente 2 valori, vero (true) o falso (false), ad esempio in un eguaglianza di questo tipo 
 console.log(name1 === name2); in cui il name1 è Sergio e il name2 è Luigi, il valore che mi verrà fornito è "false"
 Null: Si usa per indicare che non è assegnato alcun valore, NB: è diverso rispetto ad assegnare il valore 0. Lo notiamo nella logica booleana
 se, per esempio, faccio un uguaglianza tra una variabile che chiamo x e il numero 0: se scrivessi x=0 avrei come valore "true" mentre se scrivessi x=null riceverei un "false"
 Undefined: a differenza di "null" questo valore indica sia la mancanza di valore assegnato, sia che la variabile non è stata definita

/*
/* ESERCIZIO 2
 Crea una variable chiamata "myName" e assegna ad essa il tuo nome, sotto forma di stringa.
*/

let myName = "Sergio";
console.log(myName);

/* ESERCIZIO 3
 Scrivi il codice necessario ad effettuare un addizione (una somma) dei numeri 12 e 20.
*/

let sum = 12 + 20;
console.log(sum);
console.log(12 + 20);
//nb, ho preferito inserire la variabile sum in caso di future modifiche, avrei potuto solamente scrivere "console.log(12+30)"

/* ESERCIZIO 4
 Crea una variable di nome "x" e assegna ad essa il numero 12.
*/
let x = 12;

/* ESERCIZIO 5
  Riassegna un nuovo valore alla variabile "myName" già esistente: il tuo cognome.
  Dimostra l'impossibilità di riassegnare un valore ad una variabile dichiarata con il costrutto const.
*/

// inserendo la const myName = "Sergio" e scrivendo myName= "Moschini" la console comunica: "D1.js:20 Uncaught TypeError: Assignment to constant variable."

/* ESERCIZIO 6
 Esegui una sottrazione tra i numeri 4 e la variable "x" appena dichiarata (che contiene il numero 12).
*/

console.log(4 - x);

/* ESERCIZIO 7
 Crea due variabili: "name1" e "name2". Assegna a name1 la stringa "john", e assegna a name2 la stringa "John" (con la J maiuscola!).
 Verifica che name1 sia diversa da name2 (suggerimento: è la stessa cosa di verificare che la loro uguaglianza sia falsa).
 EXTRA: verifica che la loro uguaglianza diventi true se entrambe vengono trasformate in lowercase (senza cambiare il valore di name2!).
*/

let name1 = "john";

let name2 = "John";

console.log(name1 === name2);

console.log(name1.toLowerCase == name2.toLowerCase);
