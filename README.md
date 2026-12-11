![Didattica Informatica — Imparare facendo. Michele Salvemini](./banner.svg)

# Didattica Informatica

Risorse didattiche interattive per l'insegnamento dell'Informatica nel Liceo Scientifico – opzione Scienze Applicate, rivolte a studenti e docenti della scuola secondaria di secondo grado.

Le attività favoriscono la comprensione attraverso il problem solving, la sperimentazione e la pratica laboratoriale. Non occorre installare alcun programma: le risorse sono utilizzabili direttamente nel browser, da computer o smartphone.

**Imparare facendo.**

Un progetto del Prof. [Michele Salvemini](https://github.com/micsalv), parte di **SALVEMINI / LAB — Computer Science Education**.

[Portale SALVEMINI / LAB](https://micsalv.github.io/) · [Registro delle modifiche](CHANGELOG.md)

**Versione del repository:** [v1.1.0](https://github.com/micsalv/didattica-informatica/releases/tag/v1.1.0), pubblicata l’11 dicembre 2026. Le nove attività sono online; il docente ne ha confermato il funzionamento.

## 01 / Catalogo delle attività

Seleziona il titolo di un'attività per avviarla online.

### Programmazione C

| Attività | Tipo | Classi | Argomento | Versione |
|---|---|---|---|---|
| [Il Laboratorio del Codice Perduto](https://micsalv.github.io/didattica-informatica/c/escape-room/il-laboratorio-del-codice-perduto/) | Escape room | II–III | Operatori composti, pre/post incremento e decremento, doppia assegnazione | 2.3.0 |
| [La Notte del Lupo Rand](https://micsalv.github.io/didattica-informatica/c/escape-room/la-notte-del-lupo-rand/) | Escape room | II–III | Struttura sequenza: `printf` e `scanf`, `/` e `%`, cast, `char` e ASCII, numeri e caratteri casuali con `rand()` | 1.1.0 |
| [Il Natale di Ebenezer Byte](https://micsalv.github.io/didattica-informatica/c/escape-room/il-natale-di-ebenezer-byte/) | Escape room | II–III (dopo lo svolgimento dei prerequisiti) | Struttura selezione: `if`, `else`, `else if`, selezioni annidate, confronti, caratteri e numeri casuali | 1.0.0 |

### Programmazione C++

| Attività | Tipo | Classi | Argomento | Versione |
|---|---|---|---|---|
| [Il Codice di Babbo Natale](https://micsalv.github.io/didattica-informatica/cpp/escape-room/il-codice-di-babbo-natale/) | Escape room | II–III | Struttura selezione e operatori logici | 1.1.0 |
| [Il Guastafeste Verde](https://micsalv.github.io/didattica-informatica/cpp/escape-room/il-guastafeste-verde/) | Escape room | III | Procedure e funzioni | 1.1.0 |

### Fondamenti di Informatica

| Attività | Tipo | Classi | Argomento | Versione |
|---|---|---|---|---|
| [La Squadra Anti-Spettri](https://micsalv.github.io/didattica-informatica/fondamenti-informatica/escape-room/squadra-anti-spettri/) | Escape room | I | Architettura degli elaboratori e sistemi operativi | 1.1.0 |
| [Le Carte della Squadra](https://micsalv.github.io/didattica-informatica/fondamenti-informatica/flashcard/squadra-anti-spettri/) | Flashcard | I | Ripasso generale su architettura degli elaboratori e sistemi operativi | 1.2.0 |

### HTML e CSS

| Attività | Tipo | Classi | Argomento | Versione |
|---|---|---|---|---|
| [La Cripta del Conte Markup](https://micsalv.github.io/didattica-informatica/html/escape-room/la-cripta-del-conte-markup/) | Escape room | IV | HTML5: struttura del documento, testi, liste, tabelle, immagini e collegamenti | 1.2.0 |
| [Il Villaggio di Mastro Div](https://micsalv.github.io/didattica-informatica/html/escape-room/il-villaggio-di-mastro-div/) | Escape room | IV | HTML5 e CSS3: selettori, box model, div e posizionamento, tag semantici e sfondi | 1.1.0 |

## 02 / Utilizzo didattico

- **Studenti:** utilizzare le attività per esercitarsi, consolidare le conoscenze e ripassare gli argomenti affrontati in classe.
- **Docenti:** integrare le risorse nelle attività di laboratorio, recupero e consolidamento, in funzione del percorso didattico.

**Avvertenza:** le attività sono pensate per l'esercitazione e il ripasso, non per la valutazione. Trattandosi di pagine eseguite nel browser, le risposte possono essere ricavate dal codice sorgente.

### Altri strumenti didattici

**Convertitori di Base** — strumenti interattivi per lo studio dei sistemi di numerazione: calcolo posizionale, divisioni successive e raggruppamento dei bit.

[Utilizza gli strumenti online](https://micsalv.github.io/convertitori-binari/) · [Repository](https://github.com/micsalv/convertitori-binari)

## 03 / Struttura del repository

Ogni attività si trova in una cartella con il percorso `ambito/tipo/attività`.

- **Ambiti attualmente presenti:** `c`, `cpp`, `html`, `fondamenti-informatica`.
- **Altri ambiti previsti:** `python`, `sql`, `reti`, `sicurezza`.
- **Tipi di attività:** `escape-room`, `flashcard`; previsti anche `quiz` e `mappe-mentali`.
- **Nomenclatura:** titoli delle cartelle in minuscolo, parole separate da trattini (kebab-case), senza spazi né caratteri speciali.
- **Autonomia:** ogni attività contiene i propri file HTML, CSS e JavaScript, separati, e le eventuali immagini nella sottocartella `immagini/`. Gli asset istituzionali e il relativo CSS sono locali in `assets/brand/`. Le attività non dipendono da altre cartelle e possono essere spostate o copiate senza modifiche.

## 04 / Licenza e attribuzione

© 2026 Michele Salvemini. I contenuti didattici e il codice HTML, CSS e JavaScript sono rilasciati con licenza [Creative Commons Attribuzione – Non commerciale – Non opere derivate 4.0 Internazionale (CC BY-NC-ND 4.0)](https://creativecommons.org/licenses/by-nc-nd/4.0/). Vedi il file [LICENSE](LICENSE), conservato invariato. Per le illustrazioni valgono anche le condizioni delle risorse di terze parti. I nuovi elementi di identità istituzionale sono soggetti alle condizioni separate descritte in [BRAND-RIGHTS.md](BRAND-RIGHTS.md).

In sintesi:

- si possono usare in classe e condividere nella versione originale, citando l'autore;
- non si possono usare a fini commerciali;
- non si possono condividere versioni modificate; per gli adattamenti non consentiti dalla licenza occorre il permesso dell'autore.

Esempio di citazione: «Il Laboratorio del Codice Perduto» di Michele Salvemini, CC BY-NC-ND 4.0.

Per usi non previsti dalla licenza è possibile contattare l'autore tramite il suo [profilo GitHub](https://github.com/micsalv).

---

Se trovi utili queste risorse, puoi sostenere la visibilità del progetto assegnando una Star al repository o condividendo il catalogo con altri docenti.
