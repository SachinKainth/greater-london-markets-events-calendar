import {defineConfig} from "vite";
import {fileURLToPath} from "node:url";
export default defineConfig({base:"./",build:{rollupOptions:{input:{react:fileURLToPath(new URL("./react.html",import.meta.url)),vanilla:fileURLToPath(new URL("./vanilla.html",import.meta.url))}}}});
