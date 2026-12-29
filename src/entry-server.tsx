import { renderToString } from 'react-dom/server'
import { App } from './App'

export { temContacto } from './config'
export const render = () => renderToString(<App />)
