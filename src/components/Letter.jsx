import {useEffect, useState} from "react";
import { getLogger } from '../logger';

export function Letter({letter, alphabet, highlightKey, highlight, reveal = false, hint = false}) {
    const logger = getLogger('Letter');

    const [match, setMatch] = useState();
    const [genHighlightKey, setGenHighlightKey] = useState();

    function getMorseCode(letters) {
        return letters.find(
            ({text}) => text.toUpperCase() === String(letter).toUpperCase()
        );
    }

    useEffect(() => {
        if (!letter) return null;
        const {letters} = alphabet;
        const matcher = getMorseCode(letters);
        setMatch(() => matcher);
        let genKey = String(highlightKey).replace(/ /g, '-').toLowerCase();
        setGenHighlightKey(() => genKey)
        logger.debug(genKey)
    })

    const currentHighlightKey = String(highlight).replace(/ /g, '-').toLowerCase();
    const highlightLetter = String(currentHighlightKey).startsWith(String(genHighlightKey));
        logger.debug({progression: letter, highlight, genHighlightKey, currentHighlightKey, highlightLetter});

    return (
        <span className='letter'>
            {String(letter).trim() === '' ? <span className="word-seperator"/> : ''}
            <span style={{color: highlightLetter ? 'lightgreen' : 'white'}}>
                <span className='morse'>{match ? match.morse : ''}</span>
                <span className={hint ? 'reveal hint' : 'reveal'}>
                    {reveal || highlightLetter || hint ? (hint && String(letter).trim() === '' ? '␣' : letter) : ''}
                </span>
            </span>
        </span>
    );
}
