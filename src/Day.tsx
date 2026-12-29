import { useState } from 'react'
import { LedPanel } from './LedPanel'

// Exemplos inventados: mostram como o anúncio pode mudar com a hora e a zona.
const cenas = [
  { ate: 10, id: 'manha', zona: 'Talatona', texto: 'Pão quente já', cor: '#ffb400', porque: 'Quem sai cedo para o trabalho vê o pequeno-almoço.' },
  { ate: 14, id: 'dia', zona: 'Cazenga', texto: 'Almoço pronto', cor: '#ffffff', porque: 'À hora de almoço, o mesmo restaurante muda de prato e de bairro.' },
  { ate: 18, id: 'tarde', zona: 'Viana', texto: 'Mochilas novas', cor: '#3dff7c', porque: 'À saída das aulas, a loja fala com os pais.' },
  { ate: 23, id: 'noite', zona: 'Baixa / Marginal', texto: 'Música ao vivo', cor: '#4fc3ff', porque: 'À noite, o anúncio vai para onde as pessoas saem.' },
]

export function Day() {
  const [hora, setHora] = useState(7)
  const cena = cenas.find(({ ate }) => hora <= ate) ?? cenas[cenas.length - 1]
  const relogio = `${String(hora).padStart(2, '0')}:00`

  return (
    <section className={`day ${cena.id}`} aria-labelledby="dia-titulo">
      <div className="day-inner">
        <div>
          <h2 id="dia-titulo">Um anúncio para cada hora do dia</h2>
          <p className="lead">Arraste a hora e veja o painel mudar de mensagem e de zona.</p>
          <div className="clock">
            <label htmlFor="hora">
              <strong>{relogio}</strong> {cena.zona}
            </label>
            <input
              id="hora"
              type="range"
              min={6}
              max={22}
              value={hora}
              aria-valuetext={`${relogio}, ${cena.zona}`}
              onChange={(event) => setHora(Number(event.target.value))}
            />
            <div className="clock-ends" aria-hidden="true">
              <span>06:00</span>
              <span>22:00</span>
            </div>
          </div>
        </div>
        <div className="day-panel">
          <LedPanel text={cena.texto} color={cena.cor} image={null} />
          <p>{cena.porque}</p>
          <small>Exemplos ilustrativos.</small>
        </div>
      </div>
    </section>
  )
}
