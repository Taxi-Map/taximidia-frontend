import { Button } from '@/components/ui/button'

// Posições em percentagem sobre um esquema de Luanda. Não são limites geográficos reais.
const zonas = [
  { nome: 'Baixa / Marginal', x: 37, y: 12 },
  { nome: 'Cazenga', x: 71, y: 24 },
  { nome: 'Aeroporto', x: 50, y: 35 },
  { nome: 'Viana', x: 84, y: 46 },
  { nome: 'Samba', x: 36, y: 50 },
  { nome: 'Talatona', x: 43, y: 70 },
  { nome: 'Kilamba', x: 65, y: 87 },
]

const periodos = ['Manhã', 'Tarde', 'Noite']

export function juntar(itens: string[]) {
  return new Intl.ListFormat('pt', { type: 'conjunction' }).format(itens)
}

const alternar = (lista: string[], ordem: string[], item: string) =>
  ordem.filter((nome) => (nome === item ? !lista.includes(item) : lista.includes(nome)))

type Props = {
  zones: string[]
  periods: string[]
  onZones: (value: string[]) => void
  onPeriods: (value: string[]) => void
}

export function Planner({ zones, periods, onZones, onPeriods }: Props) {
  const nomes = zonas.map((zona) => zona.nome)

  return (
    <section className="planner" id="zonas">
      <div className="planner-inner">
        <div className="planner-copy">
          <h2>Onde está o seu cliente? É lá que o anúncio passa.</h2>
          <p className="lead">
            Talatona de manhã, Cazenga à tarde: marque as zonas no mapa e as horas que lhe interessam.
          </p>
          <fieldset className="periods">
            <legend>A que horas?</legend>
            {periodos.map((periodo) => (
              <label key={periodo}>
                <input
                  type="checkbox"
                  checked={periods.includes(periodo)}
                  onChange={() => onPeriods(alternar(periods, periodos, periodo))}
                />
                <span>{periodo}</span>
              </label>
            ))}
          </fieldset>
          <div className="planner-result">
            <p aria-live="polite">
              {zones.length ? (
                <>
                  <strong>{juntar(zones)}</strong>
                  {periods.length > 0 && <>, {juntar(periods).toLowerCase()}</>}
                </>
              ) : (
                'Ainda não marcou nenhuma zona.'
              )}
            </p>
            <Button asChild>
              <a href="#contacto">{zones.length ? 'Pedir proposta para estas zonas' : 'Pedir ajuda a escolher'}</a>
            </Button>
          </div>
        </div>

        <figure>
          <fieldset className="map">
            <legend className="sr">Zonas de Luanda</legend>
            <svg viewBox="0 0 600 600" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M600 0H262c-30 28-62 40-84 66-18 22 10 40-4 72-16 38-40 60-36 104 4 38 26 62 22 104-4 44-34 70-30 118 4 52 40 84 44 136H600Z"
                fill="#171c21"
              />
              <path d="M96 128 196 40" stroke="#171c21" strokeWidth="12" strokeLinecap="round" />
              <g fill="none" stroke="#34404b" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M222 90 300 210 216 300 258 420 390 522" />
                <path d="M222 90 420 132 504 276 390 522" />
                <path d="M300 210 420 132M300 210 504 276M258 420 504 276" />
              </g>
            </svg>
            <span className="sea" aria-hidden="true">
              Oceano Atlântico
            </span>
            {zonas.map(({ nome, x, y }) => (
              <label key={nome} style={{ left: `${x}%`, top: `${y}%` }}>
                <input
                  type="checkbox"
                  checked={zones.includes(nome)}
                  onChange={() => onZones(alternar(zones, nomes, nome))}
                />
                <span>{nome}</span>
              </label>
            ))}
          </fieldset>
          <figcaption>Esquema ilustrativo. As zonas disponíveis são confirmadas na proposta.</figcaption>
        </figure>
      </div>
    </section>
  )
}
