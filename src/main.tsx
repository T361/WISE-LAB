import { createRoot } from 'react-dom/client'
import './index.css'
import { AppRouter } from './AppRouter.tsx'
import { fetchSiteSettings } from './lib/siteSettings'

// Start loading live site settings + server time immediately at boot, before
// React mounts, so Apply buttons resolve as early as possible without flashing.
void fetchSiteSettings()

// Note: StrictMode is intentionally omitted — its double-mount can leave
// react-three-fiber's render loop detached, freezing the hero scene.
createRoot(document.getElementById('root')!).render(<AppRouter />)
