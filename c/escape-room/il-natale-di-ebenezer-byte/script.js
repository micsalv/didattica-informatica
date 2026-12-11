// Motore Escape Room Factory — candidato v1.0.0, derivato da Ebenezer Byte.
// Autore originale: Michele Salvemini. CC BY-NC-ND 4.0. Uso formativo, non valutazione protetta.
const cTotaleEnigmi = cEnigmi.length;
const cNumeroOpzioni = cConfig.numeroOpzioni;
const cEtichetteOpzioni = Array.from({length:cNumeroOpzioni}, (_,i)=>String.fromCharCode(65+i));
const cCartellaImmagini = "immagini/";
const cLunghezzeParole = cConfig.lunghezzeParole;
const cRitardoRiprovaMs = cConfig.ritardoRiprovaMs;
const cPuntiRispostaCorretta = cConfig.puntiCorretta;
const cPenalitaErrore = cConfig.penalitaErrore;
const cPuntiBonus = cConfig.puntiBonus;
const cMinutiBonus = cConfig.minutiBonus;
const cErroriMassimiBonus = cConfig.erroriMassimiBonus;
const cMillisecondiPerSecondo = 1000;
const cMillisecondiPerMinuto = 60000;
const cTempoBonusMs = cMinutiBonus === null ? Infinity : cMinutiBonus * cMillisecondiPerMinuto;
const cIntervalloCronometroMs = 250;
const cValoreIniziale = 5381;
const cMoltiplicatore = 33;
const cModuloImpronta = 4294967296;
const cNumeroFantasmi = cConfig.numeroFantasmi || 0;
const cNumeroFiocchi = cConfig.numeroFiocchi || 0;

// ============================================================
// VARIABILI DI STATO
// ============================================================

// Eccezione motivata alla regola "evitare variabili globali": le funzioni che
// rispondono ai click o agli intervalli di tempo non ricevono parametri dal browser,
// quindi lo stato del gioco deve essere condiviso a livello di script.
let bloccoRisposta = false;
let generazionePartita = 0;
function scorrimento() { return matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"; }
function focusCarta() { const c = document.getElementById("current-card"); c.tabIndex = -1; c.focus({preventScroll:true}); }
let indiceCorrente = 0;          // posizione dell'enigma mostrato (0 = primo)
let enigmiRisolti = 0;           // numero di risposte corrette date
let erroriTotali = 0;            // numero di risposte sbagliate in tutta la partita
let inAttesaProssimo = false;    // true dopo una risposta corretta, finché non si preme il pulsante di avanzamento
let partitaIniziata = false;     // true dopo aver premuto "Avvia"
let partitaTerminata = false;    // true quando viene risolto l'ultimo enigma
let istanteInizio = 0;           // orologio del computer (in ms) al momento dell'avvio
let durataFinaleMs = 0;          // durata della partita, fissata quando si risolve l'ultimo enigma
let idCronometro = null;         // identificativo dell'intervallo che aggiorna il cronometro
let lettereRaccolte = new Array(cTotaleEnigmi).fill(null);   // null = lettera non ancora conquistata
let opzioniMostrate = [];        // le tre risposte dell'enigma corrente, nell'ordine (mescolato) in cui appaiono
let opzioneErrata = new Array(cNumeroOpzioni).fill(false);   // true per le risposte già sbagliate nell'enigma corrente

// ============================================================
// TESTI SICURI
// ============================================================

// Sostituisce i caratteri speciali dell'HTML con le rispettive entità, così un testo come
// "<body>" viene mostrato com'è e non interpretato dal browser come un tag
function proteggi(testo) {
    return testo.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Come proteggi(), ma protegge anche le virgolette doppie: serve per i testi scritti dentro un attributo HTML (alt)
function proteggiAttributo(testo) {
    return proteggi(testo).replace(/"/g, "&quot;");
}

// Protegge il testo e trasforma i frammenti scritti tra apici inversi in codice in linea
function formattaTesto(testo) {
    return proteggi(testo).replace(/`([^`]+)`/g, '<code class="inline">$1</code>');
}

// ============================================================
// OFFUSCAMENTO DELLE RISPOSTE
// ============================================================

// Calcola un numero ("impronta") a partire da un testo: lo stesso testo dà sempre
// lo stesso numero, ma il numero non è protezione crittografica: le risposte possono essere ricavate dal sorgente.
// Il resto della divisione per cModuloImpronta mantiene il risultato entro 32 bit.
function calcolaImpronta(testo) {
    let impronta = cValoreIniziale;

    for (let i = 0; i < testo.length; i++) {
        impronta = (impronta * cMoltiplicatore + testo.charCodeAt(i)) % cModuloImpronta;
    }

    return impronta;
}

// Una risposta è corretta se l'impronta di "identificativo:testo" coincide con quella
// memorizzata nell'enigma. L'identificativo evita che due enigmi con la stessa risposta
// abbiano la stessa impronta.
function rispostaCorretta(enigma, testoScelto) {
    return calcolaImpronta(enigma.id + ":" + testoScelto) === enigma.impronta;
}

// Restituisce una copia dell'elenco con gli elementi in ordine casuale (algoritmo di Fisher-Yates).
// Si lavora su una copia per non alterare l'ordine originale dei dati.
function mescolaOpzioni(elenco) {
    const copia = elenco.slice();

    // Si parte dall'ultima posizione e la si scambia con una posizione casuale tra 0 e i
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temporaneo = copia[i];

        copia[i] = copia[j];
        copia[j] = temporaneo;
    }

    return copia;
}

// ============================================================
// CRONOMETRO E PUNTEGGIO
// ============================================================

// Aggiunge uno zero davanti ai numeri a una cifra (7 diventa "07")
function dueCifre(numero) {
    if (numero < 10) {
        return "0" + numero;
    }

    return String(numero);
}

// Trasforma una durata in millisecondi nel formato mm:ss
function formattaTempo(millisecondi) {
    const minuti = Math.floor(millisecondi / cMillisecondiPerMinuto);
    const secondi = Math.floor((millisecondi % cMillisecondiPerMinuto) / cMillisecondiPerSecondo);

    return dueCifre(minuti) + ":" + dueCifre(secondi);
}

// Durata della partita fino a questo momento.
// Si confrontano due orari dell'orologio (invece di contare quante volte scatta
// l'intervallo) perché i browser rallentano i timer nelle schede in secondo piano.
function durataCorrenteMs() {
    if (partitaTerminata) {
        return durataFinaleMs;
    }

    if (partitaIniziata) {
        return Math.max(0, performance.now() - istanteInizio);
    }

    return 0;
}

// Punteggio senza bonus: punti per le risposte corrette meno le penalità per gli errori
function calcolaPunteggioBase() {
    return enigmiRisolti * cPuntiRispostaCorretta - erroriTotali * cPenalitaErrore;
}

// Il bonus spetta solo se si rispettano entrambe le condizioni: tempo e numero di errori
function condizioniBonusRispettate(durataMs) {
    return cPuntiBonus > 0 && durataMs <= cTempoBonusMs && erroriTotali <= cErroriMassimiBonus;
}

// Aggiorna cronometro, punti, errori e stato del bonus nel pannello in alto
function aggiornaStatistiche() {
    const durata = durataCorrenteMs();
    const bonusRispettato = condizioniBonusRispettate(durata);
    const etichettaBonus = document.getElementById("bonus-text");
    let punti = calcolaPunteggioBase();

    if (partitaTerminata && bonusRispettato) {
        punti += cPuntiBonus;
    }

    document.getElementById("timer-text").textContent = formattaTempo(durata);
    document.getElementById("score-text").textContent = punti;
    document.getElementById("errors-text").textContent = erroriTotali;

    if (cPuntiBonus === 0) {
        etichettaBonus.textContent = "Bonus disattivato";
    } else if (partitaTerminata) {
        if (bonusRispettato) {
            etichettaBonus.textContent = "🌟 Bonus ottenuto!";
        } else {
            etichettaBonus.textContent = "🌟 Bonus non ottenuto";
        }
    } else if (bonusRispettato) {
        etichettaBonus.textContent = "🌟 Bonus ancora possibile";
    } else {
        etichettaBonus.textContent = "🌟 Bonus non più possibile";
    }

    if (bonusRispettato) {
        etichettaBonus.className = "bonus-badge bonus-ok";
    } else {
        etichettaBonus.className = "bonus-badge bonus-perso";
    }
}

// Avvia la partita: parte il cronometro e compare il primo enigma
function avviaPartita() {
    if (partitaIniziata) return;
    partitaIniziata = true;
    partitaTerminata = false;
    istanteInizio = performance.now();

    document.getElementById("start-area").classList.add("hidden");
    idCronometro = setInterval(aggiornaStatistiche, cIntervalloCronometroMs);
    aggiornaStatistiche();
    mostraEnigmaCorrente();
    focusCarta();
    document.getElementById("current-card").scrollIntoView({ behavior: scorrimento(), block: "center" });
}

// Ferma il cronometro e memorizza la durata finale (chiamata quando si risolve l'ultimo enigma)
function fermaCronometro() {
    clearInterval(idCronometro);
    idCronometro = null;
    durataFinaleMs = Math.max(0, performance.now() - istanteInizio);
    partitaTerminata = true;
    aggiornaStatistiche();
}

// ============================================================
// DECORAZIONI DI SFONDO
// ============================================================

// Crea i fantasmi che attraversano lo schermo, con altezza, velocità e dimensione casuali
function creaFantasmi() {
    const contenitore = document.getElementById("particles");

    for (let i = 0; i < cNumeroFantasmi; i++) {
        const fantasma = document.createElement("div");

        fantasma.className = "ghost";
        fantasma.textContent = "👻";
        fantasma.style.top = (5 + Math.random() * 60) + "%";
        fantasma.style.animationDuration = (16 + Math.random() * 18) + "s";
        fantasma.style.animationDelay = (Math.random() * 20) + "s";
        fantasma.style.fontSize = (1 + Math.random() * 1.4) + "rem";
        contenitore.appendChild(fantasma);
    }
}

// Crea i fiocchi di neve che cadono dall'alto: sono disegnati con il CSS, non con un emoji
function creaFiocchi() {
    const contenitore = document.getElementById("particles");

    for (let i = 0; i < cNumeroFiocchi; i++) {
        const fiocco = document.createElement("div");
        const dimensione = 4 + Math.random() * 6;

        fiocco.className = "snow";
        fiocco.style.left = (Math.random() * 100) + "%";
        fiocco.style.width = dimensione + "px";
        fiocco.style.height = dimensione + "px";
        fiocco.style.animationDuration = (8 + Math.random() * 10) + "s";
        fiocco.style.animationDelay = (Math.random() * 14) + "s";
        contenitore.appendChild(fiocco);
    }
}

// ============================================================
// VISUALIZZAZIONE DELL'ENIGMA
// ============================================================

// Carica in anticipo l'immagine di un enigma, così quando compare la card l'immagine è già pronta
function precaricaImmagine(indice) {
    if (indice >= 0 && indice < cTotaleEnigmi && cEnigmi[indice].immagine) {
        const immagine = new Image();

        immagine.src = cCartellaImmagini + cEnigmi[indice].immagine;
    }
}

// Crea il pulsante di una risposta e collega il click alla funzione di verifica.
// La creazione è in una funzione a parte così ogni pulsante "ricorda" il proprio indice.
function creaOpzione(testo, indice) {
    const pulsante = document.createElement("button");

    pulsante.type = "button";
    pulsante.className = "option";
    pulsante.id = "opt-" + indice;
    pulsante.innerHTML = '<span class="option-letter">' + cEtichetteOpzioni[indice] + "</span>" +
                         '<span class="option-text">' + formattaTesto(testo) + "</span>";
    pulsante.addEventListener("click", function () {
        selezionaOpzione(indice);
    });

    return pulsante;
}

// Mostra nell'area centrale la card dell'enigma corrente (o il messaggio finale)
function mostraEnigmaCorrente() {
    const areaEnigma = document.getElementById("card-area");
    areaEnigma.innerHTML = "";

    if (indiceCorrente >= cTotaleEnigmi) {
        areaEnigma.innerHTML = '<div class="waiting-screen">' + proteggi(cConfig.testi.completato) + '</div>';
        return;
    }

    const enigma = cEnigmi[indiceCorrente];
    const card = document.createElement("div");
    let etichettaAvanti = proteggi(cConfig.testi.avanti);
    let bloccoCodice = "";

    // All'ultimo enigma non esiste un "prossimo": si usa l’etichetta finale
    if (indiceCorrente === cTotaleEnigmi - 1) {
        etichettaAvanti = proteggi(cConfig.testi.finale);
    }

    // Alcuni enigmi non hanno codice da mostrare: in quel caso non si crea il riquadro
    if (enigma.codice) {
        bloccoCodice = '<pre class="card-code">' + proteggi(enigma.codice) + "</pre>";
    }

    // Le risposte vengono mescolate a ogni visualizzazione, così la posizione
    // della risposta corretta cambia anche ricominciando il gioco
    opzioniMostrate = mescolaOpzioni(enigma.opzioni);

    // Nel nuovo enigma nessuna risposta è ancora stata sbagliata
    opzioneErrata = new Array(cNumeroOpzioni).fill(false);

    card.className = "card";
    card.id = "current-card";
    card.innerHTML =
        '<div class="card-header">' +
            '<div class="card-number">' + (indiceCorrente + 1) + "</div>" +
            '<div class="card-heading">' +
                '<div class="card-title">' + proteggi(enigma.emoji || "") + " " + proteggi(enigma.titolo) + "</div>" +
                '<div class="card-place">📍 ' + proteggi(enigma.luogo || "") + "</div>" +
            "</div>" +
        "</div>" +
        (enigma.immagine ? '<img class="card-image" src="' + proteggiAttributo(cCartellaImmagini + enigma.immagine) + '" alt="' +
            proteggiAttributo(enigma.descrizioneImmagine || "") + '" width="1280" height="698">' : '') +
        '<div class="card-scene">' + formattaTesto(enigma.scena) + "</div>" +
        bloccoCodice +
        '<div class="card-question">' + formattaTesto(enigma.domanda) + "</div>" +
        '<div class="options" id="options"></div>' +
        '<div class="feedback" id="feedback" aria-live="polite"></div>' +
        '<button class="next-btn" id="next-btn" type="button">' + etichettaAvanti + "</button>";

    areaEnigma.appendChild(card);
    const illustrazione = card.querySelector(".card-image");
    if (illustrazione) {
        illustrazione.addEventListener("error", () => {
            const alternativa = document.createElement("p");
            alternativa.className = "image-fallback";
            alternativa.textContent = "Illustrazione non disponibile. " + (enigma.descrizioneImmagine || "");
            illustrazione.replaceWith(alternativa);
        }, {once:true});
    }

    // Mentre lo studente legge questo enigma si prepara l'immagine del prossimo
    precaricaImmagine(indiceCorrente + 1);

    const contenitoreOpzioni = document.getElementById("options");
    for (let i = 0; i < cNumeroOpzioni; i++) {
        contenitoreOpzioni.appendChild(creaOpzione(opzioniMostrate[i], i));
    }

    document.getElementById("next-btn").addEventListener("click", vaiAvanti);
}

// Blocca (false) o sblocca (true) tutti i pulsanti delle risposte
function impostaOpzioniAttive(attive) {
    for (let i = 0; i < cNumeroOpzioni; i++) {
        document.getElementById("opt-" + i).disabled = !attive;
    }
}

// Sblocca solo le risposte non ancora sbagliate: una risposta errata resta segnata in rosso,
// così lo stesso errore non viene penalizzato due volte
function riabilitaOpzioniNonErrate() {
    for (let i = 0; i < cNumeroOpzioni; i++) {
        const pulsante = document.getElementById("opt-" + i);

        // Il pulsante può non esistere più se nel frattempo si è premuto "Ricomincia"
        if (pulsante !== null && !opzioneErrata[i]) {
            pulsante.disabled = false;
        }
    }
}

// ============================================================
// VERIFICA DELLA RISPOSTA
// ============================================================

// Controlla la risposta scelta e aggiorna interfaccia, punteggio e stato
function selezionaOpzione(indiceScelto) {
    if (!partitaIniziata || partitaTerminata || inAttesaProssimo || bloccoRisposta || opzioneErrata[indiceScelto] || !Number.isInteger(indiceScelto) || indiceScelto < 0 || indiceScelto >= cNumeroOpzioni) {
        return;
    }

    const enigma = cEnigmi[indiceCorrente];
    const card = document.getElementById("current-card");
    const feedback = document.getElementById("feedback");
    const pulsanteScelto = document.getElementById("opt-" + indiceScelto);

    // Blocco le opzioni subito, per evitare click multipli mentre si mostra il feedback
    bloccoRisposta = true;
    const generazione = generazionePartita;
    const enigmaCorrente = indiceCorrente;
    impostaOpzioniAttive(false);

    if (rispostaCorretta(enigma, opzioniMostrate[indiceScelto])) {
        pulsanteScelto.classList.add("selected-correct");
        feedback.className = "feedback correct show";
        feedback.innerHTML = "✅ <strong>Corretto!</strong> +" + cPuntiRispostaCorretta + " punti. " + formattaTesto(enigma.spiegazione);
        card.classList.add("solved");

        enigmiRisolti++;
        lettereRaccolte[indiceCorrente] = enigma.lettera;
        aggiornaProgresso();
        mostraLettere();

        // Risolto l'ultimo enigma il tempo si ferma; negli altri casi si aggiorna solo il punteggio
        if (enigmiRisolti === cTotaleEnigmi) {
            fermaCronometro();
        } else {
            aggiornaStatistiche();
        }

        // Le opzioni restano bloccate: si può solo proseguire con il pulsante di avanzamento
        inAttesaProssimo = true;
        document.getElementById("next-btn").classList.add("show");
        document.getElementById("next-btn").focus();
    } else {
        erroriTotali++;
        opzioneErrata[indiceScelto] = true;
        aggiornaStatistiche();

        pulsanteScelto.classList.add("selected-wrong");
        feedback.className = "feedback wrong show";
        feedback.innerHTML = "<strong>Risposta non corretta.</strong> " + (cPenalitaErrore ? "−" + cPenalitaErrore + " pt. " : "") + proteggi(cConfig.testi.errore);

        // La classe .wrong avvia l'animazione di scuotimento (dura 0,5 s)
        card.classList.add("wrong");
        setTimeout(function () {
            card.classList.remove("wrong");
        }, 600);

        // Dopo una breve pausa lo studente può riprovare con le risposte non ancora sbagliate
        setTimeout(function () {
            if (generazione !== generazionePartita || enigmaCorrente !== indiceCorrente) return;
            bloccoRisposta = false;
            riabilitaOpzioniNonErrate();
            document.querySelector(".option:not(:disabled)")?.focus();
            feedback.classList.remove("show");
        }, cRitardoRiprovaMs);
    }
}

// Passa all'enigma successivo oppure, dopo l'ultimo, controlla il completamento
function vaiAvanti() {
    if (!inAttesaProssimo) return;
    bloccoRisposta = false;
    inAttesaProssimo = false;
    indiceCorrente++;

    if (indiceCorrente >= cTotaleEnigmi) {
        document.getElementById("card-area").innerHTML =
            '<div class="waiting-screen">' + proteggi(cConfig.testi.completato) + '</div>';
        controllaCompletamento();
        return;
    }

    mostraEnigmaCorrente();
    focusCarta();
    document.getElementById("current-card").scrollIntoView({ behavior: scorrimento(), block: "center" });
}

// ============================================================
// PROGRESSO E LETTERE
// ============================================================

// Aggiorna la barra di avanzamento e il contatore "risolti / totale"
function aggiornaProgresso() {
    const percentuale = (enigmiRisolti / cTotaleEnigmi) * 100;

    document.getElementById("progress-fill").style.width = percentuale + "%";
    document.getElementById("progress-text").textContent = enigmiRisolti + " / " + cTotaleEnigmi;
}

// Ridisegna le caselle delle lettere, raggruppate per parola: piene se conquistate, "?" altrimenti
function mostraLettere() {
    const riga = document.getElementById("letters-row");
    let posizione = 0;

    riga.innerHTML = "";

    for (let p = 0; p < cLunghezzeParole.length; p++) {
        const gruppo = document.createElement("div");

        gruppo.className = "letter-word";

        for (let k = 0; k < cLunghezzeParole[p]; k++) {
            const casella = document.createElement("div");

            casella.className = "letter-slot";

            if (lettereRaccolte[posizione] !== null) {
                casella.classList.add("filled");
                casella.textContent = lettereRaccolte[posizione];
            } else {
                casella.textContent = "?";
            }

            gruppo.appendChild(casella);
            posizione++;
        }

        riga.appendChild(gruppo);
    }
}

// Unisce le lettere raccolte in parole separate da uno spazio
function componiFraseChiave() {
    const parole = [];
    let posizione = 0;

    for (let p = 0; p < cLunghezzeParole.length; p++) {
        parole.push(lettereRaccolte.slice(posizione, posizione + cLunghezzeParole[p]).join(""));
        posizione += cLunghezzeParole[p];
    }

    return parole.join(" ");
}

// ============================================================
// COMPLETAMENTO E RESET
// ============================================================

// Se tutti gli enigmi sono risolti mostra la frase chiave, il riepilogo del punteggio e la sezione finale
function controllaCompletamento() {
    if (enigmiRisolti === cTotaleEnigmi) {
        const sezioneFinale = document.getElementById("final-section");
        const puntiCorrette = enigmiRisolti * cPuntiRispostaCorretta;
        const puntiPenalita = erroriTotali * cPenalitaErrore;
        let testoBonus = cPuntiBonus === 0 ? "disattivato" : "nessuno (" + (cMinutiBonus === null ? "" : "oltre " + cMinutiBonus + " minuti o ") + "più di " + cErroriMassimiBonus + " errori)";
        let puntiBonus = 0;
        let testoPenalita = "0";

        if (condizioniBonusRispettate(durataFinaleMs)) {
            puntiBonus = cPuntiBonus;
            testoBonus = "+" + cPuntiBonus;
        }

        if (puntiPenalita > 0) {
            testoPenalita = erroriTotali + " × " + cPenalitaErrore + " = −" + puntiPenalita;
        }

        document.getElementById("key-display").textContent = componiFraseChiave();
        document.getElementById("sum-tempo").textContent = formattaTempo(durataFinaleMs);
        document.getElementById("sum-corrette").textContent =
            enigmiRisolti + " × " + cPuntiRispostaCorretta + " = +" + puntiCorrette;
        document.getElementById("sum-errori").textContent = testoPenalita;
        document.getElementById("sum-bonus").textContent = testoBonus;
        document.getElementById("sum-totale").textContent = (puntiCorrette - puntiPenalita + puntiBonus) + " punti";

        sezioneFinale.classList.add("show");

        // Attendo 0,4 s così l'ultima lettera è visibile prima dello scorrimento
        const generazione = generazionePartita;
        setTimeout(function () {
            if (generazione !== generazionePartita) return;
            sezioneFinale.tabIndex = -1;
            sezioneFinale.focus({preventScroll:true});
            sezioneFinale.scrollIntoView({ behavior: scorrimento() });
        }, 400);
    }
}

// Riporta il gioco alla situazione iniziale: si torna alla schermata con il pulsante "Avvia"
function ricominciaGioco() {
    generazionePartita++;
    bloccoRisposta = false;
    clearInterval(idCronometro);
    idCronometro = null;

    indiceCorrente = 0;
    enigmiRisolti = 0;
    erroriTotali = 0;
    inAttesaProssimo = false;
    partitaIniziata = false;
    partitaTerminata = false;
    istanteInizio = 0;
    durataFinaleMs = 0;
    lettereRaccolte = new Array(cTotaleEnigmi).fill(null);

    document.getElementById("card-area").innerHTML = "";
    document.getElementById("final-section").classList.remove("show");
    document.getElementById("start-area").classList.remove("hidden");
    aggiornaStatistiche();
    aggiornaProgresso();
    mostraLettere();
    document.getElementById("start-btn").focus({preventScroll:true});
    window.scrollTo({ top: 0, behavior: scorrimento() });
}

// ============================================================
// AVVIO
// ============================================================

// Scrive nelle regole mostrate nell'introduzione i valori delle costanti,
// così testo e punteggio reale non possono andare fuori sincronia
function compilaRegole() {
    // La configurazione è la sola fonte dei parametri e dei testi narrativi.
    document.title = cConfig.testi.titolo;
    for (const [id, campo] of Object.entries({"titolo-attivita":"titolo", "sottotitolo":"sottotitolo", "introduzione-1":"introduzione1", "introduzione-2":"introduzione2", "start-btn":"inizio", "titolo-finale":"titoloFinale", "messaggio-finale":"messaggioFinale", "crediti-immagini":"crediti"})) {
        const nodo = document.getElementById(id);
        if (nodo) nodo.textContent = cConfig.testi[campo] || "";
    }
    document.getElementById("numero-opzioni").textContent = cNumeroOpzioni;
    document.getElementById("regola-tempo").textContent = cMinutiBonus === null ? "senza limite di tempo, " : "entro ";
    document.getElementById("regola-minuti").hidden = cMinutiBonus === null;
    document.getElementById("regola-bonus-riga").hidden = cPuntiBonus === 0;
    document.getElementById("totale-enigmi").textContent = cTotaleEnigmi;
    document.getElementById("regola-punti").textContent = cPuntiRispostaCorretta;
    document.getElementById("regola-penalita").textContent = cPenalitaErrore;
    document.getElementById("regola-bonus").textContent = cPuntiBonus;
    document.getElementById("regola-minuti").textContent = cMinutiBonus === null ? "senza limite di tempo" : cMinutiBonus + " minuti";
    document.getElementById("regola-errori").textContent = cErroriMassimiBonus;
}

if (!cTotaleEnigmi || !Number.isInteger(cNumeroOpzioni) || cNumeroOpzioni < 2 || cNumeroOpzioni > 26 || cEnigmi.some(e => !Array.isArray(e.opzioni) || e.opzioni.length !== cNumeroOpzioni) || cLunghezzeParole.reduce((a,b)=>a+b,0) !== cTotaleEnigmi) {
    document.getElementById("start-btn").disabled = true;
    document.getElementById("card-area").textContent = "Configurazione non valida. Contattare il docente.";
    throw new Error("Configurazione non valida");
}
compilaRegole();
precaricaImmagine(0);
document.getElementById("start-btn").addEventListener("click", avviaPartita);
document.getElementById("reset-btn").addEventListener("click", ricominciaGioco);
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) { creaFantasmi(); creaFiocchi(); }
mostraLettere();
aggiornaProgresso();
aggiornaStatistiche();
