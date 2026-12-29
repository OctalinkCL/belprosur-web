// Textos del sitio. {industria} y {producto} se reemplazan al mostrar el texto.
export const copy = {
  seo: {
    title: 'BelproSur | Productos de limpieza por industria',
    description: 'Productos de limpieza y químicos industriales para tu rubro, desde Santiago hasta Punta Arenas. Elige tu industria y cotiza por WhatsApp.',
  },
  topbar: {
    text: 'Atendemos desde Santiago hasta Punta Arenas',
    link: 'Escríbenos',
  },
  cta: 'Cotizar por WhatsApp',
  hero: {
    chip: 'Limpieza industrial',
    title: 'Productos de limpieza para tu industria',
    text: 'Químicos, papeles y accesorios para empresas e instituciones, desde Santiago hasta Punta Arenas. Cuéntanos qué necesitas y cotiza por WhatsApp.',
    secondary: 'Ver industrias',
    formTitle: 'Cuéntanos qué necesitas',
    formBadge: 'Por WhatsApp',
  },
  sectors: 'Productos para distintos rubros del centro y sur de Chile',
  about: {
    chip: 'Quiénes somos',
    title: 'Llevamos los productos de limpieza Belpro a empresas e instituciones del centro y sur de Chile',
    facts: [
      { label: 'Trayectoria', value: '2015', text: 'Desde ese año entregamos soluciones químicas a nuestros clientes.' },
      { label: 'Industrias', value: '7', text: 'Organizamos los productos por rubro para que encuentres lo que buscas.' },
      { label: 'Cobertura', value: 'Santiago a Punta Arenas', text: 'Atendemos desde Santiago hasta Punta Arenas.' },
    ],
  },
  industries: {
    chip: 'Industrias',
    title: 'Encuentra productos según tu industria',
    cta: 'Ver productos',
  },
  how: {
    chip: 'Cómo comprar',
    title: 'Cotiza en tres pasos',
    text: 'Sin carrito ni registro: nos escribes, te cotizamos y coordinamos contigo.',
    steps: [
      { title: 'Elige tu industria', text: 'Revisa los productos de ejemplo para tu rubro.' },
      { title: 'Cotiza por WhatsApp', text: 'Dinos qué producto buscas, la cantidad y tu ciudad.' },
      { title: 'Coordina la entrega', text: 'Si te sirve la cotización, acordamos contigo los detalles.' },
    ],
  },
  products: {
    chip: 'Productos',
    title: 'Mira qué puedes cotizar para tu rubro',
    text: 'Estos son ejemplos por industria. Filtra por la tuya y consúltanos por formatos y disponibilidad.',
    all: 'Todas',
    badge: 'Ejemplo',
    cta: 'Cotizar',
  },
  lines: {
    chip: 'Líneas Belpro',
    title: 'Tres líneas para la limpieza de cada día',
    items: [
      {
        name: 'Químicos',
        text: 'Productos para pisos, equipos, baños, vehículos y lavandería.',
        examples: ['Desengrasantes', 'Limpiadores generales', 'Desinfectantes para baño', 'Productos de lavandería'],
      },
      {
        name: 'Papeles',
        text: 'Papeles para baños, cocinas, comedores, talleres y oficinas.',
        examples: ['Toallas de papel', 'Papel higiénico', 'Bobinas industriales', 'Servilletas'],
      },
      {
        name: 'Accesorios',
        text: 'Implementos que complementan las tareas de aseo.',
        examples: ['Guantes de trabajo', 'Paños de limpieza', 'Escobillones'],
      },
    ],
  },
  faq: {
    chip: 'Preguntas frecuentes',
    title: 'Lo que conviene saber antes de cotizar',
    text: '¿Te queda otra duda? Escríbenos por WhatsApp.',
    items: [
      {
        q: '¿Cómo cotizo?',
        a: 'Escríbenos por WhatsApp desde cualquier botón del sitio o completa el formulario. Indica tu industria, los productos que buscas, la cantidad y tu ciudad para preparar la cotización.',
      },
      {
        q: '¿Qué zonas atienden?',
        a: 'Atendemos desde Santiago hasta Punta Arenas. Dinos en qué ciudad o comuna estás y confirmamos contigo la entrega.',
      },
      {
        q: '¿Con qué industrias trabajan?',
        a: 'Organizamos los productos para pesca, forestal, alimentos, transporte, educación, hotelería y gastronomía, y talleres y metalmecánica. Si tu rubro es otro, escríbenos igual y vemos qué productos te pueden servir.',
      },
      {
        q: '¿En qué formatos vienen los productos?',
        a: 'Los formatos generales de los químicos Belpro son de 1, 5, 20 y 220 litros. No todos los productos vienen en todos los formatos, así que confirmamos la disponibilidad al cotizar.',
      },
      {
        q: '¿Qué relación tienen con Belpro?',
        a: 'BelproSur es la operación regional de Belpro. Desde 2015 entregamos soluciones químicas a nuestros clientes, de Santiago a Punta Arenas.',
      },
      {
        q: '¿Y si no encuentro el producto que busco?',
        a: 'Lo que ves en el sitio son ejemplos. Cuéntanos por WhatsApp qué necesitas limpiar o qué producto usas hoy, y revisamos si tenemos una alternativa.',
      },
    ],
  },
  final: {
    title: 'Cuéntanos qué necesitas limpiar',
    text: 'Escríbenos con tu industria, los productos que buscas y tu ciudad. Seguimos la cotización por WhatsApp.',
  },
  footer: {
    text: 'Productos de limpieza y químicos industriales, desde Santiago hasta Punta Arenas.',
  },
  industryPage: {
    chip: 'Industria: {industria}',
    productsChip: 'Productos de ejemplo',
    productsTitle: 'Productos que puedes cotizar para tu rubro',
    othersTitle: 'Mira también otras industrias',
    finalTitle: '¿Buscas otro producto para tu rubro?',
    finalText: 'Cuéntanos qué necesitas, en qué cantidad y en qué ciudad estás. Revisamos contigo las opciones.',
  },
  whatsapp: {
    general: 'Hola, BelproSur. Quiero cotizar productos de limpieza.',
    industry: 'Hola, BelproSur. Quiero cotizar productos de limpieza. Mi rubro: {industria}.',
    product: 'Hola, BelproSur. Quiero cotizar este producto: {producto}. Mi rubro: {industria}.',
    form: 'Hola, BelproSur. Quiero cotizar productos de limpieza. Estos son mis datos:',
  },
};

export type IndustrySlug = 'pesquera' | 'forestal' | 'alimentaria' | 'transporte' | 'educacion' | 'hoteleria' | 'talleres';

export const industries: {
  slug: IndustrySlug;
  name: string;
  short: string;
  card: string;
  title: string;
  text: string;
  seoTitle: string;
  seoDescription: string;
  alt: string;
}[] = [
  {
    slug: 'pesquera',
    name: 'Pesquera',
    short: 'Pesquera',
    card: 'Para grasa, olores y residuos orgánicos en plantas pesqueras.',
    title: 'Productos de limpieza para la industria pesquera',
    text: 'Grasa en los pisos, olores y residuos orgánicos son parte del trabajo diario. Cotiza productos para el aseo de tu planta.',
    seoTitle: 'Limpieza para la industria pesquera | BelproSur',
    seoDescription: 'Desengrasantes, bacterias y enzimas, desodorantes y guantes para plantas pesqueras, de Santiago a Punta Arenas. Cotiza por WhatsApp.',
    alt: 'Persona limpiando un piso con implementos de aseo',
  },
  {
    slug: 'forestal',
    name: 'Forestal',
    short: 'Forestal',
    card: 'Para grasa en maquinaria, talleres e instalaciones de faena.',
    title: 'Productos de limpieza para la industria forestal',
    text: 'La grasa y la suciedad de la faena llegan a equipos, talleres y oficinas. Cotiza productos para el aseo y la mantención de tu operación.',
    seoTitle: 'Limpieza para la industria forestal | BelproSur',
    seoDescription: 'Desengrasantes, limpiadores, guantes y bobinas para la industria forestal, de Santiago a Punta Arenas. Cotiza por WhatsApp.',
    alt: 'Persona con guantes y productos de aseo',
  },
  {
    slug: 'alimentaria',
    name: 'Industria alimentaria',
    short: 'Alimentaria',
    card: 'Para áreas de proceso, lavado de manos y derrames.',
    title: 'Productos de limpieza para la industria alimentaria',
    text: 'El aseo acompaña cada turno de producción. Cotiza limpiadores, jabón de manos y papeles para tu planta y tu equipo.',
    seoTitle: 'Limpieza para la industria alimentaria | BelproSur',
    seoDescription: 'Limpiadores, jabón de manos, toallas de papel y bobinas para plantas de alimentos, de Santiago a Punta Arenas. Cotiza por WhatsApp.',
    alt: 'Persona limpiando una superficie con un paño',
  },
  {
    slug: 'transporte',
    name: 'Transporte',
    short: 'Transporte',
    card: 'Para lavar vehículos y mantener limpias cabinas y terminales.',
    title: 'Productos de limpieza para transporte',
    text: 'Entre un viaje y otro, tus vehículos necesitan aseo por dentro y por fuera. Cotiza productos para carrocerías, cabinas, tapices y terminales.',
    seoTitle: 'Limpieza para transporte y flotas | BelproSur',
    seoDescription: 'Productos para lavar vehículos y limpiar cabinas, tapices y terminales, de Santiago a Punta Arenas. Cotiza por WhatsApp.',
    alt: 'Persona limpiando con guantes y un paño',
  },
  {
    slug: 'educacion',
    name: 'Educación',
    short: 'Educación',
    card: 'Para salas, pasillos y baños de uso diario.',
    title: 'Productos de limpieza para establecimientos educacionales',
    text: 'Salas, pasillos y baños se usan todo el día. Cotiza en un solo mensaje los químicos, jabones y papeles de tu establecimiento.',
    seoTitle: 'Limpieza para colegios y educación | BelproSur',
    seoDescription: 'Limpiadores, desinfectantes para baño, jabón y papel higiénico para establecimientos educacionales, de Santiago a Punta Arenas. Cotiza por WhatsApp.',
    alt: 'Persona limpiando un espacio interior',
  },
  {
    slug: 'hoteleria',
    name: 'Hotelería y gastronomía',
    short: 'Hotelería',
    card: 'Para habitaciones, baños, lavandería y servicio de mesa.',
    title: 'Productos de limpieza para hotelería y gastronomía',
    text: 'Tus huéspedes y clientes notan la limpieza. Cotiza productos para lavandería, habitaciones, baños y comedor.',
    seoTitle: 'Limpieza para hoteles y restaurantes | BelproSur',
    seoDescription: 'Productos de lavandería, limpiadores de alfombras, desinfectantes para baño y servilletas para hoteles y restaurantes. Cotiza por WhatsApp.',
    alt: 'Persona limpiando una habitación',
  },
  {
    slug: 'talleres',
    name: 'Talleres y metalmecánica',
    short: 'Talleres',
    card: 'Para mecanizado, superficies metálicas, piezas y pisos.',
    title: 'Productos para talleres y metalmecánica',
    text: 'Grasa, metal y piezas exigen productos distintos a los del aseo común. Cotiza fluidos de corte, desengrasantes y bobinas para tu taller.',
    seoTitle: 'Productos para talleres y metalmecánica | BelproSur',
    seoDescription: 'Fluido de corte, ácido para metales, desengrasantes y bobinas para talleres, de Santiago a Punta Arenas. Cotiza por WhatsApp.',
    alt: 'Persona limpiando con productos de aseo',
  },
];

export const products: {
  id: string;
  name: string;
  category: 'Químicos' | 'Higiene' | 'Papeles' | 'Accesorios';
  uses: Partial<Record<IndustrySlug, string>>;
}[] = [
  {
    id: 'desengrasante-industrial',
    name: 'Desengrasante industrial',
    category: 'Químicos',
    uses: { pesquera: 'Para la grasa en pisos y equipos', talleres: 'Para la grasa en piezas y pisos', forestal: 'Para la grasa en maquinaria y pisos' },
  },
  {
    id: 'bacterias-y-enzimas',
    name: 'Bacterias y enzimas',
    category: 'Químicos',
    uses: { pesquera: 'Apoyo al manejo de residuos orgánicos' },
  },
  {
    id: 'desodorante-ambiental',
    name: 'Desodorante ambiental',
    category: 'Químicos',
    uses: { pesquera: 'Para los olores en áreas comunes', transporte: 'Para los olores en cabinas' },
  },
  {
    id: 'guantes-de-trabajo',
    name: 'Guantes de trabajo',
    category: 'Accesorios',
    uses: { pesquera: 'Protección en tareas de aseo', forestal: 'Protección en aseo y mantención' },
  },
  {
    id: 'limpiador-industria-alimenticia',
    name: 'Limpiador para industria alimenticia',
    category: 'Químicos',
    uses: { alimentaria: 'Para el aseo de áreas de proceso' },
  },
  {
    id: 'jabon-de-manos',
    name: 'Jabón de manos',
    category: 'Higiene',
    uses: { alimentaria: 'Para el lavado de manos del personal', educacion: 'Para el lavado de manos en baños' },
  },
  {
    id: 'toallas-de-papel',
    name: 'Toallas de papel',
    category: 'Papeles',
    uses: { alimentaria: 'Para el secado de manos' },
  },
  {
    id: 'bobina-industrial',
    name: 'Bobina industrial',
    category: 'Papeles',
    uses: { alimentaria: 'Para la limpieza de derrames', talleres: 'Para limpiar manos y piezas', forestal: 'Para limpiar manos y herramientas' },
  },
  {
    id: 'limpiador-para-transporte',
    name: 'Limpiador para transporte',
    category: 'Químicos',
    uses: { transporte: 'Para el lavado de vehículos' },
  },
  {
    id: 'limpiador-general',
    name: 'Limpiador general',
    category: 'Químicos',
    uses: { transporte: 'Para cabinas y terminales', educacion: 'Para salas y pasillos', forestal: 'Para oficinas y áreas comunes' },
  },
  {
    id: 'limpiador-de-alfombras',
    name: 'Limpiador de alfombras',
    category: 'Químicos',
    uses: { transporte: 'Para alfombras y tapices', hoteleria: 'Para habitaciones y pasillos' },
  },
  {
    id: 'desinfectante-para-bano',
    name: 'Desinfectante para baño',
    category: 'Químicos',
    uses: { educacion: 'Para el aseo de baños', hoteleria: 'Para los baños de huéspedes' },
  },
  {
    id: 'papel-higienico-institucional',
    name: 'Papel higiénico institucional',
    category: 'Papeles',
    uses: { educacion: 'Para baños de alto uso' },
  },
  {
    id: 'productos-de-lavanderia',
    name: 'Productos de lavandería',
    category: 'Químicos',
    uses: { hoteleria: 'Para sábanas, toallas y mantelería' },
  },
  {
    id: 'servilletas',
    name: 'Servilletas',
    category: 'Papeles',
    uses: { hoteleria: 'Para el servicio de mesa' },
  },
  {
    id: 'fluido-de-corte',
    name: 'Fluido de corte',
    category: 'Químicos',
    uses: { talleres: 'Para el mecanizado de metales' },
  },
  {
    id: 'acido-para-metales',
    name: 'Ácido para metales',
    category: 'Químicos',
    uses: { talleres: 'Para el tratamiento de superficies metálicas' },
  },
];
