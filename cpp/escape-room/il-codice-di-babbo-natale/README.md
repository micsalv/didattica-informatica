# Il Codice di Babbo Natale

Escape room a tema natalizio, a risposta multipla, per ripassare il linguaggio C++ sulla struttura di selezione e sugli operatori logici.

**Autore:** Michele Salvemini

**Versione candidata:** 1.1.0 (non ancora rilasciata)

**Versione precedente:** 1.0

**Apri l'attività:** [(link)](https://micsalv.github.io/didattica-informatica/cpp/escape-room/il-codice-di-babbo-natale/index.html)

**Progetto:** [SALVEMINI / LAB — Didattica Informatica](../../../README.md) · [Portale](https://micsalv.github.io/)

## Obiettivo

Esercitarsi a leggere codice C++ e a prevederne il risultato sugli argomenti della dispensa e delle esercitazioni svolte a lezione:

- struttura di selezione: `if`, `if-else`, `if` annidati, catena `if-else if-else`;

- operatori relazionali, confini degli intervalli e confronto tra caratteri (codice ASCII);

- operatori logici `&&`, `||` e `!`, il tipo `bool` e i numeri `int` usati come condizioni;

- tavole di verità, negazione di una condizione composta, confronto tra `if` annidati e condizione composta;

- errori comuni: parentesi graffe omesse, confini sbagliati.

L'attività è complementare alle escape room sugli operatori e sulla struttura sequenza.

## Destinatari

- **Classe:** seconde e terze, studenti che hanno svolto le esercitazioni di C++ sulla struttura di selezione e sugli operatori logici

- **Tempo stimato:** massimo 60 minuti

- **Prerequisiti:** dispense «Dal Problema al Codice - Linguaggio C: La Struttura Selezione» e Gli Operatori Logici.

## Come si gioca

1. Si legge l'introduzione e si preme «Entra al Polo Nord»: da quel momento parte il cronometro.

2. Si risolvono 20 enigmi, uno alla volta, dal più facile al più difficile (4 facili, 8 medi, 8 difficili). Ogni enigma è una tappa del percorso nel villaggio di Babbo Natale e mostra l'illustrazione della tappa, il luogo, un frammento di codice (quando previsto) e tre risposte, che cambiano ordine a ogni partita.

3. Se la risposta è sbagliata si può riprovare, senza limiti di tentativi: la risposta sbagliata resta segnata e non si può scegliere di nuovo.

4. Se la risposta è corretta si legge la spiegazione e si ottiene una lettera.

5. Quando si risolve l'ultimo enigma il cronometro si ferma. Con tutte le lettere si compone la frase finale (**SALVA IL NATALE CON UN IF**) e compare il riepilogo del punteggio.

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
| `immagini/` | Le 20 illustrazioni delle tappe (`room-01-cancello.jpg` ... `room-20-albero.jpg`) |


## Illustrazioni

Le 20 illustrazioni sono state generate con l'intelligenza artificiale **Gemini** (Google) a partire da indicazioni scritte dall'autore, che le ha selezionate. Non raffigurano persone reali.

- I nomi seguono lo schema `room-NN-nome.jpg`, dimensione 1280 × 698 pixel.

- Il file `LICENSE` del repository si applica al codice e ai testi. Per le illustrazioni valgono le condizioni d'uso del servizio con cui sono state generate.

## Licenza

© 2026 Michele Salvemini, licenza [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/): uso in classe e condivisione della versione originale con citazione dell'autore; vietati l'uso commerciale e la pubblicazione di versioni modificate. Vedi il file `LICENSE` nella radice del repository.

Gli elementi di identità istituzionale SALVEMINI / LAB sono soggetti alle condizioni separate in [BRAND-RIGHTS.md](../../../BRAND-RIGHTS.md).
