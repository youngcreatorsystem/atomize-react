/* global window */
/* Problemi trovati e piano. Fonti: codice di packages/ui, A Great Spooner (sito), Pulse. */
window.PROBLEMI = [
  {
    p: 'P0',
    t: 'Un brand nuovo non si può aggiungere',
    e: 'Brand, accento e font sono tipi chiusi generati dal file Figma di Atomize (<code>axes.ts</code>). Per avere Piccoli Mondi bisogna modificare quel file e rigenerare tutto.',
    f: 'Un file per brand nel codice (palette, font, pesi, raggi). Il primo è Piccoli Mondi.',
  },
  {
    p: 'P0',
    t: 'Il viola è il default',
    e: '<code>:root</code> e il tema di partenza puntano al brand atomize, accento #6F61FF. Chi non configura niente vede viola.',
    f: 'Il default diventa neutro Piccoli Mondi: bianco, carta, nero pennarello. Il viola esce dal kit.',
  },
  {
    p: 'P0',
    t: 'Personalizzare vuol dire forzare',
    e: 'Una variabile ridefinita nel progetto si perde dentro il ThemeProvider. A Great Spooner entra nei componenti in circa 15 punti con nomi di classe interni e variabili private: si rompono al primo aggiornamento.',
    f: 'Token in un <code>@layer</code> che il progetto vince sempre, e variabili pubbliche documentate per ogni componente.',
  },
  {
    p: 'P0',
    t: 'I pesi chiesti non esistono nel font',
    e: 'Il testo usa 500, 600, 700 e 800. Suisse c’è in 350, 400 e 500: il 600 e il 700 il browser li ingrossa da solo. È il «a volte più bold».',
    f: 'Pesi decisi dal brand (scelta «Quanti pesi?») e grassetto finto spento.',
  },
  {
    p: 'P0',
    t: 'Mancano dei colori di significato',
    e: 'Non ci sono token per il testo su rosso o giallo, il testo disabilitato, il placeholder, il bordo del campo, l’anello di focus. I componenti ripiegano su valori fissi.',
    f: 'Set completo: testo su ogni colore, bordo campo, focus, disabilitato, placeholder.',
  },
  {
    p: 'P1',
    t: 'Lo stesso nome, pesi diversi',
    e: '«medium» vale 500 nei titoli grandi e 600 nel testo. H1 e H2 usano il font del testo, da H3 in su il font display: H2 sembra più pesante di H3.',
    f: 'Una scala sola: ogni nome ha un peso e una famiglia.',
  },
  {
    p: 'P1',
    t: 'La scala tipografica è troppo piccola e piatta',
    e: 'Testo base a 13px, didascalie a 10px. Sul telefono tre display diventano 44px e tre misure diventano 17px. La spaziatura delle lettere è in px fissi.',
    f: 'Scala in rem, niente sotto 12px, spaziatura in em, più i token per il testo lungo.',
  },
  {
    p: 'P1',
    t: 'Ogni campo fa a modo suo',
    e: 'Input e FloatingInput hanno focus, errore e disabilitato diversi. Readonly non ha stile. Il valore è grigio a riposo e si scurisce al focus. L’autofill colora l’interno del campo (gestito solo nel FloatingInput).',
    f: 'Un foglio di stati unico per tutti i campi: riposo, hover, focus, compilato, autofill, errore, errore+focus, disabilitato, readonly.',
  },
  {
    p: 'P1',
    t: 'Il focus quasi non si vede',
    e: 'L’anello è nero al 9% o il colore del brand al 20%. Il FloatingInput non ha anello. Con l’accento neutro di A Great Spooner l’anello diventa grigio chiaro.',
    f: 'Focus solido, dalla scelta «Come si vede il focus?».',
  },
  {
    p: 'P1',
    t: 'Contrasti sotto soglia',
    e: 'Testo secondario 3,1:1, placeholder 2,8:1, avviso 2,3:1, testo d’errore 3,9:1, bordo del campo 1,1:1. Testo dei bottoni primari 4,35:1.',
    f: 'Tema Piccoli Mondi calcolato per passare AA; un test che misura ogni coppia.',
  },
  {
    p: 'P1',
    t: 'Gli errori non hanno una regola',
    e: 'Checkbox, Radio e Toggle non hanno stato d’errore. In A Great Spooner il passo 2 usa il kit, il passo 3 i fumetti del browser.',
    f: 'Stato d’errore su ogni controllo e una regola su quando mostrarlo.',
  },
  {
    p: 'P1',
    t: 'Il kit non si muove',
    e: 'Zero token di movimento, zero animazioni. Menu, Select, Tooltip, Modal e Toast compaiono di scatto; il Toggle anima un margine. A Great Spooner ha inventato sei curve, Pulse altre tre.',
    f: 'Tre durate, due curve, entrata e uscita per ogni overlay, pressione sui controlli.',
  },
  {
    p: 'P1',
    t: 'Chip e Tag non bastano per scegliere',
    e: 'La chip scelta è una tinta al 20%, la taglia piccola ha testo a 10px, non c’è un gruppo a scelta singola. Il Tag non è cliccabile ma ha l’hover. A Great Spooner ha rifatto la chip da fuori.',
    f: 'Pills con gruppo singolo o multiplo, dalle scelte «Pills».',
  },
  {
    p: 'P1',
    t: '«Arrotondato» rende tutto uno stadio',
    e: 'Con il raggio round anche Textarea, InfoNote e DatePicker diventano pillole da 1000px.',
    f: 'Due raggi distinti: controlli (bottoni, pills) e contenitori (campi, card).',
  },
  {
    p: 'P1',
    t: 'Il testo sull’accento non sempre si legge',
    e: 'Figma dice testo nero sugli accenti: con blu royal fa 3,5:1, con viola ametista 4,1:1 (e il bianco 4,0:1).',
    f: 'Testo su accento calcolato colore per colore.',
  },
  {
    p: 'P1',
    t: 'Componenti che mancano',
    e: 'Costruiti a mano nei progetti: tendina con ricerca, spiegazione al tocco, avanzamento a passi, barre orizzontali, campioni di colore, indice a barre, Drawer, CountUp. Mancano anche Card, Text, Spinner, Popover.',
    f: 'Entrano nel kit in ordine di uso (prima tendina, popover, avanzamento).',
  },
  {
    p: 'P2',
    t: 'Le prop non si chiamano allo stesso modo',
    e: '<code>surface</code> nell’Input e <code>variant</code> nella Select per la stessa cosa; colore con <code>tone</code> in alcuni componenti e <code>variant</code> in altri; stati di Figma diventati prop (Select <code>variant="focus"</code>).',
    f: 'Un dizionario di prop unico, con un controllo automatico.',
  },
  {
    p: 'P2',
    t: 'Nel kit c’è roba che non serve a tutti',
    e: 'Web3, Pepemoji, tastiera, mockup di dispositivi e il logo Atomize escono dall’entry principale. Il CSS è un file unico da 311KB, di cui 117KB di token di tre brand.',
    f: 'Entry separate per i moduli di nicchia e CSS diviso.',
  },
  {
    p: 'P2',
    t: 'L’aggiornamento automatico va in produzione',
    e: 'Il workflow consigliato aggiorna il kit ogni mattina e fa commit su main: per A Great Spooner, che ha traffico vero, va contro la regola «niente produzione senza ok».',
    f: 'Il workflow apre una PR con l’anteprima, non fa commit.',
  },
  {
    p: 'P2',
    t: 'Documentazione sbagliata',
    e: 'La guida dei token cita token che non esistono; il setup carica Open Sauce fino a 700 ma il bold è 800: i progetti non vedono quello che si vede nell’explorer.',
    f: 'Documenti generati dal codice e controllati a ogni rilascio.',
  },
  {
    p: 'P2',
    t: 'Nessuna prova visiva',
    e: '81 file di test, ma il controllo del contrasto è spento e nessuno guarda temi e stati.',
    f: 'Screenshot automatici per ogni brand e tema, e misura del contrasto.',
  },
];

window.FASI = [
  {
    t: 'Fondamenta',
    q: 'Parte subito, non dipende dalle scelte.',
    l: [
      'Token a strati: primitivi, significati, componenti; tutto dentro un <code>@layer</code>',
      'Contratto di brand in codice; tema Piccoli Mondi dai colori di «Piccoli Mondi Foundations»',
      'Default neutro, il viola esce',
      'Pesi e famiglie per brand, grassetto finto spento',
      'Colori di significato completi e contrasti AA misurati',
      'Variabili pubbliche per componente, al posto delle classi interne',
    ],
    o: 'Rilascio con il brand Piccoli Mondi. A Great Spooner e Pulse tolgono gli agganci fragili.',
  },
  {
    t: 'Le scelte di questa pagina',
    q: 'Parte quando le hai segnate (anche solo le consigliate).',
    l: [
      'Tipografia: scala unica in rem, pesi, titoli, testo lungo',
      'Campi: un foglio di stati per tutti, focus, autofill, errore e quando mostrarlo',
      'Pills e gruppo a scelta singola o multipla',
      'Raggi controlli e contenitori, bottone principale',
    ],
    o: 'Explorer aggiornato con tutti gli stati da guardare.',
  },
  {
    t: 'Movimento',
    q: 'Parte con le scelte «Movimento».',
    l: [
      'Token: tre durate, due curve, riduzione del movimento',
      'Pressione su bottoni, pills, controlli',
      'Entrata e uscita di Menu, Select, Tooltip, Popover, Modal, Toast',
      'Errori, cambio di passo, etichette dei campi',
      'Una pagina Movimento nell’explorer',
    ],
    o: 'Brand system delle animazioni, documentato e uguale ovunque.',
  },
  {
    t: 'Pulizia e scala',
    q: 'In parallelo alle fasi 2 e 3.',
    l: [
      'Nomi delle prop allineati',
      'Moduli di nicchia in entry separate, CSS diviso',
      'Componenti nuovi: tendina con ricerca, popover, avanzamento a passi, barre, campioni',
      'Documenti generati dal codice, test visivi per brand e tema',
      'Aggiornamento automatico con PR al posto del commit',
      'Migrazione di A Great Spooner (anteprima debug + QR, niente produzione senza il tuo ok) e di Pulse',
    ],
    o: 'Kit pronto per il prossimo progetto senza ritocchi locali.',
  },
];
