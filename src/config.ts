// Contactos públicos da TáxiMídia. Preencher pelo menos um antes de publicar.
export const contacto: { whatsapp: string; email: string } = {
  /** Só algarismos, com indicativo. Ex.: 244 seguido do número. */
  whatsapp: '',
  email: '',
}

export const temContacto = Boolean(contacto.whatsapp || contacto.email)
