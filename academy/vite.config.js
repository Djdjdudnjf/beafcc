import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
// إعدادات أداة البناء Vite.
// alias "@" يخلّينا نكتب @/lib بدل مسارات نسبية طويلة.
// base: في الإنتاج الموقع يُنشر تحت المسار /beafcc/ على GitHub Pages،
// وفي التطوير يبقى على الجذر "/" ليسهل فتحه محلياً.
export default defineConfig(({ mode }) => ({
    base: mode === "production" ? "/beafcc/" : "/",
    plugins: [react()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
    server: {
        host: true,
        port: 5173,
    },
}));
