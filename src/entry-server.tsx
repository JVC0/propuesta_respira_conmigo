// Punto de entrada del pregenerado: no participa en la recarga en caliente.
/* eslint-disable react-refresh/only-export-components */
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App.tsx'

export { ROUTES, NOT_FOUND } from './routes'
export { SITE } from './config'

export const render = (path: string) =>
  renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  )
