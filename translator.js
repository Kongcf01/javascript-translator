import readline from "readline";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const mod = require("@vitalets/google-translate-api");

const translate =
    typeof mod === "function"
        ? mod
        : typeof mod.default === "function"
            ? mod.default
            : typeof mod.translate === "function"
                ? mod.translate
                : null;

if (!translate) {
    console.error("Failed to load translate function. Module shape:", mod);
    process.exit(1);
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter text: ", (text) => {
    rl.question("Target language (e.g. en, zh-CN, ms): ", async (lang) => {
        try {
            const res = await translate(text, { to: lang });
            console.log("\nTranslated Text:");
            console.log(res.text);
        } catch (err) {
            console.error("Translation error:", err.message);
        }
        rl.close();
    });
});
