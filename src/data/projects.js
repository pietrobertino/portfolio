const projects = [
    {
        id: 1,
        slug: 'booldog',
        device: 'browser',
        // metti il percorso in src, es. '/projects/booldog/1.webp'
        screenshots: [
            { src: '', caption: { it: 'Home', en: 'Home' } },
            { src: '', caption: { it: 'Catalogo', en: 'Catalog' } },
            { src: '', caption: { it: 'Dettaglio prodotto', en: 'Product page' } },
        ],
        img: '/projects/booldog-screenshot.png',
        title: 'Booldog E-Commerce',
        description: {
            it: 'E-commerce di prodotti per animali domestici, con un catalogo in cui i clienti trovano subito quello che cercano: barra di ricerca, filtri e ordinamento dei risultati. Ho curato l\'intera funzione di ricerca, dall\'interfaccia al server che elabora i risultati.',
            en: 'Online store for pet products, with a catalog where customers find what they\'re looking for right away: search bar, filters and result sorting. I built the whole search feature, from the interface to the server that processes the results.'
        },
        link_github: 'https://github.com/pietrobertino/booldog',
        link_demo: 'https://booldog.vercel.app/',
        texts: {
            it: {
                overview: 'Booldog è un negozio online dedicato a chi vive con un animale: cibo, accessori e tutto ciò che serve nella vita di ogni giorno, raccolti in un unico catalogo.\n\nL\'obiettivo era rendere la scelta semplice. Chi arriva sa spesso cosa cerca, ma non come si chiama esattamente: per questo ricerca, filtri e ordinamento lavorano insieme e portano al prodotto giusto in pochi passaggi, anche da telefono.',
                contribution: 'Booldog è un progetto di team, in cui mi sono occupato della ricerca dei prodotti dall\'inizio alla fine.\n\nHo costruito l\'interfaccia in React, le rotte in Express che ricevono le richieste e le query MySQL che restituiscono i risultati filtrati e ordinati.',
                stack: ['React', 'Express', 'MySQL', 'Axios', 'Vercel'],
                features: [
                    { title: 'Ricerca per nome', text: 'Basta digitare il nome, o una sua parte, per restringere il catalogo ai soli prodotti corrispondenti, senza scorrere pagine intere.' },
                    { title: 'Ordinamento', text: 'I risultati si possono ordinare in ordine alfabetico, per data di arrivo nel negozio o per prezzo, crescente e decrescente.' },
                    { title: 'Filtri lato server', text: 'La selezione avviene sul database: al browser arrivano solo i dati utili e la pagina resta leggera anche se il catalogo cresce.' },
                ],
                challenges: 'La difficoltà principale è stata far convivere ricerca, filtri e ordinamento: ogni scelta doveva sommarsi alle precedenti senza annullarle, e restare al suo posto dopo un ricaricamento.\n\nHo risolto salvando le scelte nell\'URL. La pagina le legge da lì, così il tasto indietro funziona come ci si aspetta e una ricerca si può condividere con un semplice link.'
            },
            en: {
                overview: 'Booldog is an online store for people who live with a pet: food, accessories and everyday essentials, gathered in a single catalog.\n\nThe goal was to make choosing easy. Visitors often know what they want but not its exact name, so search, filters and sorting work together to reach the right product in a few steps, on phones too.',
                contribution: 'Booldog was a team project, in which I handled product search from start to finish.\n\nI built the React interface, the Express routes that receive the requests and the MySQL queries that return filtered, sorted results.',
                stack: ['React', 'Express', 'MySQL', 'Axios', 'Vercel'],
                features: [
                    { title: 'Search by name', text: 'Type a name, or part of it, to narrow the catalog to matching products only, with no endless scrolling.' },
                    { title: 'Sorting', text: 'Results can be sorted alphabetically, by the date they joined the store or by price, ascending or descending.' },
                    { title: 'Server-side filters', text: 'Selection happens in the database: the browser receives only useful data and the page stays light as the catalog grows.' },
                ],
                challenges: 'The main challenge was making search, filters and sorting coexist: each choice had to add to the previous ones without cancelling them, and survive a reload.\n\nI solved it by storing the choices in the URL. The page reads them from there, so the back button behaves as expected and a search can be shared with a simple link.'
            }
        }
    },
    {
        id: 2,
        slug: 'game-night',
        device: 'phone',
        // metti il percorso in src, es. '/projects/game-night/1.webp'
        screenshots: [
            { src: '', caption: { it: 'Lobby', en: 'Lobby' } },
            { src: '', caption: { it: 'Scelta del gioco', en: 'Game selection' } },
            { src: '', caption: { it: 'Il tuo ruolo', en: 'Your role' } },
        ],
        img: '/projects/game-night.png',
        title: 'Game Night',
        description: {
            it: 'Web app pensata per smartphone tramite la quale giocare in gruppo a giochi di ruolo. Ogni partecipante si connette tramite il proprio telefono (anche senza registrazione, basta un nickname) alla stessa lobby, ed avviato un gioco, ognuno avrà la propria schermata specifica, dipendente dal gioco selezionato.',
            en: 'Mobile web app designed for group role-playing games. Participants connect to a shared lobby via their phones—with optional guest entry using only a nickname—and receive a tailored interface depending on the active game.'
        },
        link_github: 'https://github.com/pietrobertino/game_night',
        link_demo: 'https://app.game-night.eu',
        texts: {
            it: {
                overview: 'Game Night nasce per le serate tra amici: un gruppo nella stessa stanza, un telefono a testa e un gioco di ruolo da condividere, senza carte né fogli da distribuire.\n\nNon c\'è nulla da installare. Si apre il sito, si sceglie un nickname, si entra nella lobby e, quando la partita comincia, ogni schermo mostra solo ciò che quel giocatore deve sapere.',
                contribution: 'Ho progettato e sviluppato l\'applicazione in tutte le sue parti.\n\nDalle schermate pensate per l\'uso con una mano al server che gestisce le lobby, assegna i ruoli e tiene allineati i telefoni in tempo reale.',
                stack: ['React', 'Express', 'Socket.io', 'MySQL', 'Axios'],
                features: [
                    { title: 'Lobby condivise', text: 'Si entra tutti nella stessa stanza, con un account oppure solo con un nickname, e si vede subito chi è presente.' },
                    { title: 'Schermate per ruolo', text: 'Il server decide cosa riceve ciascun giocatore: le informazioni segrete non arrivano mai sui telefoni degli altri.' },
                    { title: 'Tempo reale', text: 'Ingressi, uscite e cambi di fase compaiono su tutti gli schermi nello stesso momento, senza ricaricare la pagina.' },
                ],
                challenges: 'Su smartphone la connessione si interrompe spesso: basta bloccare lo schermo o rispondere a un messaggio. In un gioco di gruppo, un giocatore perso significa partita rovinata.\n\nPer questo lo stato della partita vive sul server. Quando il telefono si ricollega, il giocatore viene riconosciuto e ritrova il suo posto, il suo ruolo e la fase in corso.'
            },
            en: {
                overview: 'Game Night was made for evenings with friends: a group in the same room, one phone each and a role-playing game to share, with no cards or sheets to hand out.\n\nThere is nothing to install. Open the site, pick a nickname, join the lobby and, once the match starts, each screen shows only what that player needs to know.',
                contribution: 'I designed and built every part of the application.\n\nFrom screens made for one-handed use to the server that manages lobbies, assigns roles and keeps phones in sync in real time.',
                stack: ['React', 'Express', 'Socket.io', 'MySQL', 'Axios'],
                features: [
                    { title: 'Shared lobbies', text: 'Everyone joins the same room, with an account or just a nickname, and sees right away who is there.' },
                    { title: 'Role-based screens', text: 'The server decides what each player receives: secret information never reaches anyone else\'s phone.' },
                    { title: 'Real time', text: 'Joins, exits and phase changes appear on every screen at once, without reloading the page.' },
                ],
                challenges: 'On smartphones connections drop often: locking the screen or replying to a message is enough. In a group game, losing a player means ruining the match.\n\nThat is why the match state lives on the server. When the phone reconnects, the player is recognised and gets back their seat, role and current phase.'
            }
        }
    }

];

export default projects;