import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import {i18n} from '@lingui/core';
import {I18nProvider} from "@lingui/react";
import './index.css';
import App from './App.tsx';

import {messages as en_msg} from './locales/en';
import {messages as ko_msg} from './locales/ko';
import {messages as fr_msg} from './locales/fr';
import {messages as ja_msg} from './locales/ja';


const lang = new URLSearchParams(window.location.search).get('lang') || 'en';

i18n.load({
    en: en_msg,
    ko: ko_msg,
    fr: fr_msg,
    ja: ja_msg
});

i18n.activate(lang);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <I18nProvider i18n={i18n}>
          <App />
      </I18nProvider>
  </StrictMode>,
)
