import * as fs from "fs";
import { LANGUAGES_URL } from "../constants.js";

export const getLanguages = codes => {
    if (codes.some(c => c.toLowerCase() === "all")) return LANGUAGES_URL;
    return LANGUAGES_URL.filter(l => codes.includes(l.folder));
};

// --languages wins; without it the LANGUAGES env supplies the list (the same
// variable the Actions workflow reads), so a caller can own the set without
// editing package.json.
export const parseLanguagesArg = args => {
    const langIndex = args.indexOf("--languages");
    const next = args[langIndex + 1];
    const raw = langIndex !== -1 && next && !next.startsWith("--") ? next : process.env.LANGUAGES || "";

    return raw
        .split(",")
        .map(l => l.trim())
        .filter(Boolean);
};

export const NO_LANGUAGES_HINT =
    "Error: no languages specified. Pass --languages en,ru,uk (comma-separated folder codes) or set LANGUAGES=en,ru,uk.";

// Requested languages with no generated output yet: they have to be generated
// even when the manifest and images.json did not move.
export const missingLanguages = (languages, file) =>
    languages.filter(l => !fs.existsSync(`./public/api/${l.folder}/${file}`));
