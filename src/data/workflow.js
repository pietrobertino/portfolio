const workflow = {
    it: [
        {
            number: '01',
            title: 'Analisi degli obiettivi e dei requisiti',
            description: 'Ogni progetto parte dall’ascolto. Analizzo la tua attività, i flussi di lavoro e gli obiettivi per capire cosa serve davvero realizzare.',
            tasks: [
                'Analisi dell’attività, del pubblico e dei processi aziendali',
                'Definizione delle funzionalità, dei contenuti e delle priorità',
                'Proposta tecnica con tempi e costi chiari fin da subito'
            ]
        },
        {
            number: '02',
            title: 'Struttura, design e prototipo',
            description: 'Trasformo le idee in una struttura concreta: definisco l’esperienza utente, l’interfaccia e le logiche di funzionamento prima di sviluppare.',
            tasks: [
                'Progettazione dell’architettura, delle pagine e dei flussi utente',
                'Realizzazione del design o di un prototipo navigabile',
                'Confronto e revisione insieme prima di avviare lo sviluppo'
            ]
        },
        {
            number: '03',
            title: 'Sviluppo e avanzamento per fasi',
            description: 'Costruisco il progetto con codice pulito e aggiornamenti costanti, così puoi vedere i progressi reali passo dopo passo.',
            tasks: [
                'Sviluppo delle interfacce, delle funzionalità e delle eventuali integrazioni',
                'Anteprime periodiche su ambiente di test per raccogliere feedback',
                'Ottimizzazione di prestazioni, velocità e responsività'
            ]
        },
        {
            number: '04',
            title: 'Test, pubblicazione e autonomia',
            description: 'Verifico ogni dettaglio su tutti i dispositivi, metto online il progetto e ti consegno tutto il necessario per gestirlo in autonomia.',
            tasks: [
                'Test completi delle funzionalità, dei moduli e della sicurezza',
                'Messa online, configurazione del dominio e degli strumenti base',
                'Consegna degli accessi e guida pratica all’utilizzo'
            ]
        },
        {
            number: '05',
            title: 'Supporto e crescita nel tempo',
            description: 'Il lavoro non finisce con la messa online. Resto disponibile per mantenere il progetto aggiornato e farlo evolvere insieme alla tua attività.',
            tasks: [
                'Manutenzione tecnica, backup e aggiornamenti',
                'Monitoraggio e supporto rapido in caso di necessità',
                'Sviluppo di nuove pagine, funzioni o integrazioni future'
            ],
            optional: true
        }
    ],
    en: [
        {
            number: '01',
            title: 'Goals & requirements analysis',
            description: 'Every project starts by listening. I review your business, workflows, and goals to define what truly needs to be built.',
            tasks: [
                'Review of your business, audience, and internal workflows',
                'Definition of features, content, and priorities',
                'Clear technical proposal with transparent timelines and pricing'
            ]
        },
        {
            number: '02',
            title: 'Structure, design & prototype',
            description: 'I turn ideas into a concrete plan—mapping out user flows, interface layout, and core logic before writing production code.',
            tasks: [
                'Architecture, page structure, and user flow planning',
                'UI design or interactive prototype',
                'Review and alignment together before development starts'
            ]
        },
        {
            number: '03',
            title: 'Phased development & progress',
            description: 'I build with clean code and steady updates so you can see real progress step by step.',
            tasks: [
                'Development of interfaces, features, and integrations',
                'Regular previews on a staging environment to gather feedback',
                'Optimization for performance, speed, and responsiveness'
            ]
        },
        {
            number: '04',
            title: 'Testing, launch & handover',
            description: 'I verify everything across devices, launch the project, and hand over what you need to manage it smoothly.',
            tasks: [
                'End-to-end testing of features, forms, and security',
                'Deployment, domain setup, and essential configuration',
                'Delivery of credentials and practical usage notes'
            ]
        },
        {
            number: '05',
            title: 'Ongoing support & growth',
            description: 'Work does not have to stop at launch. I stay available to keep things running smoothly and evolve the product as your business grows.',
            tasks: [
                'Technical maintenance, backups, and updates',
                'Monitoring and timely support when issues come up',
                'New pages, features, or integrations down the road'
            ],
            optional: true
        }
    ]
};

export default workflow;

