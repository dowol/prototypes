import { defineConfig } from "@lingui/cli";

export default defineConfig({
    sourceLocale: 'en',
    locales: ['ko', 'en', 'fr', 'ja'],
    catalogs: [
        {
            path: '<rootDir>/src/locales/{locale}',
            include: ['src'],

        },
    ],
});