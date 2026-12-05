import {createRoot} from 'react-dom/client';
import {App} from './app/App';
import {registerOfflineShell} from './core/offline/register';
import './styles/index.css';
createRoot(document.getElementById('root')!).render(<App/>);
registerOfflineShell();
