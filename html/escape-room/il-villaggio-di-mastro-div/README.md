# Il Villaggio di Mastro Div

Escape room natalizia, a risposta multipla, per ripassare il CSS3: selettori, box model, `div` e posizionamento, tag semantici e sfondi.

**Autore:** Michele Salvemini

**Versione candidata:** 1.1.0 (non ancora rilasciata)

**Versione precedente:** 1.0

**Apri l'attività:** https://micsalv.github.io/didattica-informatica/html/escape-room/il-villaggio-di-mastro-div/

**Progetto:** [SALVEMINI / LAB — Didattica Informatica](../../../README.md) · [Portale](https://micsalv.github.io/)

## Obiettivo

Esercitarsi a leggere codice CSS e HTML5 e a prevederne il risultato, sugli argomenti delle dispense e delle esercitazioni CSS svolte a lezione.

## Destinatari

- **Classe:** quarte, studenti che hanno svolto le esercitazioni CSS (CSS010-CSS100)

- **Tempo stimato:** massimo 60 minuti (stima, non misurata)

- **Prerequisiti:** dispensa «Dal Problema al Codice – Linguaggio CSS3 – Forma e Stile dei Contenuti» e dispensa «Il Posizionamento CSS».

## Come si gioca

1. Si legge l'introduzione e si preme «Entra nel villaggio»: da quel momento parte il cronometro.

2. Si risolvono 20 enigmi, uno alla volta, dal più facile al più difficile (4 facili, 8 medi, 8 difficili). Ogni enigma è una tappa del villaggio e mostra l'illustrazione, il luogo, un frammento di codice e tre risposte, che cambiano ordine a ogni partita.

3. Se la risposta è sbagliata si può riprovare, senza limiti di tentativi: la risposta sbagliata resta segnata in rosso e non si può scegliere di nuovo.

4. Se la risposta è corretta si legge la spiegazione e si ottiene una lettera.

5. Quando si risolve l'ultimo enigma il cronometro si ferma. Con tutte le lettere si compone la frase finale e compare il riepilogo del punteggio.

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
| `immagini/` | Le 20 illustrazioni delle tappe (`room-01-cancello.jpg` ... `room-20-albero-acceso.jpg`) |


## Illustrazioni

Le 20 illustrazioni sono state generate con l'intelligenza artificiale di **Canva** a partire da indicazioni scritte dall'autore, che le ha selezionate. Non raffigurano persone reali.

- Formato: JPG, 1280 × 698 pixel, una per ogni tappa. I nomi seguono lo schema `room-NN-nome.jpg`.

- Il file `LICENSE` del repository si applica al codice e ai testi. Per le illustrazioni valgono le condizioni d'uso del servizio con cui sono state generate.

## Licenza

© 2026 Michele Salvemini, licenza [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/): uso in classe e condivisione della versione originale con citazione dell'autore; vietati l'uso commerciale e la pubblicazione di versioni modificate. Vedi il file `LICENSE` nella radice del repository.

Gli elementi di identità istituzionale SALVEMINI / LAB sono soggetti alle condizioni separate in [BRAND-RIGHTS.md](../../../BRAND-RIGHTS.md).
