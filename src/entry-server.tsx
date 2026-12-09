/* eslint-disable react-refresh/only-export-components */
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { BASE } from './components/links'
import App from './App.tsx'

export { ROUTES, NOT_FOUND } from './routes'
export { SITE } from './config'

export const render = (path: string) =>
  renderToString(
    <StaticRouter basename={BASE || '/'} location={BASE + path}>
      <App />
    </StaticRouter>,
  )
