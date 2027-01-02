import { Whatsapp, EnvelopeAtFill, TelephoneOutbound } from 'react-bootstrap-icons';

export default function getChannels(lang, withWhats) {

    const channels =
        [
            {
                key: 'phone',
                icon: TelephoneOutbound,
                label: lang === 'it' ? 'Telefono' : 'Phone',
                title: lang === 'it' ? 'Chiamami' : 'Call me',
                href: `tel:+393703147020`,
                external: true,
                from: 'left',
            },
            {
                key: 'mail',
                icon: EnvelopeAtFill,
                label: 'Email',
                title: lang === 'it' ? 'Sentiamoci via mail' : 'Let\'s get in touch by mail',
                href: `mailto:bertinopietro20@gmail.com`,
                external: false,
                from: 'right',
            }
        ]

    if (withWhats) {
        channels.push(
            {
                key: 'whatsapp',
                icon: Whatsapp,
                label: 'WhatsApp',
                title: lang === 'it' ? 'Scrivimi su Whatsapp' : 'Text me on WhatsApp',
                href: `https://wa.me/393703147020`,
                external: true,
                from: 'left',
            }
        )
    }

    return channels;
}








