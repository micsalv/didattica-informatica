# Il Guastafeste Verde

Escape room a tema natalizio, a risposta multipla, per ripassare il linguaggio C++ su procedure e funzioni.

**Autore:** Michele Salvemini

**Versione candidata:** 1.1.0 (non ancora rilasciata)

**Versione precedente:** 1.0

**Apri l'attività:** [(link)](https://micsalv.github.io/didattica-informatica/cpp/escape-room/il-guastafeste-verde/index.html)

**Progetto:** [SALVEMINI / LAB — Didattica Informatica](../../../README.md) · [Portale](https://micsalv.github.io/)

## Obiettivo

Esercitarsi a leggere codice C++ e a prevederne il risultato sugli argomenti della dispensa e delle esercitazioni svolte a lezione:

- prototipo, definizione e chiamata di procedure (`void`) e funzioni con valore di ritorno;

- parametri passati per valore: ordine degli argomenti, copia del parametro, più parametri;

- `return`, anche a più stati, e funzioni usate dentro espressioni e condizioni;

- visibilità delle variabili: locali, globali, shadowing e operatore `::`;

- composizione di funzioni: funzioni che ne chiamano altre e riuso nello stesso ciclo;

- errori comuni: `return` mancante, assegnazione al posto del confronto.

## Destinatari

- **Classi:** classi terze del Liceo Scientifico - Scienze Applicate che hanno svolto le esercitazioni di C++ su procedure e funzioni

- **Tempo stimato:** circa 60 minuti

- **Prerequisiti:** dispensa «Dal Problema al Codice - Linguaggio C++ - Procedure e Funzioni» e dispense su struttura di selezione, operatori logici e struttura iterativa.

## Come si gioca

1. Si legge l'introduzione e si preme «Entra nel borgo»: da quel momento parte il cronometro.

2. Si risolvono 20 enigmi, uno alla volta, dal più facile al più difficile (4 facili, 8 medi, 8 difficili). Ogni enigma è una tappa del percorso dal borgo alla grotta del Guastafeste Verde e mostra l'illustrazione della tappa, il luogo, un frammento di codice (quando previsto) e tre risposte, che cambiano ordine a ogni partita.

3. Se la risposta è sbagliata si può riprovare, senza limiti di tentativi: la risposta sbagliata resta segnata e non si può scegliere di nuovo.

4. Se la risposta è corretta si legge la spiegazione e si ottiene una lettera.

5. Quando si risolve l'ultimo enigma il cronometro si ferma. Con tutte le lettere si compone la frase finale (**NATALE TORNA CON RETURN**) e compare il riepilogo del punteggio.

## Punteggio

| Voce | Punti |
| - | - |
| Risposta corretta | +5 |
| Errore | −1 |
| Bonus: partita finita entro 40 minuti **e** al massimo 4 errori in totale | +10 |


Il punteggio massimo è 110 punti (20 × 5 + 10 di bonus). I valori sono costanti all'inizio di `script.js` e il testo dell'introduzione si aggiorna di conseguenza. Il riepilogo finale è pensato per essere mostrato al docente.

## File

| File | Contenuto |
| - | - |
| `index.html` | Struttura della pagina |
| `style.css` | Stile grafico |
| `assets/brand/` | Firma istituzionale, favicon e foglio `institutional.css` |
| `script.js` | Enigmi, verifica delle risposte e logica del gioco |
| `immagini/` | Le 20 illustrazioni delle tappe (`room-01-piazza.jpg` ... `room-20-caverna.jpg`) |


## Illustrazioni

Le 20 illustrazioni sono state generate con l'intelligenza artificiale **Canva** a partire da indicazioni scritte dall'autore, che le ha selezionate. Non raffigurano persone reali né personaggi preesistenti: il Guastafeste Verde è un personaggio originale.

- I nomi seguono lo schema `room-NN-nome.jpg`, dimensione 1280 × 698 pixel.

- Il file `LICENSE` del repository si applica al codice e ai testi. Per le illustrazioni valgono le condizioni d'uso del servizio con cui sono state generate.

## Licenza

© 2026 Michele Salvemini, licenza [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/): uso in classe e condivisione della versione originale con citazione dell'autore; vietati l'uso commerciale e la pubblicazione di versioni modificate. Vedi il file `LICENSE` nella radice del repository.

Gli elementi di identità istituzionale SALVEMINI / LAB sono soggetti alle condizioni separate in [BRAND-RIGHTS.md](../../../BRAND-RIGHTS.md).
