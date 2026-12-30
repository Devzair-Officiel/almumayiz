import { Cormorant_Garamond, Manrope } from "next/font/google";

// Téléchargées au build et servies par le site : aucune requête vers Google dans le navigateur.
// Police de repli ajustée désactivée : elle placerait Arial avant la police système, y compris pour l’arabe.
const serif = Cormorant_Garamond({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", display: "swap", adjustFontFallback: false, fallback: ["Georgia", "Times New Roman", "serif"] });
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap", adjustFontFallback: false, fallback: ["system-ui", "Arial", "sans-serif"] });

export const fontVariables = `${serif.variable} ${sans.variable}`;
