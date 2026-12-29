import { useRef, useState } from 'react'
import { ImageIcon, SettingsIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { LedPanel } from './LedPanel'

export const cores = [
  ['Âmbar', '#ffb400'],
  ['Branco', '#ffffff'],
  ['Verde', '#3dff7c'],
  ['Azul', '#4fc3ff'],
]

type Props = {
  message: string
  onMessage: (value: string) => void
  color: string
  onColor: (value: string) => void
  image: ImageBitmap | null
  onImage: (value: ImageBitmap | null) => void
}

export function Simulator({ message, onMessage, color, onColor, image, onImage }: Props) {
  const [error, setError] = useState('')
  const irParaContacto = useRef(false)
  const ficheiro = useRef<HTMLInputElement>(null)

  async function pickImage(file: File | undefined) {
    if (!file) return
    try {
      onImage(await createImageBitmap(file))
      setError('')
    } catch {
      setError('Não foi possível abrir este ficheiro. Escolha uma imagem JPG ou PNG.')
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className="gear" aria-label="Ajustar o painel" title="Ajustar o painel">
          <SettingsIcon />
        </button>
      </DialogTrigger>
      <DialogContent
        className="max-h-[calc(100dvh-2rem)] gap-5 overflow-y-auto p-5 sm:max-w-[500px]"
        onCloseAutoFocus={(event) => {
          // A modal bloqueia o deslocamento da página: só se vai ao formulário depois de ela fechar.
          if (!irParaContacto.current) return
          event.preventDefault()
          irParaContacto.current = false
          document.getElementById('contacto')?.scrollIntoView()
        }}
      >
        <DialogHeader>
          <DialogTitle className="text-xl font-extrabold">Simule o seu anúncio</DialogTitle>
          <DialogDescription className="text-base">
            O que fizer aqui aparece também no painel do candongueiro.
          </DialogDescription>
        </DialogHeader>

        <div className="preview">
          <LedPanel text={message.trim() || 'O seu anúncio aqui'} color={color} image={image} />
        </div>

        <Tabs
          defaultValue={image ? 'imagem' : 'texto'}
          onValueChange={(tab) => {
            setError('')
            if (tab === 'texto') onImage(null)
          }}
          className="gap-5"
        >
          <TabsList className="w-full group-data-horizontal/tabs:h-11">
            <TabsTrigger value="texto" className="text-base">
              Texto
            </TabsTrigger>
            <TabsTrigger value="imagem" className="text-base">
              Imagem
            </TabsTrigger>
          </TabsList>

          <TabsContent value="texto" className="grid gap-5">
            <div className="grid gap-2">
              <Label htmlFor="mensagem" className="text-base">
                Qual é a sua dica?
              </Label>
              <Input
                id="mensagem"
                maxLength={60}
                autoComplete="off"
                placeholder="Ex.: Pão quente às 6h"
                className="h-12 px-3.5 text-base md:text-base"
                value={message}
                onChange={(event) => onMessage(event.target.value)}
              />
            </div>
            <fieldset>
              <legend className="mb-1 text-base">Cor das letras</legend>
              <div className="-ml-1.5 flex gap-1">
                {cores.map(([nome, valor]) => (
                  <label key={valor} className="swatch" title={nome}>
                    <input
                      type="radio"
                      name="cor"
                      checked={color === valor}
                      onChange={() => onColor(valor)}
                      aria-label={nome}
                    />
                    <span style={{ background: valor }} />
                  </label>
                ))}
              </div>
            </fieldset>
          </TabsContent>

          <TabsContent value="imagem" className="grid justify-items-start gap-3">
            <input
              ref={ficheiro}
              hidden
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(event) => {
                void pickImage(event.target.files?.[0])
                event.target.value = ''
              }}
            />
            <Button variant="outline" size="sm" onClick={() => ficheiro.current?.click()}>
              <ImageIcon />
              {image ? 'Trocar imagem' : 'Escolher imagem'}
            </Button>
            <p className="text-base text-muted-foreground">
              JPG ou PNG. O painel é três vezes mais largo do que alto, por isso cortamos o que sobrar. A imagem não sai
              do seu dispositivo.
            </p>
            {error && (
              <p className="text-base font-semibold text-destructive" role="alert">
                {error}
              </p>
            )}
          </TabsContent>
        </Tabs>

        <div className="flex flex-wrap gap-3 border-t pt-5">
          <DialogClose asChild>
            <Button size="sm">Ver no candongueiro</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="outline" size="sm" onClick={() => (irParaContacto.current = true)}>
              Pedir proposta
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  )
}
