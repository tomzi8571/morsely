export const STAR_THRESHOLDS = [25, 60, 90];
export const STAR_PATH = 'M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.5l-6 3.4 1.3-6.7-5-4.7 6.8-.8z';

// Number of full stars earned for an accuracy percentage (0-3)
export const starsFor = (percent) => STAR_THRESHOLDS.filter((t) => percent >= t).length;
