import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/archivo-black/latin-400.css'
import '@fontsource-variable/space-grotesk'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/loader.css'
import './styles/nav.css'
import './styles/hero.css'
import './styles/spine.css'
import './styles/deck.css'
import './styles/artist.css'
import './styles/music.css'
import './styles/collective.css'
import './styles/events.css'
import './styles/archive.css'
import './styles/contact.css'
import './styles/footer.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
