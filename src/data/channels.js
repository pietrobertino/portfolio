import { Whatsapp, EnvelopeAtFill, TelephoneOutbound } from 'react-bootstrap-icons';

const message = encodeURIComponent('Ciao, avrei bisogno di un sito web! ');
const EMAIL = 'bertinopietro20@gmail.com';


const channels = {
    it:
        [
            {
                key: 'whatsapp',
                icon: Whatsapp,
                label: 'WhatsApp',
                title: 'Scrivimi su WhatsApp',
                href: `https://wa.me/393703147020?text=${message}`,
                external: true,
                from: 'left',
            },
            {
                key: 'mail',
                icon: EnvelopeAtFill,
                label: 'Email',
                title: 'Sentiamoci via mail',
                href: `mailto:${EMAIL}`,
                external: false,
                from: 'right',
            },
            {
                key: 'phone',
                icon: TelephoneOutbound,
                label: 'Cellulare',
                title: 'Chiamami',
                href: `tel:+393703147020`,
                external: true,
                from: 'down',
            }
        ],
    en:
        [
            {
                key: 'whatsapp',
                icon: Whatsapp,
                label: 'WhatsApp',
                title: 'Text me on WhatsApp',
                href: `https://wa.me/393703147020?text=${message}`,
                external: true,
                from: 'left',
            },
            {
                key: 'mail',
                icon: EnvelopeAtFill,
                label: 'Email',
                title: 'Let\'s get in touch by mail',
                href: `mailto:${EMAIL}`,
                external: false,
                from: 'right',
            },
            {
                key: 'phone',
                icon: TelephoneOutbound,
                label: 'Phone',
                title: 'Call me',
                href: `tel:+393703147020`,
                external: true,
                from: 'down',
            }
        ]
};

export default channels;