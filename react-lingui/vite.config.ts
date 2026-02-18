import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react-swc';
import {lingui} from "@lingui/vite-plugin";

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react({plugins: [['@lingui/swc-plugin', {}]]}),
        lingui()
    ],
})
