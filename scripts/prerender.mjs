// Escreve o HTML da página no index.html, para abrir depressa e ser lido pelos motores de busca.
import { readFile, rm, writeFile } from 'node:fs/promises'

const { render, temContacto } = await import('../dist-ssr/entry-server.js')
const file = new URL('../dist/index.html', import.meta.url)
const html = await readFile(file, 'utf8')
if (!html.includes('<!--app-->')) throw new Error('Marcador <!--app--> não encontrado em dist/index.html')
await writeFile(file, html.replace('<!--app-->', () => render()))
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true })
console.log('Página pré-gerada em dist/index.html')
if (!temContacto) console.warn('\nATENÇÃO: falta o WhatsApp ou o e-mail em src/config.ts. O formulário fica desactivado.\n')
