import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { contacto, temContacto } from './config'
import { juntar } from './Planner'

const perfis = ['Quero anunciar', 'Sou uma agência', 'Tenho uma frota', 'Entidade pública'] as const
export type Perfil = (typeof perfis)[number]

type Props = {
  message: string
  zones: string[]
  periods: string[]
  moment: string
  profile: Perfil
  onProfile: (value: Perfil) => void
}

export function Contact({ message, zones, periods, moment, profile, onProfile }: Props) {
  const [opened, setOpened] = useState(false)
  const resumo = [
    zones.length > 0 && `Zonas: ${juntar(zones)}`,
    periods.length > 0 && `Horas: ${juntar(periods).toLowerCase()}`,
    moment && `Data: ${moment}`,
    message.trim() && `Mensagem no painel: “${message.trim()}”`,
  ].filter((linha): linha is string => Boolean(linha))

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const dados = new FormData(event.currentTarget)
    const campo = (nome: string) => String(dados.get(nome) ?? '').trim()
    const texto = [
      `Olá, TáxiMídia. ${campo('perfil')}.`,
      `Nome: ${campo('nome')}`,
      campo('empresa') && `Empresa: ${campo('empresa')}`,
      ...resumo,
      campo('detalhes'),
    ]
      .filter(Boolean)
      .join('\n')

    if (contacto.whatsapp) {
      window.open(`https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener')
    } else {
      window.location.href = `mailto:${contacto.email}?subject=${encodeURIComponent('Pedido de proposta')}&body=${encodeURIComponent(texto)}`
    }
    setOpened(true)
  }

  const canal = contacto.whatsapp ? 'WhatsApp' : 'e-mail'

  return (
    <section className="contact" id="contacto">
      <div className="contact-inner">
        <div>
          <h2>Vamos pôr isto na estrada</h2>
          <p className="lead">
            Estamos a preparar o piloto em Luanda. Diga-nos o que procura e respondemos com os próximos passos.
          </p>
          {resumo.length > 0 && (
            <div className="summary">
              <h3>Vai junto com o pedido</h3>
              <ul>
                {resumo.map((linha) => (
                  <li key={linha}>{linha}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <form onSubmit={submit}>
          <fieldset className="profiles">
            <legend>Quem é?</legend>
            {perfis.map((perfil) => (
              <label key={perfil}>
                <input type="radio" name="perfil" value={perfil} checked={profile === perfil} onChange={() => onProfile(perfil)} />
                <span>{perfil}</span>
              </label>
            ))}
          </fieldset>
          <label>
            Nome
            <input name="nome" autoComplete="name" required maxLength={80} />
          </label>
          <label>
            Empresa (opcional)
            <input name="empresa" autoComplete="organization" maxLength={80} />
          </label>
          <label>
            O que tem em mente? (opcional)
            <textarea name="detalhes" rows={4} maxLength={800} />
          </label>
          <Button type="submit" className="justify-self-start" disabled={!temContacto}>
            {temContacto ? `Continuar no ${canal}` : 'Pedidos abrem em breve'}
          </Button>
          <p className="hint" role="status">
            {!temContacto
              ? 'O contacto ainda não está disponível.'
              : opened
                ? `Abrimos o seu ${canal} com o pedido escrito. Falta carregar em enviar.`
                : `O pedido abre já escrito no seu ${canal}. Este site não guarda os seus dados.`}
          </p>
        </form>
      </div>
    </section>
  )
}
