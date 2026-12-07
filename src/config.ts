/** Fuente única de datos de la empresa. Cambiar aquí actualiza toda la web. */
export const SITE = {
  /** Dominio canónico: pendiente de confirmar con la clienta. */
  url: 'https://medicaercanarias.com',
  company: 'MedicAer Canarias SLU',
  nif: 'B76730415',
  clinic: 'Clínica Respira Conmigo',
  phone: '680 968 442',
  phoneHref: 'tel:+34680968442',
  whatsapp: '34680968442',
  emailClinic: 'isabelzaldua@respiraconmigo.com',
  emailMedicaer: 'info@medicaercanarias.com',
  street: 'Calle Pérez de Rozas, 34, bajo',
  postalCode: '38004',
  city: 'Santa Cruz de Tenerife',
  hours: [
    ['Lunes a jueves', '9:00 – 13:00 y 16:00 – 20:00'],
    ['Viernes', '8:00 – 14:00'],
  ],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica+Respira+Conmigo+Calle+P%C3%A9rez+de+Rozas+34+Santa+Cruz+de+Tenerife',
  mapsEmbed:
    'https://www.google.com/maps?q=Calle+P%C3%A9rez+de+Rozas+34,+38004+Santa+Cruz+de+Tenerife&output=embed',
} as const

/**
 * Precios del catálogo. El plan maestro deja la decisión a dirección, así que
 * están ocultos hasta que se confirmen. Las tarifas de servicios no se publican.
 */
export const SHOW_PRICES: boolean = false

export const whatsappLink = (message = 'Hola, quiero más información.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`
