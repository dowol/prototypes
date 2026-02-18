import {useState} from 'react';
import {Trans, useLingui} from '@lingui/react/macro';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

function App() {
    const [count, setCount] = useState(0);
    const {t} = useLingui();

    return (
        <>
            <div>
                <a href="https://vite.dev" target="_blank">
                    <img src={viteLogo} className="logo" alt={t`Vite logo`}/>
                </a>
                <a href="https://react.dev" target="_blank">
                    <img src={reactLogo} className="logo react" alt={t`React logo`}/>
                </a>
            </div>
            <h1>Vite + React</h1>
            <div className="card">
                <button onClick={() => setCount((count) => count + 1)}>
                    <Trans>count is {count}</Trans>
                </button>
                <p>
                    <Trans>Edit <code>src/App.tsx</code> and save to test HMR</Trans>
                </p>
            </div>
            <p className="read-the-docs">
                <Trans>Click on the Vite and React logos to learn more</Trans>
            </p>
            <nav className={'notranslate'} translate={'no'}>
                Change language:
                <a href={'?lang=ko'}>
                    <img src={'/lang/ko.svg'} alt={'한국어'}/> 한국어
                </a>
                <a href={'?lang=en'}>
                    <img src={'/lang/en.svg'} alt={'English'}/> English
                </a>
                <a href={'?lang=fr'}>
                    <img src={'/lang/fr.svg'} alt={'français'}/> français
                </a>
                <a href={'?lang=ja'}>
                    <img src={'/lang/ja.svg'} alt={'日本語'}/> 日本語
                </a>
            </nav>
        </>
    )
}

export default App;
