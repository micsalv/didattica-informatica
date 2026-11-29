/*
    Autore: Michele Salvemini
    Classe: classi terze del Liceo Scientifico - Scienze Applicate che hanno svolto le esercitazioni di C++ su procedure e funzioni (FNZ010-FNZ220)
    Argomento: Linguaggio C++ - procedure e funzioni (prototipo, parametri per valore, return, scope, composizione)
    Obiettivo: Gestire l'escape room: mostrare un enigma alla volta con risposte mescolate, verificare la risposta, assegnare una lettera, misurare il tempo, calcolare il punteggio e comporre la frase finale
    Versione: 1.0
    Data: 28/11/2026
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
//   codice                                   -> codice C++ da analizzare (può essere vuoto)
//   opzioni                                  -> le tre risposte possibili (l'ordine qui NON è quello mostrato)
//   impronta                                 -> numero calcolato dalla risposta corretta (non indica quale sia)
//   lettera                                  -> lettera assegnata quando l'enigma viene risolto
//   spiegazione                              -> commento mostrato dopo la risposta corretta
// Nei testi i frammenti di codice vanno scritti tra apici inversi (`if (x > 3)`): vengono mostrati
// come codice e i caratteri < > & non vengono interpretati come HTML.
const cEnigmi = [
    {
        id: "G01",
        emoji: "🏘️",
        titolo: "La Piazza Spoglia",
        luogo: "Piazza del borgo",
        scena: "È la Vigilia di Natale e la piazza è deserta: il Guastafeste Verde ha portato via luci e regali e ha manomesso la Posta dei Doni. Il cancello della Posta si apre solo a chi sa chiamare una funzione.",
        immagine: "room-01-piazza.jpg",
        descrizioneImmagine: "Piazza di un borgo innevato con casette spoglie, un albero senza luci al centro, lanterne spente e, in lontananza, una grotta sul monte che brilla di luce verde.",
        codice: "",
        domanda: "Come si chiama, nel main, la funzione `int doppio(int pN);` con il valore 8, salvando il risultato nella variabile `r`?",
        opzioni: ["`r = doppio(8);`", "`doppio(8) = r;`", "`r = int doppio(8);`"],
        impronta: 3281685957,
        lettera: "N",
        spiegazione: "La chiamata scrive il nome della funzione con gli argomenti tra parentesi e il valore restituito viene assegnato a `r`. Il tipo di ritorno compare solo nel prototipo e nella definizione; a sinistra dell'assegnazione deve esserci la variabile, non la chiamata."
    },
    {
        id: "G02",
        emoji: "📮",
        titolo: "L'Ufficio Postale",
        luogo: "Ufficio postale",
        scena: "All'ufficio postale i pacchi arrivano in una grande cassa, ma il Guastafeste ha scambiato i timbri: i postini non ricordano più che cosa succede quando una funzione arriva alla riga con `return`.",
        immagine: "room-02-posta.jpg",
        descrizioneImmagine: "Ufficio postale rustico con sacchi di lettere e pacchi, un bancone con timbri, un postino perplesso con un timbro in mano, un camino spento e una ghirlanda appassita.",
        codice: "",
        domanda: "Che cosa fa l'istruzione `return` in una funzione?",
        opzioni: ["Stampa a video il valore calcolato dalla funzione", "Termina la funzione e restituisce un valore a chi l'ha chiamata", "Richiama la stessa funzione dall'inizio"],
        impronta: 3685826497,
        lettera: "A",
        spiegazione: "`return` conclude l'esecuzione della funzione e consegna un valore al punto della chiamata. Non stampa nulla (per quello serve `cout`) e non richiama la funzione."
    },
    {
        id: "G03",
        emoji: "🧸",
        titolo: "La Fabbrica dei Giocattoli",
        luogo: "Fabbrica dei giocattoli",
        scena: "Il nastro della fabbrica conta i trenini: ogni volta che ne esce uno, la procedura di conteggio riceve un numero e lo mostra.",
        immagine: "room-03-fabbrica.jpg",
        descrizioneImmagine: "Fabbrica di giocattoli con un nastro trasportatore carico di trenini di legno, ingranaggi e banchi da lavoro; una lampada verde illumina la scena in modo sinistro.",
        codice: "void stampaTrenini(int pQuantita) {\n    cout << pQuantita << \" \";\n}\n\n// nel main\nstampaTrenini(4);\nstampaTrenini(9);",
        domanda: "Che cosa stampa il programma?",
        opzioni: ["9 4", "13", "4 9"],
        impronta: 3503924822,
        lettera: "T",
        spiegazione: "Ogni chiamata passa un valore diverso al parametro `pQuantita`: la prima stampa `4`, la seconda `9`. Le chiamate sono indipendenti e non si sommano."
    },
    {
        id: "G04",
        emoji: "🥖",
        titolo: "La Panetteria",
        luogo: "Panetteria",
        scena: "In panetteria il fornaio riceve da ogni cliente un'iniziale per scrivere il nome sulla torta, usandola dentro la procedura `void scriviNome(char pIniziale)`.",
        immagine: "room-04-panetteria.jpg",
        descrizioneImmagine: "Panetteria calda con scaffali di pane e dolci, un fornaio con il cappello bianco che decora una torta con una lettera di glassa, un forno acceso e farina sul bancone.",
        codice: "",
        domanda: "Nella procedura `void scriviNome(char pIniziale)`, che cos'è `pIniziale`?",
        opzioni: ["Un parametro: la variabile che riceve il valore passato nella chiamata", "Una variabile globale visibile in tutto il programma", "Il valore che la procedura restituisce"],
        impronta: 1650329113,
        lettera: "A",
        spiegazione: "`pIniziale` è un parametro: nasce quando la procedura viene chiamata e riceve il valore indicato nella chiamata. Una procedura `void` non restituisce nulla."
    },
    {
        id: "G05",
        emoji: "🛒",
        titolo: "Il Mercatino",
        luogo: "Mercatino",
        scena: "Al mercatino il cassiere calcola lo sconto sottraendo il prezzo scontato da quello di listino. L'ordine in cui passa i due numeri alla procedura è importante.",
        immagine: "room-05-mercatino.jpg",
        descrizioneImmagine: "Mercatino di Natale con bancarelle di legno, cartellini dei prezzi, ghirlande e un cassiere che guarda due cartellini; la neve cade sulle tettoie.",
        codice: "void stampaDifferenza(int pA, int pB) {\n    cout << pA - pB;\n}\n\n// nel main\nstampaDifferenza(3, 10);",
        domanda: "Che cosa stampa il programma?",
        opzioni: ["7", "-7", "13"],
        impronta: 2969562735,
        lettera: "L",
        spiegazione: "Gli argomenti vengono assegnati ai parametri nell'ordine: `pA` vale 3 e `pB` vale 10, quindi si stampa 3 − 10 = −7."
    },
    {
        id: "G06",
        emoji: "📚",
        titolo: "La Biblioteca",
        luogo: "Biblioteca",
        scena: "In biblioteca i punti lettura di due schede si sommano chiamando due volte la stessa funzione e usando i valori restituiti in un'espressione.",
        immagine: "room-06-biblioteca.jpg",
        descrizioneImmagine: "Biblioteca di legno con scaffali di libri, due schede aperte su un leggio, una lampada da lettura e una bibliotecaria che somma dei numeri su un foglio.",
        codice: "int calcolaPunti(int pN) {\n    return pN * pN + 1;\n}\n\n// nel main\nint a;\na = calcolaPunti(2) + calcolaPunti(3);\ncout << a;",
        domanda: "Che cosa stampa il programma?",
        opzioni: ["26", "13", "15"],
        impronta: 2969598802,
        lettera: "E",
        spiegazione: "`calcolaPunti(2)` restituisce 5 e `calcolaPunti(3)` restituisce 10: la somma è 15. Il valore 26 sarebbe `calcolaPunti(5)`, mentre 13 si ottiene dimenticando il `+ 1`."
    },
    {
        id: "G07",
        emoji: "🪚",
        titolo: "La Falegnameria",
        luogo: "Falegnameria",
        scena: "In falegnameria servono le aree di due tavole quadrate da sommare per ordinare il legno. L'apprendista ha scritto due versioni alternative della stessa funzione.",
        immagine: "room-07-falegnameria.jpg",
        descrizioneImmagine: "Falegnameria con tavole di legno, seghe e martelli appesi, due tavole quadrate sul banco, un apprendista con la matita sull'orecchio e trucioli sul pavimento.",
        codice: "// Versione 1\nvoid areaQuadrato(int pLato) {\n    cout << pLato * pLato;\n}\n\n// Versione 2\nint areaQuadrato(int pLato) {\n    return pLato * pLato;\n}",
        domanda: "Quale versione permette di calcolare `areaQuadrato(2) + areaQuadrato(3)`?",
        opzioni: ["Solo la versione 2: restituisce un valore utilizzabile in un'espressione", "Solo la versione 1: stampa il valore", "Entrambe, nello stesso modo"],
        impronta: 3328543319,
        lettera: "T",
        spiegazione: "La versione 1 è una procedura: stampa e non restituisce nulla, quindi `areaQuadrato(2) + areaQuadrato(3)` non compila. La versione 2 restituisce un valore che si può sommare."
    },
    {
        id: "G08",
        emoji: "🌉",
        titolo: "Il Ponte del Disgelo",
        luogo: "Ponte del disgelo",
        scena: "Il guardiano del ponte lascia passare solo chi risponde `S` oppure `N` alla domanda «Vuoi attraversare?»: finché la risposta non è valida, la domanda si ripete.",
        immagine: "room-08-ponte.jpg",
        descrizioneImmagine: "Ponte di pietra e ghiaccio su un torrente che si scioglie, un guardiano con una lanterna verde, un cartello con due frecce e la neve che scivola dai parapetti.",
        codice: "char risposta;\ndo {\n    cout << \"Vuoi attraversare? (S/N): \";\n    cin >> risposta;\n} while ( ______ );",
        domanda: "Quale condizione completa il ciclo, in modo che la domanda si ripeta finché la risposta non è `S` oppure `N`?",
        opzioni: ["`(risposta != 'S') || (risposta != 'N')`", "`(risposta != 'S') && (risposta != 'N')`", "`(risposta == 'S') && (risposta == 'N')`"],
        impronta: 138613727,
        lettera: "O",
        spiegazione: "La risposta è non valida se è diversa da `S` e anche diversa da `N`: serve `&&`. Con `||` la condizione è sempre vera e il ciclo non finirebbe mai; con `==` e `&&` è sempre falsa e la domanda non si ripeterebbe."
    },
    {
        id: "G09",
        emoji: "🌲",
        titolo: "Il Bosco degli Abeti",
        luogo: "Bosco degli abeti",
        scena: "Nel bosco una bussola magica indica se un sentiero scende, sale o è in piano: la funzione `segno` restituisce un codice diverso per ciascuno dei tre casi.",
        immagine: "room-09-bosco.jpg",
        descrizioneImmagine: "Bosco di abeti innevati con tre sentieri che si separano, una bussola di ottone appesa a un ramo e una nebbiolina verde tra i tronchi.",
        codice: "int segno(int pN) {\n    int esito;\n    if (pN > 0) {\n        esito = 1;\n    } else if (pN < 0) {\n        esito = -1;\n    } else {\n        esito = 0;\n    }\n    return esito;\n}\n\n// nel main\ncout << segno(-8) * 2 + segno(5);",
        domanda: "Che cosa stampa il programma?",
        opzioni: ["1", "-2", "-1"],
        impronta: 2969706477,
        lettera: "R",
        spiegazione: "`segno(-8)` restituisce −1 e `segno(5)` restituisce 1: −1 · 2 + 1 = −1."
    },
    {
        id: "G10",
        emoji: "🪵",
        titolo: "La Capanna dei Guardaboschi",
        luogo: "Capanna dei guardaboschi",
        scena: "In una capanna due guardaboschi tengono ciascuno il proprio registro: in entrambi la variabile si chiama `punti`, ma non è la stessa.",
        immagine: "room-10-capanna.jpg",
        descrizioneImmagine: "Interno di una capanna di legno con due scrivanie, due registri aperti, due guardaboschi che scrivono, una stufa e una finestra sul bosco innevato.",
        codice: "void registroNord() {\n    int punti = 5;\n    cout << punti << \" \";\n}\n\nvoid registroSud() {\n    int punti = 8;\n    cout << punti << \" \";\n}\n\n// nel main\nregistroNord();\nregistroSud();\nregistroNord();",
        domanda: "Che cosa stampa il programma?",
        opzioni: ["5 8 5", "5 8 8", "5 13 18"],
        impronta: 1933691657,
        lettera: "N",
        spiegazione: "Le due `punti` sono variabili locali distinte, create a ogni chiamata e distrutte alla fine: nessuna ricorda il valore delle chiamate precedenti. Si stampa `5 8 5`."
    },
    {
        id: "G11",
        emoji: "🌾",
        titolo: "Il Fienile dei Sacchi",
        luogo: "Fienile dei sacchi",
        scena: "Nel fienile un solo conteggio dei sacchi è condiviso da tutti i guardiani: ciascuno lo aggiorna chiamando la stessa procedura.",
        immagine: "room-11-fienile.jpg",
        descrizioneImmagine: "Fienile con balle di fieno, una catasta di sacchi di tela, una lavagna con un numero e un guardiano che aggiunge un sacco alla pila, luce calda da una lanterna.",
        codice: "int sacchi = 3;\n\nvoid aggiungiSacco() {\n    sacchi = sacchi + 1;\n}\n\n// nel main\naggiungiSacco();\naggiungiSacco();\naggiungiSacco();\ncout << sacchi;",
        domanda: "Che cosa stampa il programma?",
        opzioni: ["4", "6", "3"],
        impronta: 220168862,
        lettera: "A",
        spiegazione: "`sacchi` è una variabile globale: la procedura la modifica direttamente e il valore resta tra una chiamata e l'altra. Dopo tre chiamate vale 3 + 3 = 6."
    },
    {
        id: "G12",
        emoji: "💎",
        titolo: "La Miniera di Cristalli",
        luogo: "Miniera di cristalli",
        scena: "Alla miniera una funzione controlla se il numero dei cristalli è pari e restituisce un codice: 1 se lo è, 0 altrimenti.",
        immagine: "room-12-miniera.jpg",
        descrizioneImmagine: "Galleria di una miniera con cristalli azzurri e verdi che brillano, un carrello su rotaie, un minatore con il casco e una lampada che proietta luce verde sulle pareti.",
        codice: "int ePari(int pN) {\n    int esito = 0;\n    if (pN % 2 == 0) {\n        esito = 1;\n    }\n    return esito;\n}\n\n// nel main\nint cristalli = 7;\nif (ePari(cristalli)) {\n    cout << \"Pari\";\n} else {\n    cout << \"Dispari\";\n}\ncout << \"!\";",
        domanda: "Che cosa stampa il programma?",
        opzioni: ["Pari!", "Dispari", "Dispari!"],
        impronta: 161800598,
        lettera: "C",
        spiegazione: "`ePari(7)` restituisce 0: nella condizione 0 vale falso, quindi si esegue l'`else` e poi si stampa sempre `!`."
    },
    {
        id: "G13",
        emoji: "🚡",
        titolo: "La Funivia",
        luogo: "Funivia",
        scena: "La funivia sale al rifugio: la cabina riceve dal controllore il numero dei passeggeri e ne aggiunge cinque per i bagagli, ma il numero originale resta scritto nel libro del controllore.",
        immagine: "room-13-funivia.jpg",
        descrizioneImmagine: "Funivia con una cabina rossa che sale nella nebbia verso un monte innevato, funi tese, un controllore con un libro e un cartello con il numero dei passeggeri.",
        codice: "void caricaCabina(int pPersone) {\n    pPersone = pPersone + 5;\n    cout << pPersone << \" \";\n}\n\n// nel main\nint persone = 10;\ncaricaCabina(persone);\ncout << persone;",
        domanda: "Che cosa stampa il programma?",
        opzioni: ["15 10", "15 15", "10 15"],
        impronta: 1509113681,
        lettera: "O",
        spiegazione: "Il parametro è una copia: `pPersone` diventa 15 dentro la procedura, ma la variabile `persone` del main non cambia e vale ancora 10."
    },
    {
        id: "G14",
        emoji: "🔥",
        titolo: "Il Rifugio sul Monte",
        luogo: "Rifugio sul monte",
        scena: "Nel rifugio c'è una lampada con lo stesso nome in due posti: una nel locale della procedura e una nella sala comune del programma.",
        immagine: "room-14-rifugio.jpg",
        descrizioneImmagine: "Rifugio di montagna con un caminetto, due lampade a olio su un tavolo, una grande sala comune e una finestra sulla bufera di neve; una luce verde filtra dalla porta.",
        codice: "int luce = 4;\n\nvoid accendi() {\n    int luce = 9;\n    cout << luce << \" \" << ::luce << \" \";\n}\n\n// nel main\naccendi();\nluce = luce + 1;\naccendi();\ncout << luce;",
        domanda: "Che cosa stampa il programma?",
        opzioni: ["9 4 9 4 5", "9 4 9 5 5", "4 4 5 5 5"],
        impronta: 967352699,
        lettera: "N",
        spiegazione: "Dentro `accendi()` `luce` è la variabile locale (9) e `::luce` la globale: vale 4 la prima volta e 5 la seconda, dopo l'incremento fatto nel main, dove `luce` è la globale. Si stampa `9 4 9 5 5`."
    },
    {
        id: "G15",
        emoji: "🔭",
        titolo: "L'Osservatorio",
        luogo: "Osservatorio",
        scena: "All'osservatorio una funzione ne chiama un'altra: per contare le stelle gli astronomi sommano due numeri e poi raddoppiano il risultato.",
        immagine: "room-15-osservatorio.jpg",
        descrizioneImmagine: "Osservatorio in cima a una torre con un grande telescopio di ottone, mappe stellari alle pareti, un astronomo che annota dei numeri e un cielo stellato attraversato da una striscia verde.",
        codice: "int somma(int pA, int pB) {\n    return pA + pB;\n}\n\nint doppio(int pN) {\n    return somma(pN, pN);\n}\n\n// nel main\ncout << doppio(somma(2, 3)) + somma(doppio(1), 1);",
        domanda: "Che cosa stampa il programma?",
        opzioni: ["12", "15", "13"],
        impronta: 2970748784,
        lettera: "R",
        spiegazione: "`somma(2, 3)` vale 5 e `doppio(5)` vale 10. Poi `doppio(1)` vale 2 e `somma(2, 1)` vale 3. In totale 10 + 3 = 13."
    },
    {
        id: "G16",
        emoji: "🧗",
        titolo: "Il Sentiero del Monte",
        luogo: "Sentiero del monte",
        scena: "Sul sentiero un cartello usa funzioni che si appoggiano l'una all'altra: il cubo si calcola appoggiandosi alla funzione del quadrato.",
        immagine: "room-16-sentiero.jpg",
        descrizioneImmagine: "Sentiero ripido su un monte innevato con cartelli di legno e numeri incisi, un viandante con un bastone, rocce e un cielo notturno con una luna pallida.",
        codice: "int quadrato(int pN) {\n    return pN * pN;\n}\n\nint cubo(int pN) {\n    return pN * quadrato(pN);\n}\n\n// nel main\ncout << cubo(3) << \" \" << quadrato(cubo(2));",
        domanda: "Che cosa stampa il programma?",
        opzioni: ["27 64", "27 16", "9 64"],
        impronta: 1089808256,
        lettera: "E",
        spiegazione: "`cubo(3)` vale 3 · quadrato(3) = 27. `cubo(2)` vale 8 e `quadrato(8)` vale 64."
    },
    {
        id: "G17",
        emoji: "🧾",
        titolo: "Il Banco dei Conti",
        luogo: "Banco dei conti",
        scena: "Al banco dei conti un'addetta calcola il totale del carico rubato, ma ha dimenticato l'ultima riga della funzione.",
        immagine: "room-17-conti.jpg",
        descrizioneImmagine: "Banco di legno con libri contabili, un abaco, una pila di pacchi e un'addetta con occhiali che scrive un totale su un foglio, una candela accesa.",
        codice: "int calcolaTotale(int pPrezzo, int pQuantita) {\n    int totale;\n    totale = pPrezzo * pQuantita;\n}\n\n// nel main\nint conto;\nconto = calcolaTotale(3, 4);\ncout << conto;",
        domanda: "Che cosa succede?",
        opzioni: ["Stampa 12, perché `totale` contiene già il risultato", "Manca il `return`: il valore ricevuto da `conto` è imprevedibile", "Stampa 0, perché la funzione non restituisce nulla"],
        impronta: 3107984157,
        lettera: "T",
        spiegazione: "In una funzione `int` serve un `return`: senza, il valore restituito è indefinito e `conto` può contenere un numero qualsiasi (con `-Wall` il compilatore avvisa). `totale` è locale e non basta a restituire il risultato."
    },
    {
        id: "G18",
        emoji: "🎁",
        titolo: "La Grotta dei Pacchi",
        luogo: "Grotta dei pacchi",
        scena: "Nella grotta le guardie contano i pacchi rubati: una funzione deve restituire 1 se i pacchi sono finiti (zero) e 0 altrimenti. Un'apprendista ha scritto una condizione sbagliata.",
        immagine: "room-18-pacchi.jpg",
        descrizioneImmagine: "Grotta scura piena di pacchi regalo accatastati fino al soffitto, stalattiti, una guardia con una lanterna verde e una parete con graffi di conteggio.",
        codice: "int controlla(int pPacchi) {\n    int esito = 0;\n    if (pPacchi = 0) {\n        esito = 1;\n    }\n    return esito;\n}\n\n// nel main\nint p = 7;\ncout << controlla(p) << \" \" << p;",
        domanda: "Che cosa stampa il programma?",
        opzioni: ["1 7", "0 0", "0 7"],
        impronta: 3548985462,
        lettera: "U",
        spiegazione: "`pPacchi = 0` è un'assegnazione, non un confronto: il parametro diventa 0 e la condizione, che vale 0, è falsa. La funzione restituisce 0. La variabile `p` del main non cambia, perché il parametro è una copia: resta 7."
    },
    {
        id: "G19",
        emoji: "🔑",
        titolo: "Il Corridoio di Cristallo",
        luogo: "Corridoio di cristallo",
        scena: "Nel corridoio due serrature usano due funzioni diverse sullo stesso contatore del ciclo: una calcola il quadrato, l'altra il doppio.",
        immagine: "room-19-corridoio.jpg",
        descrizioneImmagine: "Lungo corridoio di cristallo verde con due porte a serratura, riflessi sulle pareti, una chiave dorata sospesa a mezz'aria e un pavimento a scacchi.",
        codice: "int quadrato(int pN) {\n    return pN * pN;\n}\n\nint doppio(int pN) {\n    return pN * 2;\n}\n\n// nel main\nint i;\nint somma = 0;\nfor (i = 1; i <= 3; i++) {\n    somma = somma + quadrato(i) - doppio(i);\n}\ncout << somma;",
        domanda: "Che cosa stampa il programma?",
        opzioni: ["2", "14", "-12"],
        impronta: 220177570,
        lettera: "R",
        spiegazione: "Per i = 1, 2, 3 si aggiunge quadrato(i) − doppio(i): 1 − 2 = −1, 4 − 4 = 0, 9 − 6 = 3. La somma è 2."
    },
    {
        id: "G20",
        emoji: "🌟",
        titolo: "La Caverna del Guastafeste",
        luogo: "Caverna del Guastafeste",
        scena: "Eccoti davanti al Guastafeste Verde: per farti restituire il Natale devi leggere l'ultima funzione, dove si incontrano variabile globale, variabile locale e parametro.",
        immagine: "room-20-caverna.jpg",
        descrizioneImmagine: "Grande caverna con una creatura pelosa verde muschio, con cappello a cilindro sgualcito e sciarpa grigia, seduta su un trono di pacchi, davanti a un albero di Natale spento e a una luce che sta per riaccendersi.",
        codice: "int tesoro = 3;\n\nint restituisci(int pRegali) {\n    int tesoro = pRegali * 2;\n    pRegali = pRegali + 1;\n    return tesoro + ::tesoro;\n}\n\n// nel main\nint regali = 4;\nint risultato;\nrisultato = restituisci(regali);\ntesoro = risultato;\ncout << risultato << \" \" << regali << \" \" << tesoro;",
        domanda: "Che cosa stampa il programma?",
        opzioni: ["11 5 11", "11 4 11", "8 4 3"],
        impronta: 1090673344,
        lettera: "N",
        spiegazione: "In `restituisci` la `tesoro` locale vale 8 e `::tesoro` (la globale) vale 3: la funzione restituisce 11. Il parametro è una copia, quindi `regali` resta 4. Nel main `tesoro` è la globale e prende il valore 11."
    }
];

const cTotaleEnigmi = cEnigmi.length;
const cNumeroOpzioni = 3;
const cEtichetteOpzioni = ["A", "B", "C"];

// Cartella che contiene le illustrazioni degli enigmi (un'immagine per ogni tappa del percorso dal borgo alla grotta)
const cCartellaImmagini = "immagini/";

// Le lettere raccolte compongono la frase "NATALE TORNA CON RETURN": la somma deve essere uguale a cTotaleEnigmi
const cLunghezzeParole = [6, 5, 3, 6];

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
const cNumeroRegali = 7;
const cNumeroFiocchi = 16;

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
let partitaIniziata = false;     // true dopo aver premuto "Entra nel borgo"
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
            etichettaBonus.textContent = "🎁 Bonus ottenuto!";
        } else {
            etichettaBonus.textContent = "🎁 Bonus non ottenuto";
        }
    } else if (bonusRispettato) {
        etichettaBonus.textContent = "🎁 Bonus ancora possibile";
    } else {
        etichettaBonus.textContent = "🎁 Bonus non più possibile";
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

// Crea i regali rubati che attraversano lo schermo, con altezza, velocità e dimensione casuali
function creaRegali() {
    const contenitore = document.getElementById("particles");

    for (let i = 0; i < cNumeroRegali; i++) {
        const regalo = document.createElement("div");

        regalo.className = "regalo";
        regalo.textContent = "🎁";
        regalo.style.top = (5 + Math.random() * 60) + "%";
        regalo.style.animationDuration = (16 + Math.random() * 18) + "s";
        regalo.style.animationDelay = (Math.random() * 20) + "s";
        regalo.style.fontSize = (1 + Math.random() * 1.4) + "rem";
        contenitore.appendChild(regalo);
    }
}

// Crea i fiocchi di neve che cadono dall'alto: sono disegnati con il CSS, non con un emoji
function creaFiocchi() {
    const contenitore = document.getElementById("particles");

    for (let i = 0; i < cNumeroFiocchi; i++) {
        const fiocco = document.createElement("div");
        const dimensione = 6 + Math.random() * 8;

        fiocco.className = "fiocco";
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
        areaEnigma.innerHTML = '<div class="waiting-screen">🌟 Tutti gli enigmi risolti! 🌟</div>';
        return;
    }

    const enigma = cEnigmi[indiceCorrente];
    const card = document.createElement("div");
    let etichettaAvanti = "➡️ Prossimo enigma";
    let bloccoCodice = "";

    // All'ultimo enigma non esiste un "prossimo": il pulsante riporta il Natale
    if (indiceCorrente === cTotaleEnigmi - 1) {
        etichettaAvanti = "🎁 Riporta il Natale";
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
        feedback.innerHTML = "🎅 <strong>Sbagliato!</strong> -" + cPenalitaErrore + " punto. Riprova... il Guastafeste Verde se la ride.";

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
            '<div class="waiting-screen">🌟 Tutti gli enigmi risolti! 🌟</div>';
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

// Unisce le lettere raccolte in parole separate da uno spazio (NATALE TORNA CON RETURN)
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

// Riporta il gioco alla situazione iniziale: si torna alla schermata con il pulsante "Entra nel borgo"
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
creaRegali();
creaFiocchi();
mostraLettere();
aggiornaProgresso();
aggiornaStatistiche();
