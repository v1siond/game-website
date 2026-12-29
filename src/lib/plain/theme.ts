export type Theme = 'light' | 'dark'

export const THEME_KEY = 'theme'

// Runs before the first paint of a plain page, so it never shows the wrong theme: the visitor's saved choice, or
// their system setting on a first visit. A browser that blocks storage gets the system setting.
export const themeScript = `(function(){var d=document.documentElement,s=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light",t=s;try{var k=localStorage.getItem("${THEME_KEY}");if(k==="light"||k==="dark")t=k}catch(e){t=s}d.dataset.theme=t})()`
