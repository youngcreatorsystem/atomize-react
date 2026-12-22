import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/radio-canada-big/400.css';
import '@fontsource/radio-canada-big/500.css';
import '@fontsource/radio-canada-big/600.css';
import '@fontsource/radio-canada-big/700.css';
import '@fontsource/open-sauce-two/400.css';
import '@fontsource/open-sauce-two/500.css';
import '@fontsource/open-sauce-two/600.css';
import '@fontsource/open-sauce-two/700.css';
import '@fontsource/open-sauce-two/800.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import '@fontsource/jetbrains-mono/700.css';
import '@fontsource/jetbrains-mono/800.css';
import '../fonts.css';
import '@ui/styles/index.css';
import './preview.css';
import { Preview } from './Preview';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Preview />
  </StrictMode>,
);
