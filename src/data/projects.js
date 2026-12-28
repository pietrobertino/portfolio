const projects = [
    {
        id: 1,
        slug: 'booldog',
        img: '/projects/booldog-screenshot.png',
        title: 'Booldog E-Commerce',
        description: {
            it: 'E-commerce di prodotti per animali domestici, con un catalogo in cui i clienti trovano subito quello che cercano: barra di ricerca, filtri e ordinamento dei risultati. Ho curato l\'intera funzione di ricerca, dall\'interfaccia al server che elabora i risultati.',
            en: 'Online store for pet products, with a catalog where customers find what they\'re looking for right away: search bar, filters and result sorting. I built the whole search feature, from the interface to the server that processes the results.'
        },
        link_github: 'https://github.com/pietrobertino/booldog',
        link_demo: 'https://booldog.vercel.app/'
    },
    {
        id: 2,
        slug: 'game-night',
        img: '/projects/game-night.png',
        title: 'Game Night',
        description: {
            it: 'Web app pensata per smartphone tramite la quale giocare in gruppo a giochi di ruolo. Ogni partecipante si connette tramite il proprio telefono (anche senza registrazione, basta un nickname) alla stessa lobby, ed avviato un gioco, ognuno avrà la propria schermata specifica, dipendente dal gioco selezionato.',
            en: 'Mobile web app designed for group role-playing games. Participants connect to a shared lobby via their phones—with optional guest entry using only a nickname—and receive a tailored interface depending on the active game.'
        },
        link_github: 'https://github.com/pietrobertino/game_night',
        link_demo: 'https://app.game-night.eu'
    }

];

export default projects;