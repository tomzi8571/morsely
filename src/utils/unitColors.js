// Rainbow sequence for the units on the home screen; repeats after the last colour.
// `outline` gives light colours a faint edge so the white letters stay readable.
const UNIT_COLORS = [
    {color: '#0ea5e9'}, // blue
    {color: '#8b5cf6'}, // violet
    {color: '#ef4444'}, // red
    {color: '#f97316'}, // orange
    {color: '#ffdd00', outline: '#b38f00'}, // yellow
    {color: '#22c55e'}, // green
];

export const unitColor = (level) => UNIT_COLORS[level % UNIT_COLORS.length];
