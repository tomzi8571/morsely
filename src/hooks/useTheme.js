import {useCallback, useEffect, useState} from 'react';

export const THEMES = [
    {value: 'system', label: 'Same as system'},
    {value: 'light', label: 'Light'},
    {value: 'dark', label: 'Dark'},
    {value: 'ocean', label: 'Ocean'},
    {value: 'forest', label: 'Forest'},
    {value: 'grape', label: 'Grape'},
];

// The theme is a device setting (shared by all profiles), persisted in localStorage
export function useTheme() {
    const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'system');

    useEffect(() => {
        const root = document.documentElement;
        if (theme === 'system') {
            root.removeAttribute('data-theme'); // fall back to prefers-color-scheme
        } else {
            root.setAttribute('data-theme', theme);
        }
    }, [theme]);

    const changeTheme = useCallback((value) => {
        localStorage.setItem('theme', value);
        setTheme(value);
    }, []);

    return {theme, setTheme: changeTheme};
}
