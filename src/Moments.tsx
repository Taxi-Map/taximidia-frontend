import { Button } from '@/components/ui/button'

// Rever todos os anos. O Carnaval é móvel (47 dias antes da Páscoa).
const datas = [
  ['25 Jan', 'Dia da cidade de Luanda'],
  ['9 Fev', 'Carnaval'],
  ['8 Mar', 'Dia da Mulher'],
  ['Setembro', 'Regresso às aulas'],
  ['11 Nov', 'Dia da Independência'],
  ['25 Dez', 'Natal'],
]

type Props = { moment: string; onMoment: (value: string) => void }

export function Moments({ moment, onMoment }: Props) {
  return (
    <section className="section moments" id="datas">
      <h2>Datas que enchem as ruas em 2027</h2>
      <p className="lead">Marque uma e ela segue com o seu pedido de proposta.</p>
      <div className="dates">
        {datas.map(([data, nome]) => (
          <button key={nome} type="button" aria-pressed={moment === nome} onClick={() => onMoment(moment === nome ? '' : nome)}>
            <strong>{data}</strong>
            <span>{nome}</span>
          </button>
        ))}
      </div>
      {moment && (
        <Button asChild>
          <a href="#contacto">Pedir proposta para esta data</a>
        </Button>
      )}
    </section>
  )
}
