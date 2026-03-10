import type { CommunityPost } from '../types'

export const topics: CommunityPost[] = [
  {
    id: '1',
    title: 'Inseguridad en barrio Cerro',
    category: 'area',
    votes: 24,
    comments: 8,
    status: 'Activo',
    author: 'usuario123',
    date: '2026-02-27',
    content:
      'En las ultimas semanas se ha incrementado la cantidad de robos y situaciones violentas en el barrio Cerro. Los vecinos estamos preocupados porque los patrullajes policiales han disminuido notablemente. Necesitamos que las autoridades tomen medidas urgentes para garantizar la seguridad de quienes vivimos en la zona. Hemos organizado reuniones vecinales pero sentimos que no hay respuesta institucional.',
    reactions: [
      { emoji: '\uD83D\uDC4D', label: 'Me gusta', count: 18 },
      { emoji: '\u2764\uFE0F', label: 'Apoyo', count: 6 },
      { emoji: '\uD83D\uDE2E', label: 'Sorpresa', count: 3 },
    ],
    replies: [
      {
        id: 'r1',
        authorName: 'vecino_cerro',
        createdAt: '2026-02-27',
        content: 'Totalmente de acuerdo. Ayer me robaron el celular a dos cuadras de mi casa.',
      },
      {
        id: 'r2',
        authorName: 'moderador_uy',
        createdAt: '2026-02-28',
        content: 'Hemos elevado este reclamo a las autoridades municipales. Seguimos de cerca la situacion.',
        isModerator: true,
      },
    ],
  },
  {
    id: '2',
    title: 'Falta de iluminacion en Paso de la Arena',
    category: 'area',
    votes: 18,
    comments: 5,
    status: 'Activo',
    author: 'vecino_mvd',
    date: '2026-02-25',
    content:
      'Las calles de Paso de la Arena estan completamente a oscuras despues de las 20hs. Varios postes de luz llevan semanas sin funcionar y no hay respuesta del municipio. Esto genera una situacion de vulnerabilidad enorme para los vecinos que transitan la zona, especialmente mujeres y personas mayores.',
    reactions: [
      { emoji: '\uD83D\uDC4D', label: 'Me gusta', count: 12 },
      { emoji: '\uD83D\uDE21', label: 'Enojo', count: 8 },
    ],
    replies: [
      {
        id: 'r3',
        authorName: 'ana_mvd',
        createdAt: '2026-02-26',
        content: 'Hice el reclamo en la intendencia y me dijeron que no tienen presupuesto. Inaceptable.',
      },
    ],
  },
  {
    id: '3',
    title: 'Demora en procesos judiciales',
    category: 'justicia',
    votes: 31,
    comments: 12,
    status: 'Activo',
    author: 'abogado_uy',
    date: '2026-02-22',
    content:
      'Como profesional del derecho quiero denunciar publicamente la lentitud del sistema judicial uruguayo. Hay casos de homicidio que llevan mas de un ano sin avance significativo. Las victimas y sus familias merecen respuestas oportunas. Propongo que creemos un observatorio ciudadano para dar seguimiento a estos procesos.',
    reactions: [
      { emoji: '\uD83D\uDC4D', label: 'Me gusta', count: 24 },
      { emoji: '\u2764\uFE0F', label: 'Apoyo', count: 9 },
      { emoji: '\uD83D\uDE2E', label: 'Sorpresa', count: 5 },
    ],
    replies: [
      {
        id: 'r4',
        authorName: 'familia_victima',
        createdAt: '2026-02-23',
        content: 'Mi hermano fue asesinado hace 14 meses y todavia no hay imputados. Es desesperante.',
      },
      {
        id: 'r5',
        authorName: 'periodista_uy',
        createdAt: '2026-02-23',
        content: 'Estoy investigando esta problematica. Me gustaria contactarme contigo para una nota.',
      },
      {
        id: 'r6',
        authorName: 'moderador_uy',
        createdAt: '2026-02-24',
        content: 'Estamos evaluando la posibilidad de crear esa herramienta de seguimiento. Gracias por la propuesta.',
        isModerator: true,
      },
    ],
  },
  {
    id: '4',
    title: 'Propuesta de patrullaje comunitario',
    category: 'otros',
    votes: 15,
    comments: 3,
    status: 'Activo',
    author: 'maria_r',
    date: '2026-02-20',
    content:
      'Propongo organizar grupos de patrullaje comunitario en coordinacion con la policia local. En otros barrios de Montevideo ha funcionado bien y ha reducido los indices de delitos menores. Podriamos empezar con turnos de voluntarios durante las horas pico de incidentes.',
    reactions: [
      { emoji: '\uD83D\uDC4D', label: 'Me gusta', count: 10 },
      { emoji: '\u2764\uFE0F', label: 'Apoyo', count: 5 },
    ],
    replies: [
      {
        id: 'r7',
        authorName: 'carlos_p',
        createdAt: '2026-02-21',
        content: 'Me sumo. Podemos coordinar por WhatsApp del barrio.',
      },
    ],
  },
  {
    id: '5',
    title: 'Caso archivado injustamente',
    category: 'justicia',
    votes: 42,
    comments: 19,
    status: 'Cerrado',
    author: 'periodista_uy',
    date: '2026-02-18',
    content:
      'Tras una investigacion periodistica pudimos confirmar que el caso del homicidio ocurrido en enero en el barrio Marconi fue archivado sin agotar todas las lineas de investigacion. Hay testigos que nunca fueron citados y pruebas que no se analizaron. Esto representa una falla grave del sistema.',
    reactions: [
      { emoji: '\uD83D\uDC4D', label: 'Me gusta', count: 35 },
      { emoji: '\uD83D\uDE21', label: 'Enojo', count: 12 },
      { emoji: '\uD83D\uDE2E', label: 'Sorpresa', count: 8 },
    ],
    replies: [
      {
        id: 'r8',
        authorName: 'abogado_uy',
        createdAt: '2026-02-19',
        content: 'Excelente trabajo periodistico. Voy a revisar si es posible reabrir el caso.',
      },
      {
        id: 'r9',
        authorName: 'moderador_uy',
        createdAt: '2026-02-19',
        content: 'Este tema ha sido cerrado por decision del equipo de moderacion. La informacion fue derivada a las autoridades competentes.',
        isModerator: true,
      },
    ],
  },
  {
    id: '6',
    title: 'Aumento de robos en Pocitos',
    category: 'area',
    votes: 27,
    comments: 11,
    status: 'Activo',
    author: 'carlos_p',
    date: '2026-02-15',
    content:
      'En el ultimo mes se han reportado al menos 15 robos en la zona de Pocitos, principalmente entre las 22hs y las 2am. Los delincuentes operan en motos y apuntan a personas que caminan solas. Necesitamos mayor presencia policial y mejor iluminacion en las calles secundarias.',
    reactions: [
      { emoji: '\uD83D\uDC4D', label: 'Me gusta', count: 20 },
      { emoji: '\uD83D\uDE21', label: 'Enojo', count: 9 },
    ],
    replies: [
      {
        id: 'r10',
        authorName: 'vecino_pocitos',
        createdAt: '2026-02-16',
        content: 'A mi esposa le robaron la cartera la semana pasada en 26 de Marzo.',
      },
      {
        id: 'r11',
        authorName: 'usuario123',
        createdAt: '2026-02-17',
        content: 'Hay que hacer una denuncia colectiva para que tomen el tema en serio.',
      },
    ],
  },
  {
    id: '7',
    title: 'Necesidad de camaras de seguridad',
    category: 'otros',
    votes: 20,
    comments: 7,
    status: 'Activo',
    author: 'junta_local',
    date: '2026-02-10',
    content:
      'Desde la junta local proponemos la instalacion de camaras de seguridad en los principales cruces del barrio. Tenemos datos que demuestran que los barrios con videovigilancia han reducido los delitos en un 30%. Estamos buscando apoyo de la comunidad para presentar el proyecto al municipio.',
    reactions: [
      { emoji: '\uD83D\uDC4D', label: 'Me gusta', count: 15 },
      { emoji: '\u2764\uFE0F', label: 'Apoyo', count: 7 },
    ],
    replies: [
      {
        id: 'r12',
        authorName: 'maria_r',
        createdAt: '2026-02-11',
        content: 'Apoyo la iniciativa. Donde podemos firmar?',
      },
    ],
  },
]
