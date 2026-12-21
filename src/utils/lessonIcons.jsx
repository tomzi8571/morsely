// White symbols that can replace the letter on a lesson icon (set "icon" on a lesson in Examples.jsx).
// Drawn in the 72x72 icon viewBox, centred on the icon face (36, 32).
const stroke = {fill: 'none', stroke: '#fff', strokeWidth: 3.5, strokeLinecap: 'round', strokeLinejoin: 'round'};

export const LESSON_ICONS = {
    repeat: (
        <g {...stroke}>
            <path d="M24 36a12 12 0 0 1 20-9M48 28a12 12 0 0 1-20 9"/>
            <path d="M45 20v8h-8M27 44v-8h8"/>
        </g>
    ),
    target: (
        <g>
            <circle cx="36" cy="32" r="12" fill="none" stroke="#fff" strokeWidth="3"/>
            <circle cx="36" cy="32" r="6" fill="none" stroke="#fff" strokeWidth="3"/>
            <circle cx="36" cy="32" r="1.8" fill="#fff"/>
        </g>
    ),
    bolt: <path d="M38 18L26 35h9l-3 12 13-18h-9z" fill="#fff"/>,
    dumbbell: (
        <g fill="#fff">
            <rect x="19" y="26" width="5" height="12" rx="1.5"/>
            <rect x="25" y="23" width="5" height="18" rx="1.5"/>
            <rect x="30" y="30" width="12" height="4"/>
            <rect x="42" y="23" width="5" height="18" rx="1.5"/>
            <rect x="48" y="26" width="5" height="12" rx="1.5"/>
        </g>
    ),
    morse: (
        <g fill="#fff">
            <circle cx="23" cy="34" r="4"/>
            <rect x="31" y="30" width="18" height="8" rx="4"/>
            <circle cx="55" cy="34" r="4"/>
        </g>
    ),
    flame: <path d="M36 16c2 8 10 10 10 20a10 10 0 0 1-20 0c0-5 3-7 5-10 1 3 2 4 3 4 1-5 0-9 2-14z" fill="#fff"/>,
    star: <path d="M36 18l4.5 9.5 10.5 1.4-7.7 7.2 2 10.4L36 41.3 26.7 46.5l2-10.4L21 28.9l10.5-1.4z" fill="#fff"/>,
    play: <path d="M30 20v24l20-12z" fill="#fff"/>,
    // Street drill: a jackhammer with its handle on top and the chisel hitting the ground
    jackhammer: (
        <g fill="#fff">
            <rect x="25" y="15" width="22" height="5" rx="2.5"/>
            <rect x="32" y="20" width="8" height="14" rx="1.5"/>
            <rect x="29" y="34" width="14" height="3" rx="1"/>
            <path d="M34 37h4l-2 10z"/>
            <path d="M25 46l4-2M47 46l-4-2M23 41l4-1M49 41l-4-1" {...stroke} strokeWidth="2.2"/>
        </g>
    ),
    // Biceps: a flexed arm
    biceps: (
        <g fill="#fff" transform="translate(36 32) scale(0.85) translate(-20 -20)">
            <rect x="3" y="27" width="30" height="10" rx="5"/>
            <rect x="24" y="4" width="10" height="30" rx="5"/>
            <rect x="22" y="1" width="14" height="12" rx="5"/>
            <ellipse cx="14" cy="24" rx="11" ry="9"/>
        </g>
    ),
};
