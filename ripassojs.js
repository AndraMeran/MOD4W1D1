// 1. Crea una funzione che controlli due numeri interi. Ritorna `true` se uno dei due è 50 o se la somma dei due è 50.

function somma(a, b) {
    if (a === 50 || b === 50 || a + b === 50) {
        return true
    } else {
        return false
    }

    // return (a === 50 || b === 50 || a + b === 50) ? true : false seconda soluzione 

    //return a === 50 || b === 50 || a + b === 50 // terza soluzione
}
//arrow function - quarta soluzione
// const somma = (a,b) => a === 50 || b === 50 || a + b === 50

console.log(somma(50, 10))
console.log(somma(20, 30))
console.log(somma(10, 5))

// 2. Crea una funzione che rimuova il carattere ad una specifica posizione da una stringa. Passa la stringa e la posizione come parametri e ritorna la stringa modificata.
function stringa(stringa, posizione) {
    //return stringa.slice (0, posizione) + stringa.slice(posizione +1) - prima soluzione 
    let stringaModificata = stringa.split('')
    stringaModificata.splice(posizione, 1) // a partire da 'posizione (punto di ancoraggio) togli il numero indica quanti caratteri vuoi togliere
    return stringaModificata.join('')
}
console.log(stringa('hello', 1)) // il numero indicato qui invece la posizione 
console.log(stringa('ciao', 0))


// 3. Crea una funzione che controlli se due numeri siano compresi tra 40 e 60 o tra 70 e 100. Ritorna `true` se rispecchiano queste condizioni, altrimenti ritorna `false`.

// const parametri = (a, b) => ((a >= 40 && a <= 60 || a >= 70 && a <= 100) &&
//     (b >= 40 && b <= 60 || b >= 70 && b <= 100)) // prima soluzione
function parametri(a, b) {
    if (
        (a >= 40 && a <= 60 || a >= 70 && a <= 100) && //seconda soluzione
        (b >= 40 && b <= 60 || b >= 70 && b <= 100)
    ) {
        return true
    } else {
        return false
    }
}
console.log(parametri(45, 86))
console.log(parametri(65, 69))

// 4. Crea una funzione che accetti un nome di città come parametro e ritorni il nome stesso se inizia con “Los” o “New”, altrimenti ritorni `false`.
function verificaCitta(citta) {
    if (citta.toLowerCase().startsWith('los') || citta.toLowerCase().startsWith('new')) {
        return citta
    } else {
        return false
    }
}
console.log(verificaCitta("Los Angeles"))
console.log(verificaCitta("new York"))
console.log(verificaCitta("Chicago"))
console.log(verificaCitta("roma"))


// 5. Crea una funzione che calcoli e ritorni la somma di tutti gli elementi di un array.
// L’array deve essere passato come parametro.
function sommaArray(array) {
    let totale = 0
    for (let i = 0; i < array.length; i++)
        totale = totale + array[i]
    return totale
}
console.log(sommaArray([1, 2, 3, 4]))//10
console.log(sommaArray([5, 6, 11]))//22
console.log(sommaArray([12, 2]))
console.log(sommaArray([1]))


// 6. Crea una funzione che controlli che un array NON contenga i numeri 1 o 3. Se NON li contiene, ritorna `true`, altrimenti ritorna `false`.
function arrNum(array2) {
    if (!array2.includes(1) && !array2.includes(3)) {
        return true
    } else {
        return false
    }
}
console.log(arrNum([1, 4, 5]))//false
console.log(arrNum([3, 4, 5]))//false
console.log(arrNum([4, 5]))//true


// 7. Crea una funzione per trovare il tipo di un angolo i cui gradi sono passati come parametro.
// Angolo acuto: meno di 90° ⇒ ritorna “acuto”
// Angolo ottuso: tra i 90° e i 180° gradi ⇒ ritorna “ottuso”
// Angolo retto: 90° ⇒ ritorna “retto”
// Angolo piatto: 180° ⇒ ritorna “piatto”
function tipoAngolo(gradi) {
    if (gradi < 90) {
        return 'acuto'
    } else if (gradi > 90 && gradi < 180) {
        return 'ottuso'
    } else if (gradi === 90) {
        return 'retto'
    } else if (gradi === 180) {
        return 'piatto'
    }
}
console.log(tipoAngolo(45))
console.log(tipoAngolo(120))
console.log(tipoAngolo(90))
console.log(tipoAngolo(180))

// 8. Crea una funzione che crei un acronimo a partire da una frase. Es. “Fabbrica Italiana Automobili Torino” deve ritornare “FIAT”.
function acronimo(frase) {
    let fraseDivisa = frase.split(' ')    // divido la frase in un array di parole usano lo spazio come separatore
    let acronimo = ''  //si crea la variabile che cnterrà tutte le. prime lettere di ciascuna parola
    for (let i = 0; i < fraseDivisa.length; i++) { //scorro ogni parola dell'array 
        let parola = fraseDivisa[i]//prende la parola in posizione i, es: i=0 parola Fabbrica
        acronimo = acronimo.concat(parola[0].toUpperCase())
        //concat aggiungere le lettere alla stringa acronimo senza cancellare quelle precedenti
    }

    return acronimo
}
console.log(acronimo('Fabbrica Italiana Automobili Torino'))

// Esercizi extra

// NOTA: tutti gli esercizi devono essere svolti usando le funzioni

// 1. Partendo da una stringa (passata come parametro), ritorna il carattere più usato nella stringa stessa.
function carattereUsato(parola) {
    let parolaArray = parola.split('')
    let conteggioLettere = {}
    let max = 0
    let carattereMax

    for (let i = 0; i < parolaArray.length; i++) {//ciclo che serve a contare le lettere
        let lettera = parolaArray[i]
        if (conteggioLettere[lettera]) {
            conteggioLettere[lettera] = conteggioLettere[lettera] + 1
        } else {
            conteggioLettere[lettera] = 1
        }
        console.log('conteggio', conteggioLettere)
    }

    for (let lettera in conteggioLettere) {//ciclo per capire quali lettere si ripetono
        if (conteggioLettere[lettera] > max) {
            max = conteggioLettere[lettera]
            carattereMax = lettera
            console.log(carattereMax)
        }
    } return carattereMax
}
console.log(carattereUsato('javascript'))


// 2. Controlla che due stringhe passate come parametri siano gli anagrammi l’una dell’altra. Ignora punteggiatura e spazi e ricordate di rendere la stringa tutta in minuscolo. Se le due parole sono anagrammi, ritorna true , altrimenti ritorna `false`.
function anagrami(stringa1, stringa2) {
    stringa1 = stringa1.toLowerCase()
    stringa2 = stringa2.toLowerCase()
    let stringa1Array = stringa1.split('')
    let stringa2Array = stringa2.split('')
    let lettere1 = []
    let lettere2 = []
    for (let i = 0; i < stringa1Array.length; i++) {
        let c = stringa1Array[i]
        if (c >= 'a' && c <= 'z') {  // controlla se è una lettera
            lettere1.push(c)
        }
        console.log(c)
    }
    for (let i = 0; i < stringa2Array.length; i++) {
        let c = stringa2Array[i]
        if (c >= 'a' && c <= 'z') {
            lettere2.push(c)
        }
    }
    let str1Ordinata = lettere1.sort().join('')
    let str2Ordinata = lettere2.sort().join('')

    return str1Ordinata === str2Ordinata

}
console.log(anagrami("Roma", "Amor"))        // true
console.log(anagrami("hello", "bello"))     // false
console.log(anagrami("Ciao, mondo!", "ad mocion!")) // false
console.log(anagrami("listen", "silent"))   // true


// 3. Partendo da una lista di possibili anagrammi e da una parola (entrambi passati come parametri),
//ritorna un nuovo array contenente tutti gli anagrammi corretti della parola data.
// Per esempio, partendo da “cartine” e [”carenti”, “incerta”, “espatrio”], il valore ritornato deve essere [”carenti”, “incerta”].



// 4. Partendo da una stringa passata come parametro, ritorna `true` se la stringa è palindroma o `false` se non lo è. (Un palindromo è una parola, una frase o un numero che si legge uguale da sinistra a destra e da destra a sinistra, ignorando spazi, punteggiatura e maiuscole. "anna" → si legge "anna" anche al contrario - "otto" → "otto")
function palindroma(stringa) {
    let parolaPalindroma = stringa.toLowerCase().split('')
    let letterePalindroma = []
    for (let i = 0; i < parolaPalindroma.length; i++) {
        let d = parolaPalindroma[i]
        if (d >= 'a' && d <= 'z') {
            letterePalindroma.push(d)
        }
    }
    let parolaInversa = letterePalindroma.slice().reverse().join('')
    return letterePalindroma.join('') === parolaInversa
}
console.log(palindroma('anna')) //true
console.log(palindroma('otto')) //true
console.log(palindroma('casa'))//false
console.log(palindroma('mano'))//false



// 5. Partendo da un numero intero (dai parametri) ritorna un numero che contenga le stesse cifre, ma in ordine contrario. Es. 189 ⇒ 981



// 6. Scrivi una funzione che accetti un numero positivo X come parametro. La funzione dovrebbe stampare a console una “scala” creata con il carattere “#” e avente X scalini.

// Es.
// X = 2
// `'# '
// '##'`
// X = 3
// `'# '
// '## '`
// `'###'`



// 7. Crea una funzione che, data una stringa come parametro, ritorni la stessa stringa, ma al contrario. Es. “Ciao” ****⇒ “oaiC”


// 8. Crea una funzione che accetti un array e un numero Y come parametro. Dividi l’array in sotto-array aventi lunghezza Y.
// Es. array: [1, 2, 3, 4], y: 2 ⇒ [[ 1, 2], [3, 4]]
// array: [1, 2, 3, 4, 5], y: 4 ⇒ [[ 1, 2, 3, 4], [5]]



// 9. Scrivi una funzione che accetti un numero positivo X come parametro. La funzione dovrebbe stampare a console una “piramide” create con il carattere “#” e avente X strati.



// 10. Scrivi una funzione che accetti un intero N e ritorni una matrice a spirale NxN:

// Es.

// N = 2

// `[[1, 2],[4, 3]]`

// N = 3

// `[[1, 2, 3],[8, 9, 4],[7, 6, 5]]`

// N = 4

// `[[1, 2, 3, 4],[12, 13, 14, 5],[11, 16, 15, 6],[10, 9, 8, 7]]`

