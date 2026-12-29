import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Contact, type Perfil } from './Contact'
import { Day } from './Day'
import { Header } from './Header'
import { Hero } from './Hero'
import { Moments } from './Moments'
import { Planner } from './Planner'

const passos = [
  ['Escolhe as zonas', 'Diz-nos em que partes de Luanda e a que horas quer aparecer.'],
  ['Envia o anúncio', 'Uma imagem ou um vídeo curto, sem som. Ajustamos ao formato do painel.'],
  ['Nós revemos', 'Uma pessoa da equipa vê cada anúncio antes de ele ir para a rua.'],
  ['Os táxis circulam', 'O anúncio chega por 4G aos painéis dos táxis que servem essas zonas.'],
  ['Recebe o relatório', 'Fica a saber em que zonas e a que horas o anúncio foi reproduzido.'],
]

const perguntas = [
  [
    'Que ficheiros posso enviar?',
    'Imagens JPG ou PNG e vídeos MP4, MOV ou WEBM. O painel é três vezes mais largo do que alto (3:1) e não tem som, por isso funcionam melhor poucas palavras, letras grandes e cores fortes.',
  ],
  [
    'Quanto custa uma campanha?',
    'Depende das zonas, das horas, do número de táxis e da duração. Envie-nos o que tem em mente e respondemos com uma proposta em kwanzas.',
  ],
  [
    'Que anúncios não são aceites?',
    'Tabaco, jogo, conteúdo para adultos, propaganda político-partidária e promessas de saúde sem comprovação. Bebidas alcoólicas só com aprovação expressa.',
  ],
  [
    'Posso seguir um táxi em concreto?',
    'Não. O anunciante vê resultados por zona e por hora. A matrícula, o percurso e o nome do motorista nunca são partilhados.',
  ],
]

export function App() {
  const [message, setMessage] = useState('')
  const [zones, setZones] = useState<string[]>([])
  const [periods, setPeriods] = useState<string[]>([])
  const [moment, setMoment] = useState('')
  const [profile, setProfile] = useState<Perfil>('Quero anunciar')

  return (
    <>
      <a className="skip" href="#conteudo">
        Saltar para o conteúdo
      </a>
      <Header />

      <main id="conteudo">
        <Hero message={message} onMessage={setMessage} />

        <Day />

        <section className="section" id="como-funciona">
          <h2>Do seu ficheiro ao tejadilho, em cinco paragens</h2>
          <ol className="route">
            {passos.map(([titulo, texto]) => (
              <li key={titulo}>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </li>
            ))}
          </ol>
        </section>

        <Planner zones={zones} periods={periods} onZones={setZones} onPeriods={setPeriods} />

        <Moments moment={moment} onMoment={setMoment} />

        <section className="section measure">
          <h2>Só contamos o que o painel mostrou</h2>
          <div className="measure-grid">
            <div className="measure-main">
              <h3>Reprodução confirmada</h3>
              <p>
                O painel regista que o seu anúncio esteve no ecrã, em que zona e a que horas. É este o número que
                aparece em destaque no relatório.
              </p>
            </div>
            <div>
              <h3>Passagem</h3>
              <p>
                O GPS mostra que o táxi passou pela zona. É útil para perceber a cobertura, mas não prova que o anúncio
                foi exibido. Por isso, aparece sempre à parte.
              </p>
            </div>
            <div>
              <h3>Pessoas que viram</h3>
              <p>
                Não inventamos esse número. Só o vamos publicar quando houver uma fonte de audiência que possamos
                explicar.
              </p>
            </div>
          </div>
        </section>

        <section className="fleet" id="frotas">
          <div className="fleet-inner">
            <div>
              <h2>Tem táxis? Ponha o tejadilho a render.</h2>
              <p className="lead">
                O táxi continua a fazer as rotas de sempre. O painel trabalha enquanto ele circula e a frota recebe
                parte da receita das campanhas.
              </p>
              <Button asChild>
                <a href="#contacto" onClick={() => setProfile('Tenho uma frota')}>
                  Falar sobre a minha frota
                </a>
              </Button>
            </div>
            <dl>
              <div>
                <dt>Receita por circular</dt>
                <dd>A sua parte depende dos quilómetros e das horas activas, verificados por GPS.</dd>
              </div>
              <div>
                <dt>Frota no mapa</dt>
                <dd>Veja onde está cada viatura, quem a conduz, as viagens feitas e os alertas.</dd>
              </div>
              <div>
                <dt>Painel vigiado à distância</dt>
                <dd>Se um painel ficar sem sinal ou avariar, a nossa equipa recebe o aviso.</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="section faq" id="perguntas">
          <h2>Perguntas frequentes</h2>
          <div>
            {perguntas.map(([pergunta, resposta]) => (
              <details key={pergunta}>
                <summary>{pergunta}</summary>
                <p>{resposta}</p>
              </details>
            ))}
          </div>
        </section>

        <Contact
          message={message}
          zones={zones}
          periods={periods}
          moment={moment}
          profile={profile}
          onProfile={setProfile}
        />
      </main>

      <footer className="footer">
        <span>© 2026 TáxiMídia</span>
        <span>Luanda, Angola</span>
      </footer>
    </>
  )
}
