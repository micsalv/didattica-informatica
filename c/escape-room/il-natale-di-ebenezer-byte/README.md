# Il Natale di Ebenezer Byte

Escape room natalizia, a risposta multipla, per ripassare il linguaggio C sulla struttura selezione. Storia liberamente ispirata a «Canto di Natale» di Charles Dickens.

**Autore:** Michele Salvemini
**Versione:** 1.0.0
**Apri l'attività:** https://micsalv.github.io/didattica-informatica/c/escape-room/il-natale-di-ebenezer-byte/ *(indirizzo previsto: da verificare dopo la pubblicazione)*

## Obiettivo

Esercitarsi a leggere codice C e a prevederne il risultato sugli argomenti della dispensa e delle esercitazioni svolte a lezione:

- struttura di selezione: `if` semplice, `if-else`, `else if` e `if` annidato;
- condizioni, operatori relazionali e valori al confine;
- l'errore di scrivere `=` al posto di `==` in un confronto;
- `scanf` e `printf` con i marcatori `%d`, `%f`, `%c` e l'operatore `&`;
- il carattere di a capo che resta nel buffer dopo `scanf("%d")`;
- il tipo `char`, i codici ASCII e il confronto tra caratteri;
- generazione di numeri e di caratteri casuali in un intervallo con `rand()`.

L'attività è pensata come ripasso prima della verifica sulla selezione: gli argomenti sono quelli della dispensa e delle esercitazioni fornite.

## Destinatari

- **Classe:** studenti che hanno svolto le esercitazioni di C sulla struttura selezione (SEL010-SEL290)
- **Tempo stimato:** circa 60 minuti (non misurato)
- **Prerequisiti:** dispense «Dal Problema al Codice – Linguaggio C» sulla struttura sequenza e sulla struttura selezione.

## Come si gioca

1. Si legge l'introduzione e si preme «Entra nell'ufficio»: da quel momento parte il cronometro.
2. Si risolvono 20 enigmi, uno alla volta, dal più facile al più difficile (4 facili, 8 medi, 8 difficili). Ogni enigma è una tappa della notte di Ebenezer e mostra l'illustrazione della tappa, il luogo, un frammento di codice (quando previsto) e tre risposte, che cambiano ordine a ogni partita.
3. Se la risposta è sbagliata si può riprovare, senza limiti di tentativi: la risposta sbagliata resta segnata in rosso e non si può scegliere di nuovo.
4. Se la risposta è corretta si legge la spiegazione e si ottiene una lettera.
5. Quando si risolve l'ultimo enigma il cronometro si ferma. Con tutte le lettere si compone la frase finale  e compare il riepilogo del punteggio.

## Punteggio

| Voce | Punti |
|---|---|
| Risposta corretta | +5 |
| Errore | −1 |
| Bonus: partita finita entro 40 minuti **e** al massimo 4 errori in totale | +10 |

Il punteggio massimo è 110 punti (20 × 5 + 10 di bonus). I valori sono configurati in `config.js` e il testo dell'introduzione si aggiorna di conseguenza. Il riepilogo finale è pensato per essere mostrato al docente.

## File

| File | Contenuto |
|---|---|
| `index.html` | Struttura della pagina |
| `style.css` | Stile grafico |
| `config.js` | Configurazione e narrazione |
| `enigmi.js` | Dati degli enigmi |
| `script.js` | Motore, verifica delle risposte e logica del gioco |
| `assets/brand/` | Asset istituzionali locali approvati |
| `immagini/` | Le 20 illustrazioni delle tappe (`room-01-ufficio.jpg` ... `room-20-ufficio-festa.jpg`, 1280 × 698 px) |

## Illustrazioni

Le 20 illustrazioni sono state generate con l'intelligenza artificiale **Canva** a partire da indicazioni scritte dall'autore, che le ha selezionate. Non raffigurano persone reali.

- I nomi seguono lo schema `room-NN-nome.jpg`.
- Il file `LICENSE` del repository si applica al codice e ai testi. Per le illustrazioni valgono le condizioni d'uso del servizio con cui sono state generate.

## Licenza

© 2026 Michele Salvemini, licenza [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/): uso in classe e condivisione della versione originale con citazione dell'autore; vietati l'uso commerciale e la pubblicazione di versioni modificate. Vedi il file `LICENSE` nella radice del repository.

L’attività è formativa: le impronte delle risposte non sono protezione crittografica. Le soluzioni e i riferimenti riservati al docente non sono pubblicati. Gli elementi istituzionali sono soggetti a [BRAND-RIGHTS.md](../../../BRAND-RIGHTS.md).
