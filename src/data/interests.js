import { Controller, Compass, Bicycle, People } from 'react-bootstrap-icons';

const interests = {
    it: [
        {
            icon: Controller,
            title: 'Anime e videogiochi',
            img: 'anime.webp',
            description:
                'Appassionato di storie, mondi e personaggi che sanno lasciarmi qualcosa. Che sia un anime, un videogioco o una bella narrazione, adoro immergermi in universi diversi dal mio.',
        },
        {
            icon: Compass,
            title: 'Avventura e natura',
            img: 'nature.webp',
            description:
                'Non mi piace passare tutto il tempo chiuso in casa. Mi piace esplorare nuovi posti, stare immerso nella natura e mettermi alla prova con attività all’aperto.',
        },
        {
            icon: Bicycle,
            title: 'Sport e movimento',
            img: 'parkour.webp',
            description:
                'Mi piace sperimentare attività diverse, imparare nuove abilità e trovare modi sempre nuovi per mettermi in movimento. La curiosità non si ferma alla scrivania.',
        },
        {
            icon: People,
            title: 'Persone e nuove esperienze',
            img: 'panche.webp',
            description:
                'Sono una persona curiosa anche quando si tratta di conoscere gli altri. Mi piace socializzare, incontrare persone nuove e condividere esperienze, idee e momenti spontanei.',
        },
    ],
    en: [
        {
            icon: Controller,
            title: 'Anime & gaming',
            img: 'anime.webp',
            description:
                'Drawn to stories, worlds, and characters that leave a mark. Whether it’s an anime, a video game, or a great narrative, I love diving into universes beyond my own.',
        },
        {
            icon: Compass,
            title: 'Adventure & nature',
            img: 'nature.webp',
            description:
                'I don’t like staying indoors all day. I enjoy exploring new places, spending time in nature, and challenging myself with outdoor activities.',
        },
        {
            icon: Bicycle,
            title: 'Sports & movement',
            img: 'parkour.webp',
            description:
                'I like trying different disciplines, picking up new skills, and finding fresh ways to stay active. Curiosity doesn’t stop at the desk.',
        },
        {
            icon: People,
            title: 'People & new experiences',
            img: 'panche.webp',
            description:
                'I’m curious about people too. I enjoy socializing, meeting new folks, and sharing experiences, ideas, and spontaneous moments.',
        },
    ],
};

export default interests;