import { useEffect, useRef, useState } from 'react'
import { MenuIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

const ligacoes = [
  { id: 'como-funciona', nome: 'Como funciona' },
  { id: 'zonas', nome: 'Zonas' },
  { id: 'datas', nome: 'Datas' },
  { id: 'frotas', nome: 'Para frotas' },
  { id: 'perguntas', nome: 'Perguntas' },
]

/** Devolve a secção que está a meio do ecrã, para a assinalar no menu. */
function useSeccaoActiva() {
  const [activa, setActiva] = useState('')
  useEffect(() => {
    const visiveis = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) visiveis.add(target.id)
          else visiveis.delete(target.id)
        }
        setActiva(ligacoes.find(({ id }) => visiveis.has(id))?.id ?? '')
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    for (const { id } of ligacoes) {
      const seccao = document.getElementById(id)
      if (seccao) observer.observe(seccao)
    }
    return () => observer.disconnect()
  }, [])
  return activa
}

export function Header() {
  const activa = useSeccaoActiva()
  const destino = useRef('')

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="flex h-16 items-center lg:h-18 gap-3 px-(--margem)">
        <a
          href="#topo"
          aria-label="TáxiMídia, início"
          className="mr-auto rounded-md outline-offset-4"
        >
          <img src="/logo.webp" width="385" height="384" alt="" className="h-13 w-auto lg:h-15" />
        </a>

        <NavigationMenu aria-label="Principal" className="hidden flex-none lg:flex" viewport={false}>
          <NavigationMenuList>
            {ligacoes.map(({ id, nome }) => (
              <NavigationMenuItem key={id}>
                <NavigationMenuLink
                  href={`#${id}`}
                  aria-current={activa === id ? 'location' : undefined}
                  className="px-3 py-2 text-base font-medium text-muted-foreground hover:text-foreground aria-[current=location]:text-primary"
                >
                  {nome}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <Button asChild size="sm" className="ml-3 hidden sm:inline-flex">
          <a href="#contacto">Pedir proposta</a>
        </Button>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden" aria-label="Abrir menu">
              <MenuIcon />
            </Button>
          </SheetTrigger>
          <SheetContent
            className="w-[min(88vw,360px)]"
            onCloseAutoFocus={(event) => {
              // O menu bloqueia o deslocamento da página: só se vai à secção depois de ele fechar.
              if (!destino.current) return
              event.preventDefault()
              document.getElementById(destino.current)?.scrollIntoView()
              destino.current = ''
            }}
          >
            <SheetHeader>
              <SheetTitle className="text-lg">Menu</SheetTitle>
              <SheetDescription className="sr-only">Secções do site</SheetDescription>
            </SheetHeader>
            <nav aria-label="Menu" className="flex flex-col px-4">
              {ligacoes.map(({ id, nome }) => (
                <SheetClose asChild key={id}>
                  <a href={`#${id}`} onClick={() => (destino.current = id)} className="border-b py-4 text-xl font-semibold hover:text-primary">
                    {nome}
                  </a>
                </SheetClose>
              ))}
            </nav>
            <SheetClose asChild>
              <Button asChild className="m-4">
                <a href="#contacto" onClick={() => (destino.current = 'contacto')}>Pedir proposta</a>
              </Button>
            </SheetClose>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
