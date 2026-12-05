/*
    Autore: Michele Salvemini
    Classe: quarte - studenti che hanno svolto le esercitazioni CSS (CSS010-CSS100)
    Argomento: CSS3 e HTML5 - selettori, box model, div e posizionamento, tag semantici, sfondo
    Obiettivo: Gestire l'escape room: mostrare un enigma alla volta con risposte
               mescolate, verificare la risposta, assegnare una lettera, misurare
               il tempo, calcolare il punteggio e comporre la parola chiave finale
    Versione: 1.0
    Data: 05/12/2026
    Licenza: CC BY-NC-ND 4.0 - https://creativecommons.org/licenses/by-nc-nd/4.0/
*/

// ============================================================
// COSTANTI
// ============================================================

// Elenco degli enigmi, dal più facile al più difficile (4 facili, 8 medi, 8 difficili).
// Ogni enigma contiene:
//   id                                       -> codice univoco usato per calcolare l'impronta
//   emoji, titolo, luogo, scena, domanda     -> testi mostrati nella card (luogo e scena raccontano la tappa del percorso)
//   immagine, descrizioneImmagine            -> file nella cartella immagini/ e relativo testo alternativo (alt)
//   codice                                   -> codice HTML da analizzare (può essere vuoto)
//   opzioni                                  -> le tre risposte possibili (l'ordine qui NON è quello mostrato)
//   impronta                                 -> numero calcolato dalla risposta corretta (non indica quale sia)
//   lettera                                  -> lettera assegnata quando l'enigma viene risolto
//   spiegazione                              -> commento mostrato dopo la risposta corretta
// Nei testi i frammenti di codice vanno scritti tra apici inversi (`<body>`): vengono mostrati
// come codice e i caratteri < > & non vengono interpretati come HTML.
const cEnigmi = [
    {
        id: "N01",
        emoji: "🎄",
        titolo: "Il Cancello del Villaggio",
        luogo: "Ingresso",
        scena: "È la vigilia di Natale e il villaggio è al buio: Mastro Div, il vecchio elfo che parla soltanto CSS e HTML, ha spento tutte le luci. Il cancello si apre solo a chi sa leggere il cartello sopra l'arco.",
        immagine: "room-01-cancello.jpg",
        descrizioneImmagine: "Cancello innevato del villaggio di Natale con un arco di legno decorato di agrifoglio, una lanterna accesa e un piccolo elfo con la barba bianca che saluta.",
        codice: "<div class=\"intestazione\">\n    <h1>Il Villaggio di Natale</h1>\n</div>",
        domanda: "Quale tag semantico può sostituire questo `div`, perché contiene l'intestazione della pagina?",
        opzioni: ["`<header>`", "`<main>`", "`<aside>`"],
        impronta: 2777146481,
        lettera: "B",
        spiegazione: "`<header>` indica l'intestazione. `<main>` racchiude il contenuto principale e unico della pagina, `<aside>` un contenuto correlato ma non indispensabile."
    },
    {
        id: "N02",
        emoji: "🏮",
        titolo: "La Lanterna Magica",
        luogo: "Viale degli abeti",
        scena: "Oltrepassato il cancello percorri un viale di abeti coperti di neve. Due lanterne ti guardano: Mastro Div ne ha cambiato lo stile con una sola regola, e devi capire a chi si rivolge.",
        immagine: "room-02-viale.jpg",
        descrizioneImmagine: "Viale innevato tra abeti decorati con luci, con due lanterne di ferro appoggiate su ceppi di legno, una accesa e una spenta.",
        codice: "<p class=\"lanterna\">Accesa</p>\n<p class=\"lanterna\">Spenta</p>",
        domanda: "Quale selettore CSS colpisce tutti i paragrafi che hanno `class=\"lanterna\"`?",
        opzioni: ["`.lanterna`", "`#lanterna`", "`lanterna`"],
        impronta: 2621598034,
        lettera: "U",
        spiegazione: "Il punto `.` indica una classe e vale per tutti gli elementi che la usano. `#` indica un id, che deve essere unico, e `lanterna` da solo sarebbe un selettore di tipo."
    },
    {
        id: "N03",
        emoji: "🦌",
        titolo: "Il Fondo della Slitta",
        luogo: "Stazione delle renne",
        scena: "Nella stazione delle renne la slitta di Babbo Natale è pronta, ma sul fondo c'è una scritta che nessuno riesce più a collocare nella pagina. Mastro Div sorride dietro una balla di fieno.",
        immagine: "room-03-stazione.jpg",
        descrizioneImmagine: "Stazione innevata con una slitta rossa carica di pacchi, due renne che sbuffano nell'aria fredda e una scritta di auguri su un asse di legno.",
        codice: "<div class=\"fondo-slitta\">\n    <p>Buone feste da tutti gli elfi</p>\n</div>",
        domanda: "Quale tag semantico indica il piè di pagina?",
        opzioni: ["`<footer>`", "`<header>`", "`<nav>`"],
        impronta: 1383798233,
        lettera: "O",
        spiegazione: "`<footer>` è il piè di pagina, con informazioni come contatti e diritti. `<header>` è l'intestazione e `<nav>` contiene i collegamenti di navigazione."
    },
    {
        id: "N04",
        emoji: "📖",
        titolo: "Il Libro delle Istruzioni",
        luogo: "Bottega di Mastro Div",
        scena: "Nella bottega di Mastro Div un grande libro aperto spiega come far arrivare i colori alla pagina. Una riga è cerchiata di rosso: devi dire dove va scritta.",
        immagine: "room-04-bottega.jpg",
        descrizioneImmagine: "Bottega di legno con un grande libro aperto su un leggio, barattoli di vernice colorata, un camino acceso e un elfo che indica una riga con la piuma.",
        codice: "<link rel=\"stylesheet\" href=\"style.css\">",
        domanda: "Dove va scritto questo tag per collegare il foglio di stile alla pagina?",
        opzioni: ["Dentro `<head>`", "Dentro `<body>`, in fondo alla pagina", "Dentro `<footer>`"],
        impronta: 2880509449,
        lettera: "N",
        spiegazione: "Il collegamento al foglio di stile si scrive nel `<head>`; l'attributo `href` indica il nome del file CSS."
    },
    {
        id: "N05",
        emoji: "🪧",
        titolo: "Il Cartello Luminoso",
        luogo: "Piazza del villaggio",
        scena: "In piazza un cartello luminoso mostra un titolo che cambia aspetto. Per far accendere le lucine devi prevedere come lo mostrerà il browser.",
        immagine: "room-05-piazza.jpg",
        descrizioneImmagine: "Piazza innevata con un cartello di legno circondato da lucine colorate, un grande albero spento sullo sfondo e abitanti del villaggio in cappotto.",
        codice: "h2 {\n    color: darkgreen;\n    text-transform: uppercase;\n    letter-spacing: 3px;\n}",
        domanda: "Come appare il testo `<h2>Slitta</h2>` con questa regola?",
        opzioni: ["SLITTA, in verde scuro e con le lettere distanziate", "Slitta, in verde scuro e con le lettere distanziate", "SLITTA, in verde scuro e sottolineato"],
        impronta: 1937930931,
        lettera: "N",
        spiegazione: "`text-transform: uppercase` scrive in maiuscolo, `letter-spacing` distanzia le lettere e `color: darkgreen` sceglie il verde scuro. Non c'è nessuna sottolineatura."
    },
    {
        id: "N06",
        emoji: "🎁",
        titolo: "Il Pacco Imballato",
        luogo: "Magazzino dei regali",
        scena: "Nel magazzino un elfo imballa un pacco con tre strati di protezione e ti sfida: sai riconoscere ogni strato della scatola?",
        immagine: "room-06-magazzino.jpg",
        descrizioneImmagine: "Magazzino pieno di scaffali con pacchi regalo impilati e un elfo che avvolge un pacco rosso con carta e nastro.",
        codice: ".pacco {\n    padding: 10px;\n    border: 2px solid red;\n    margin: 20px;\n}",
        domanda: "Quale parte della scatola si trova tra il contenuto e il bordo?",
        opzioni: ["Il padding", "Il margin", "Lo sfondo"],
        impronta: 4041666079,
        lettera: "A",
        spiegazione: "Dall'interno verso l'esterno: contenuto, padding, bordo, margin. Il padding è lo spazio tra il contenuto e il bordo; il margin è fuori dal bordo."
    },
    {
        id: "N07",
        emoji: "🗺️",
        titolo: "La Mappa del Villaggio",
        luogo: "Ufficio informazioni",
        scena: "All'ufficio informazioni una mappa elenca i luoghi da visitare con un collegamento per ciascuno. Il tag che la racchiude è scritto a lettere piccole: indovina che cosa significa.",
        immagine: "room-07-ufficio.jpg",
        descrizioneImmagine: "Piccolo ufficio informazioni con una mappa illustrata del villaggio appesa al muro, frecce di legno e una campanella dorata sul bancone.",
        codice: "<nav>\n    <a href=\"piazza.html\">Piazza</a>\n    <a href=\"mercatino.html\">Mercatino</a>\n</nav>",
        domanda: "Che cosa indica il tag `<nav>`?",
        opzioni: ["Un gruppo di collegamenti di navigazione principale", "Il contenuto principale e unico della pagina", "Una curiosità collegata al tema ma non indispensabile"],
        impronta: 111325604,
        lettera: "T",
        spiegazione: "`<nav>` racchiude i collegamenti principali per spostarsi nel sito. Il contenuto principale è `<main>`, la curiosità collegata è `<aside>`."
    },
    {
        id: "N08",
        emoji: "🦌",
        titolo: "La Renna Pigra",
        luogo: "Stalla",
        scena: "Nella stalla una renna dorme sul fieno. Mastro Div l'ha spostata con due righe di CSS: prevedi dove si trova ora e che cosa ne è del suo posto.",
        immagine: "room-08-stalla.jpg",
        descrizioneImmagine: "Stalla di legno calda e luminosa con una renna dal naso lucido che dorme sul fieno e un gattino accoccolato accanto.",
        codice: ".renna {\n    position: relative;\n    top: 20px;\n    left: 40px;\n}",
        domanda: "Che cosa accade alla renna?",
        opzioni: ["Si sposta di 20px in basso e di 40px a destra, e il suo spazio originale resta riservato", "Si sposta di 20px in alto e di 40px a sinistra, e il suo spazio originale resta libero", "Esce dal flusso e si posiziona a 20px dall'alto e a 40px da sinistra della pagina"],
        impronta: 766389598,
        lettera: "A",
        spiegazione: "Con `relative` l'elemento si sposta rispetto alla sua posizione originale, che resta riservata. I valori positivi di `top` e `left` lo allontanano dai lati indicati: verso il basso e verso destra."
    },
    {
        id: "N09",
        emoji: "🧦",
        titolo: "La Slitta e il Calzino",
        luogo: "Rimessa delle slitte",
        scena: "Nella rimessa c'è una slitta con un regalo dentro e, appeso lì vicino, un calzino. Una regola di colore sceglie soltanto uno dei due.",
        immagine: "room-09-rimessa.jpg",
        descrizioneImmagine: "Rimessa con una slitta di legno che contiene un regalo e un calzino rosso appeso a una trave, lucine calde sul soffitto.",
        codice: "<div class=\"slitta\">\n    <p>Regalo</p>\n</div>\n<p>Calzino</p>\n\n.slitta p {\n    color: red;\n}",
        domanda: "Quale paragrafo diventa rosso?",
        opzioni: ["Solo «Regalo», perché si trova dentro `.slitta`", "Entrambi i paragrafi", "Solo «Calzino», perché è l'ultimo"],
        impronta: 2204666157,
        lettera: "L",
        spiegazione: "`.slitta p` seleziona i paragrafi che si trovano dentro un elemento con classe `slitta`. Il paragrafo «Calzino» è fuori dal `div`."
    },
    {
        id: "N10",
        emoji: "⏰",
        titolo: "La Barra del Campanile",
        luogo: "Torre dell'orologio",
        scena: "Sul campanile una barra con gli orari delle messe resta sempre visibile mentre guardi il paesaggio. Mastro Div ti chiede di spiegare come fa.",
        immagine: "room-10-campanile.jpg",
        descrizioneImmagine: "Campanile innevato con un grande orologio e una barra di legno con gli orari che resta in alto nell'inquadratura mentre il paesaggio scorre sotto.",
        codice: ".barra {\n    position: fixed;\n    top: 0;\n    left: 0;\n    width: 100%;\n}",
        domanda: "Che cosa accade quando l'utente scorre la pagina?",
        opzioni: ["La barra resta ferma in alto nella finestra", "La barra scorre insieme al resto della pagina", "La barra scompare finché non si torna in cima"],
        impronta: 4241449532,
        lettera: "E",
        spiegazione: "Con `fixed` l'elemento si posiziona rispetto alla finestra: resta fermo mentre il resto della pagina scorre, ed esce dal flusso."
    },
    {
        id: "N11",
        emoji: "🪟",
        titolo: "La Vetrina Appannata",
        luogo: "Negozio di giocattoli",
        scena: "Il negozio di giocattoli ha una vetrina appannata dal gelo. Dietro il vetro i giocattoli sembrano fantasmi: una sola dichiarazione ha fatto tutto.",
        immagine: "room-11-negozio.jpg",
        descrizioneImmagine: "Vetrina di un negozio di giocattoli appannata dal freddo, con orsetti e trenini che si intravedono dietro il vetro e fiocchi di neve sul davanzale.",
        codice: ".vetrina {\n    opacity: 0.3;\n}",
        domanda: "Che effetto ha questa regola sulla vetrina?",
        opzioni: ["L'intera vetrina, contenuto compreso, è visibile al 30%", "Solo lo sfondo diventa trasparente e il testo resta pieno", "La vetrina viene ridotta al 30% della sua larghezza"],
        impronta: 3962316017,
        lettera: "D",
        spiegazione: "`opacity` va da 0 (invisibile) a 1 (opaco) e agisce sull'intero elemento, contenuto e bordo compresi."
    },
    {
        id: "N12",
        emoji: "🔭",
        titolo: "Il Cielo di Stelle",
        luogo: "Osservatorio",
        scena: "All'osservatorio il cielo è stato dipinto con un'immagine di sfondo. Il foglio di stile si trova nella cartella `css` e le immagini nella cartella `img`, accanto a `index.html`.",
        immagine: "room-12-osservatorio.jpg",
        descrizioneImmagine: "Osservatorio di legno con un telescopio puntato su un cielo blu pieno di stelle e una luna gentile, con un elfo che prende appunti.",
        codice: ".cielo {\n    background-image: url(\"../img/stelle.png\");\n    background-repeat: no-repeat;\n}",
        domanda: "Che cosa indica `../` all'inizio del percorso?",
        opzioni: ["Si sale di una cartella rispetto a quella che contiene il file CSS", "Si entra nella cartella `img`", "Si usa l'indirizzo di un altro sito"],
        impronta: 617927852,
        lettera: "A",
        spiegazione: "Il percorso parte dalla cartella del file CSS: `../` risale alla cartella superiore, da cui si entra in `img`."
    },
    {
        id: "N13",
        emoji: "🧸",
        titolo: "L'Orsetto nel Laboratorio",
        luogo: "Laboratorio degli elfi",
        scena: "Nel laboratorio gli elfi montano i giocattoli, ma l'orsetto si è messo da solo in un angolo. Per ritrovarlo devi fare un conto con le misure.",
        immagine: "room-13-laboratorio.jpg",
        descrizioneImmagine: "Laboratorio degli elfi con banconi, ingranaggi dorati, un orsetto di peluche appoggiato in un angolo e un elfo con gli occhiali che misura con un metro.",
        codice: ".laboratorio {\n    position: relative;\n    width: 500px;\n    height: 300px;\n}\n\n.orsetto {\n    position: absolute;\n    bottom: 20px;\n    right: 50px;\n    width: 60px;\n    height: 70px;\n}",
        domanda: "Nessun elemento ha margini, padding o bordi. A quanti px dal lato sinistro di `.laboratorio` si trova il lato sinistro dell'orsetto?",
        opzioni: ["390 px", "440 px", "450 px"],
        impronta: 3114294037,
        lettera: "T",
        spiegazione: "Il riferimento è `.laboratorio`, che ha `position: relative`. Lato sinistro dell'orsetto = larghezza − right − larghezza orsetto = 500 − 50 − 60 = 390. In verticale, con lo stesso ragionamento: 300 − 20 − 70 = 210 px dall'alto."
    },
    {
        id: "N14",
        emoji: "📅",
        titolo: "La Finestra dell'Avvento",
        luogo: "Casa del calendario",
        scena: "Nella casa del calendario dell'Avvento le finestrelle brillano solo quando ci passi vicino. Mastro Div scrive due regole e ti chiede quando il vetro è davvero chiaro.",
        immagine: "room-14-calendario.jpg",
        descrizioneImmagine: "Casa di legno con una grande parete a caselle numerate di un calendario dell'Avvento, una finestrella aperta che emette una luce dorata.",
        codice: ".finestra {\n    opacity: 0.4;\n}\n\n.finestra:hover {\n    opacity: 1;\n}",
        domanda: "Quando la finestra è completamente opaca?",
        opzioni: ["Solo finché il puntatore è sopra la finestra", "Sempre, dopo il primo passaggio del puntatore", "Mai, perché `:hover` non agisce sull'opacità"],
        impronta: 3794303085,
        lettera: "U",
        spiegazione: "`:hover` è una pseudo-classe che vale solo mentre il puntatore è sopra l'elemento: quando il puntatore si allontana torna lo stile `opacity: 0.4`."
    },
    {
        id: "N15",
        emoji: "🍪",
        titolo: "La Scatola dei Biscotti",
        luogo: "Pasticceria",
        scena: "In pasticceria una scatola di biscotti deve entrare in uno scaffale largo il giusto. Il pasticcere ha dimenticato di contare gli strati.",
        immagine: "room-15-pasticceria.jpg",
        descrizioneImmagine: "Pasticceria natalizia con vassoi di biscotti decorati, una scatola di latta aperta e un pasticcere dal grembiule bianco che sorride.",
        codice: ".scatola {\n    width: 180px;\n    padding: 12px;\n    border: 3px solid brown;\n    margin: 10px;\n}",
        domanda: "Senza altre regole, quanto è larga la scatola dal bordo sinistro al bordo destro, margini esclusi?",
        opzioni: ["210 px", "186 px", "230 px"],
        impronta: 2403211310,
        lettera: "T",
        spiegazione: "180 (contenuto) + 2 × 12 (padding) + 2 × 3 (bordo) = 210 px. 186 ignora il padding; 230 include anche i margini (2 × 10)."
    },
    {
        id: "N16",
        emoji: "💌",
        titolo: "La Cartolina di Auguri",
        luogo: "Ufficio postale",
        scena: "All'ufficio postale una cartolina con i bordi tratteggiati deve essere infilata in una buca delle lettere. Il postino ti chiede quanto spazio occupa in orizzontale, margini compresi.",
        immagine: "room-16-posta.jpg",
        descrizioneImmagine: "Ufficio postale con una cassetta rossa, sacchi di lettere, una cartolina illustrata con bordo tratteggiato e un postino con la sciarpa a righe.",
        codice: ".cartolina {\n    width: 100px;\n    padding: 8px 14px;\n    border: 2px dashed green;\n    margin: 5px 10px;\n}",
        domanda: "Quanto spazio orizzontale occupa la cartolina in totale, margini compresi?",
        opzioni: ["152 px", "132 px", "128 px"],
        impronta: 2037661492,
        lettera: "T",
        spiegazione: "Con due valori, il primo vale per sopra e sotto e il secondo per destra e sinistra. Orizzontalmente: 100 + 2 × 14 + 2 × 2 + 2 × 10 = 152 px. 132 esclude i margini; 128 non conta né bordo né margini."
    },
    {
        id: "N17",
        emoji: "⭐",
        titolo: "Le Tre Stelle",
        luogo: "Cielo sopra il campanile",
        scena: "Sopra il campanile tre stelle sono sovrapposte. Solo una brillerà in primo piano, ma devi capire quale, perché la scrittura nel codice e il `z-index` danno indicazioni diverse.",
        immagine: "room-17-cielo.jpg",
        descrizioneImmagine: "Cielo notturno sopra un campanile con tre stelle di dimensioni diverse sovrapposte, una grande dorata davanti e due più piccole dietro.",
        codice: "<div class=\"luna\"></div>\n<div class=\"cometa\"></div>\n<div class=\"stella\"></div>\n\n.stella {\n    position: absolute;\n    z-index: 5;\n}\n\n.cometa {\n    position: absolute;\n    z-index: 2;\n}\n\n.luna {\n    position: absolute;\n}",
        domanda: "I tre elementi sono completamente sovrapposti. Qual è l'ordine di sovrapposizione, dal primo piano allo sfondo?",
        opzioni: ["`.stella`, `.cometa`, `.luna`", "`.luna`, `.cometa`, `.stella`", "`.cometa`, `.stella`, `.luna`"],
        impronta: 3792299941,
        lettera: "I",
        spiegazione: "Il `z-index` più alto sta sopra: `.stella` (5), poi `.cometa` (2); `.luna`, senza `z-index`, sta sotto. L'ordine di scrittura nell'HTML non prevale sul `z-index`."
    },
    {
        id: "N18",
        emoji: "🎅",
        titolo: "L'Albero e le Botteghe",
        luogo: "Piazza dell'albero",
        scena: "Nella piazza dell'albero le casette colorano il testo in due modi diversi: una regola riguarda i figli diretti, un'altra i discendenti. Devi dire chi è colpito da cosa.",
        immagine: "room-18-albero.jpg",
        descrizioneImmagine: "Piazza con un grande albero di Natale spento al centro, casette di legno con tetti innevati e un fornaio che esce da una bottega con un vassoio.",
        codice: "<div class=\"villaggio\">\n    <div class=\"bottega\">\n        <p>Forno</p>\n    </div>\n    <p>Municipio</p>\n</div>\n<p>Chiesa</p>\n\n.villaggio > p {\n    color: gold;\n}\n\n.bottega p {\n    color: red;\n}",
        domanda: "Di che colore risultano «Forno», «Municipio» e «Chiesa»? (Il colore predefinito del testo è nero.)",
        opzioni: ["Forno rosso, Municipio oro, Chiesa nera", "Forno rosso, Municipio oro, Chiesa oro", "Forno oro, Municipio oro, Chiesa nera"],
        impronta: 3987658328,
        lettera: "N",
        spiegazione: "`.villaggio > p` raggiunge solo i paragrafi figli diretti di `.villaggio`: «Municipio». `.bottega p` raggiunge «Forno». «Chiesa» è fuori da `.villaggio`, quindi resta nera."
    },
    {
        id: "N19",
        emoji: "⛲",
        titolo: "La Fontana Ghiacciata",
        luogo: "Fontana",
        scena: "Davanti all'albero c'è una fontana ghiacciata. Mastro Div l'ha messa nell'angolo con `position: absolute`, ma nessun contenitore intorno è posizionato.",
        immagine: "room-19-fontana.jpg",
        descrizioneImmagine: "Fontana di pietra ghiacciata al centro di una piazza innevata, con cristalli di ghiaccio che scintillano e un passerotto sul bordo.",
        codice: "<div class=\"piazza\">\n    <div class=\"fontana\">Fontana</div>\n</div>\n\n.piazza {\n    width: 300px;\n}\n\n.fontana {\n    position: absolute;\n    top: 0;\n    left: 0;\n}",
        domanda: "Rispetto a che cosa si posiziona la fontana?",
        opzioni: ["All'area iniziale della pagina", "Al contenitore `.piazza`, perché è il suo genitore", "Alla finestra del browser, come un elemento `fixed`"],
        impronta: 3218397431,
        lettera: "O",
        spiegazione: "Un elemento `absolute` si posiziona rispetto all'antenato più vicino con `position` diverso da `static`. Se non esiste, il riferimento è l'area iniziale della pagina."
    },
    {
        id: "N20",
        emoji: "🌟",
        titolo: "L'Albero del Villaggio",
        luogo: "Piazza, albero di Natale",
        scena: "Ecco l'albero spento, l'ultima prova prima di riaccendere il villaggio. La pagina di Mastro Div è fatta solo di `div`: scegli i tag semantici giusti per ognuno, in ordine, e le luci si accenderanno.",
        immagine: "room-20-albero-acceso.jpg",
        descrizioneImmagine: "Grande albero di Natale che si accende nel buio della piazza, circondato da elfi, abitanti, renne e casette illuminate; una stella dorata brilla in cima.",
        codice: "<div class=\"menu\">...collegamenti...</div>\n<div class=\"contenuto-unico\">...testo...</div>\n<div class=\"curiosita\">...nota...</div>\n<div class=\"fondo\">...contatti...</div>",
        domanda: "Quale sostituzione dei `div` con tag semantici è corretta (in ordine: menu, contenuto unico, curiosità, fondo pagina)?",
        opzioni: ["`<nav>`, `<main>`, `<aside>`, `<footer>`", "`<aside>`, `<main>`, `<nav>`, `<footer>`", "`<nav>`, `<aside>`, `<main>`, `<header>`"],
        impronta: 1345333114,
        lettera: "I",
        spiegazione: "Menu di collegamenti: `<nav>`. Contenuto principale unico: `<main>`. Curiosità collegata ma non indispensabile: `<aside>`. Fondo pagina: `<footer>`."
    }
];

const cTotaleEnigmi = cEnigmi.length;
const cNumeroOpzioni = 3;
const cEtichetteOpzioni = ["A", "B", "C"];

// Cartella che contiene le illustrazioni degli enigmi (un'immagine per ogni tappa del villaggio)
const cCartellaImmagini = "immagini/";

// Le lettere raccolte compongono la frase "BUON NATALE DA TUTTI NOI": la somma deve essere uguale a cTotaleEnigmi
const cLunghezzeParole = [4, 6, 2, 5, 3];

// Tempo (in millisecondi) per cui resta visibile il messaggio di errore prima di poter riprovare
const cRitardoRiprovaMs = 1500;

// Regole del punteggio
const cPuntiRispostaCorretta = 5;   // punti guadagnati per ogni enigma risolto
const cPenalitaErrore = 1;          // punti tolti per ogni risposta sbagliata
const cPuntiBonus = 10;             // punti aggiunti se si rispettano entrambe le condizioni del bonus
const cMinutiBonus = 40;            // condizione 1: finire entro questo numero di minuti
const cErroriMassimiBonus = 4;      // condizione 2: commettere al massimo questo numero di errori in totale

// Conversioni di tempo e frequenza di aggiornamento del cronometro
const cMillisecondiPerSecondo = 1000;
const cMillisecondiPerMinuto = 60000;
const cTempoBonusMs = cMinutiBonus * cMillisecondiPerMinuto;
const cIntervalloCronometroMs = 250;

// Parametri della funzione che calcola l'impronta di una risposta (vedi calcolaImpronta)
const cValoreIniziale = 5381;
const cMoltiplicatore = 33;
const cModuloImpronta = 4294967296;

// Parametri delle decorazioni di sfondo
const cNumeroStelline = 7;
const cNumeroFiocchi = 28;
const cSimboliVolanti = ["❄️", "⭐", "✨", "🎄"];

// ============================================================
// VARIABILI DI STATO
// ============================================================

// Eccezione motivata alla regola "evitare variabili globali": le funzioni che
// rispondono ai click o agli intervalli di tempo non ricevono parametri dal browser,
// quindi lo stato del gioco deve essere condiviso a livello di script.
let indiceCorrente = 0;          // posizione dell'enigma mostrato (0 = primo)
let enigmiRisolti = 0;           // numero di risposte corrette date
let erroriTotali = 0;            // numero di risposte sbagliate in tutta la partita
let inAttesaProssimo = false;    // true dopo una risposta corretta, finché non si preme il pulsante di avanzamento
let partitaIniziata = false;     // true dopo aver premuto "Entra nel villaggio"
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
// lo stesso numero, ma dal numero non si risale al testo leggendo il sorgente.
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
        return Date.now() - istanteInizio;
    }

    return 0;
}

// Punteggio senza bonus: punti per le risposte corrette meno le penalità per gli errori
function calcolaPunteggioBase() {
    return enigmiRisolti * cPuntiRispostaCorretta - erroriTotali * cPenalitaErrore;
}

// Il bonus spetta solo se si rispettano entrambe le condizioni: tempo e numero di errori
function condizioniBonusRispettate(durataMs) {
    return durataMs <= cTempoBonusMs && erroriTotali <= cErroriMassimiBonus;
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

    if (partitaTerminata) {
        if (bonusRispettato) {
            etichettaBonus.textContent = "⭐ Bonus ottenuto!";
        } else {
            etichettaBonus.textContent = "⭐ Bonus non ottenuto";
        }
    } else if (bonusRispettato) {
        etichettaBonus.textContent = "⭐ Bonus ancora possibile";
    } else {
        etichettaBonus.textContent = "⭐ Bonus non più possibile";
    }

    if (bonusRispettato) {
        etichettaBonus.className = "bonus-badge bonus-ok";
    } else {
        etichettaBonus.className = "bonus-badge bonus-perso";
    }
}

// Avvia la partita: parte il cronometro e compare il primo enigma
function avviaPartita() {
    partitaIniziata = true;
    partitaTerminata = false;
    istanteInizio = Date.now();

    document.getElementById("start-area").classList.add("hidden");
    idCronometro = setInterval(aggiornaStatistiche, cIntervalloCronometroMs);
    aggiornaStatistiche();
    mostraEnigmaCorrente();
    document.getElementById("current-card").scrollIntoView({ behavior: "smooth", block: "center" });
}

// Ferma il cronometro e memorizza la durata finale (chiamata quando si risolve l'ultimo enigma)
function fermaCronometro() {
    clearInterval(idCronometro);
    idCronometro = null;
    durataFinaleMs = Date.now() - istanteInizio;
    partitaTerminata = true;
    aggiornaStatistiche();
}

// ============================================================
// DECORAZIONI DI SFONDO
// ============================================================

// Crea le stelline e i simboli natalizi che attraversano lo schermo, con altezza, velocità e dimensione casuali
function creaStelline() {
    const contenitore = document.getElementById("particles");

    for (let i = 0; i < cNumeroStelline; i++) {
        const stellina = document.createElement("div");

        stellina.className = "stellina";
        stellina.textContent = cSimboliVolanti[Math.floor(Math.random() * cSimboliVolanti.length)];
        stellina.style.top = (5 + Math.random() * 60) + "%";
        stellina.style.animationDuration = (16 + Math.random() * 18) + "s";
        stellina.style.animationDelay = (Math.random() * 20) + "s";
        stellina.style.fontSize = (1 + Math.random() * 1.4) + "rem";
        contenitore.appendChild(stellina);
    }
}

// Crea i fiocchi di neve che cadono dall'alto: sono cerchi disegnati con il CSS, non emoji
function creaFiocchi() {
    const contenitore = document.getElementById("particles");

    for (let i = 0; i < cNumeroFiocchi; i++) {
        const fiocco = document.createElement("div");
        const dimensione = 4 + Math.random() * 7;

        fiocco.className = "neve";
        fiocco.style.left = (Math.random() * 100) + "%";
        fiocco.style.width = dimensione + "px";
        fiocco.style.height = dimensione + "px";
        fiocco.style.animationDuration = (7 + Math.random() * 9) + "s";
        fiocco.style.animationDelay = (Math.random() * 14) + "s";
        contenitore.appendChild(fiocco);
    }
}

// ============================================================
// VISUALIZZAZIONE DELL'ENIGMA
// ============================================================

// Carica in anticipo l'immagine di un enigma, così quando compare la card l'immagine è già pronta
function precaricaImmagine(indice) {
    if (indice >= 0 && indice < cTotaleEnigmi) {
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
        areaEnigma.innerHTML = '<div class="waiting-screen">🎄 Tutti gli enigmi risolti! 🎄</div>';
        return;
    }

    const enigma = cEnigmi[indiceCorrente];
    const card = document.createElement("div");
    let etichettaAvanti = "➡️ Prossimo enigma";
    let bloccoCodice = "";

    // All'ultimo enigma non esiste un "prossimo": il pulsante accende l'albero
    if (indiceCorrente === cTotaleEnigmi - 1) {
        etichettaAvanti = "🎄 Accendi l'albero";
    }

    // Alcuni enigmi non hanno codice da mostrare: in quel caso non si crea il riquadro
    if (enigma.codice !== "") {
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
                '<div class="card-title">' + enigma.emoji + " " + proteggi(enigma.titolo) + "</div>" +
                '<div class="card-place">📍 ' + proteggi(enigma.luogo) + "</div>" +
            "</div>" +
        "</div>" +
        '<img class="card-image" src="' + cCartellaImmagini + enigma.immagine + '" alt="' +
            proteggiAttributo(enigma.descrizioneImmagine) + '" width="1280" height="698">' +
        '<div class="card-scene">' + formattaTesto(enigma.scena) + "</div>" +
        bloccoCodice +
        '<div class="card-question">' + formattaTesto(enigma.domanda) + "</div>" +
        '<div class="options" id="options"></div>' +
        '<div class="feedback" id="feedback" aria-live="polite"></div>' +
        '<button class="next-btn" id="next-btn" type="button">' + etichettaAvanti + "</button>";

    areaEnigma.appendChild(card);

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
    if (inAttesaProssimo) {
        return;
    }

    const enigma = cEnigmi[indiceCorrente];
    const card = document.getElementById("current-card");
    const feedback = document.getElementById("feedback");
    const pulsanteScelto = document.getElementById("opt-" + indiceScelto);

    // Blocco le opzioni subito, per evitare click multipli mentre si mostra il feedback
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
    } else {
        erroriTotali++;
        opzioneErrata[indiceScelto] = true;
        aggiornaStatistiche();

        pulsanteScelto.classList.add("selected-wrong");
        feedback.className = "feedback wrong show";
        feedback.innerHTML = "❄️ <strong>Sbagliato!</strong> -" + cPenalitaErrore + " punto. Riprova... Mastro Div ti aspetta con pazienza.";

        // La classe .wrong avvia l'animazione di scuotimento (dura 0,5 s)
        card.classList.add("wrong");
        setTimeout(function () {
            card.classList.remove("wrong");
        }, 600);

        // Dopo una breve pausa lo studente può riprovare con le risposte non ancora sbagliate
        setTimeout(function () {
            riabilitaOpzioniNonErrate();
            feedback.classList.remove("show");
        }, cRitardoRiprovaMs);
    }
}

// Passa all'enigma successivo oppure, dopo l'ultimo, controlla il completamento
function vaiAvanti() {
    inAttesaProssimo = false;
    indiceCorrente++;

    if (indiceCorrente >= cTotaleEnigmi) {
        document.getElementById("card-area").innerHTML =
            '<div class="waiting-screen">🎄 Tutti gli enigmi risolti! 🎄</div>';
        controllaCompletamento();
        return;
    }

    mostraEnigmaCorrente();
    document.getElementById("current-card").scrollIntoView({ behavior: "smooth", block: "center" });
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

// Unisce le lettere raccolte in parole separate da uno spazio (BUON NATALE DA TUTTI NOI)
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
        let testoBonus = "nessuno (oltre " + cMinutiBonus + " minuti o più di " + cErroriMassimiBonus + " errori)";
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
        setTimeout(function () {
            sezioneFinale.scrollIntoView({ behavior: "smooth" });
        }, 400);
    }
}

// Riporta il gioco alla situazione iniziale: si torna alla schermata con il pulsante "Entra nel villaggio"
function ricominciaGioco() {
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
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ============================================================
// AVVIO
// ============================================================

// Scrive nelle regole mostrate nell'introduzione i valori delle costanti,
// così testo e punteggio reale non possono andare fuori sincronia
function compilaRegole() {
    document.getElementById("totale-enigmi").textContent = cTotaleEnigmi;
    document.getElementById("regola-punti").textContent = cPuntiRispostaCorretta;
    document.getElementById("regola-penalita").textContent = cPenalitaErrore;
    document.getElementById("regola-bonus").textContent = cPuntiBonus;
    document.getElementById("regola-minuti").textContent = cMinutiBonus;
    document.getElementById("regola-errori").textContent = cErroriMassimiBonus;
}

compilaRegole();
precaricaImmagine(0);
document.getElementById("start-btn").addEventListener("click", avviaPartita);
document.getElementById("reset-btn").addEventListener("click", ricominciaGioco);
creaStelline();
creaFiocchi();
mostraLettere();
aggiornaProgresso();
aggiornaStatistiche();
