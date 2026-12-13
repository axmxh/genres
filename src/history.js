import { createHashHistory } from 'history';
// Hash URLs (/#/123) keep routes working on GitHub Pages, which has no
// server-side fallback for paths like /genres/123.
export default createHashHistory();
