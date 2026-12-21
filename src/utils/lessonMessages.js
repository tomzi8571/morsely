// Headlines for the success page, fifteen per star count. {letter} is replaced by the letter(s)
// of the finished lesson. Fewer stars are encouraging, more stars are more excited.
export const LESSON_MESSAGES = [
    [
        'Every expert started here. {letter} will click soon!',
        "Not your day yet, but you showed up, and that counts!",
        'Mistakes are how your ears learn. Try {letter} again!',
        "Rome wasn't built in a day, and neither is Morse. Go again!",
        "You finished it! That's the hardest part. Ready for round two?",
        "Tough one, but you didn't quit. That's real strength!",
        "Every dot and dash you miss now is one you'll catch later.",
        'Your brain is wiring {letter} in right now. Give it another go!',
        'Slow is fine. Showing up every day is what makes the difference!',
        'This is just the warm-up. Your best run is still ahead!',
        "Don't be so hard on yourself, you'll crack the code next time!",
        'A little static now, a clear signal soon!',
        'Dit happens! Dah-n, try again!',
        "Missed a dot? Don't go to pieces, you'll be tapping like a pro soon!",
        "Rewire your brain and tap again. You've got this!",
    ],
    [
        'Good start! {letter} is getting familiar.',
        "You're getting there. Keep going!",
        'Progress! Your fingers are learning {letter}.',
        'Nice effort! One more run and it sticks.',
        "Step by step, you're on your way!",
        "Look at that, a star! And there's more where that came from.",
        "You're building a real skill here. Keep tapping!",
        "{letter} is starting to make sense, isn't it?",
        'Solid progress! Your ears are tuning in.',
        "The first star is yours. Let's chase the second!",
        "Tap by tap, you're on the map!",
        "Dot, dot, dash: that's the sound of progress!",
        'Your signal is getting stronger. Keep the wires humming!',
        'Nothing beats a good dit-ication!',
        "You're on the right wavelength. Keep tapping!",
    ],
    [
        'Great job! {letter} is almost second nature.',
        "Well done! You're really getting the hang of it!",
        'Strong run! Just a few slips from perfect.',
        "You're on fire! {letter} is nearly yours!",
        'Impressive! The next star is within reach.',
        'Look at you go! That was really smooth!',
        "Two stars! You're clearly no beginner anymore.",
        'So close to perfection, I can almost hear it!',
        "You're cracking the code, one letter at a time!",
        "Excellent work! One clean run and you've got it all!",
        "Code, code, you're on the road!",
        "You're no dash in the pan, you're the real deal!",
        'A dah-ling performance!',
        'Dot-ally impressive! Almost a perfect signal!',
        "Your wires are hot, tap-tap-tap, don't stop!",
    ],
    [
        'PERFECT! You absolutely nailed {letter}!',
        "WOW! Three stars, you're a Morse machine!",
        "Unstoppable! {letter} doesn't stand a chance!",
        "INCREDIBLE! A flawless run, you're a legend!",
        'BOOM! Nothing can stop you now!',
        'YES! YES! YES! Three shining stars, you did it!',
        'WHAT A PERFORMANCE! {letter} bows down to you!',
        'SENSATIONAL! You just cracked the code like a pro!',
        'OH MY GOODNESS! That was absolutely FLAWLESS!',
        "LEGENDARY!!! The whole world should hear this: you're a MORSE MASTER!",
        'SPARKING FREQUENCIES! You just lit up the whole telegraph!',
        'DIT-DIT-HOORAY! A flawless signal, loud and clear!',
        "YOU'RE THE CODE-FATHER! Every dot and dash obeys you!",
        'TAP-TASTIC!!! Wires sizzling, stars shining!',
        "DOT DOT DASH, IT'S A MORSE-ACLE!!! PERFECT!!!",
    ],
];

let lastMessage = null;

// Random headline for the star count, never the same one twice in a row
export function pickLessonMessage(stars, letter = '') {
    const options = LESSON_MESSAGES[Math.min(Math.max(stars, 0), LESSON_MESSAGES.length - 1)]
        .map((m) => m.replaceAll('{letter}', letter || 'it'))
        .filter((m) => m !== lastMessage);
    lastMessage = options[Math.floor(Math.random() * options.length)];
    return lastMessage;
}
