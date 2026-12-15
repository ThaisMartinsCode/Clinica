export type ServiceCategory =
  | 'Consulta Médica'
  | 'Especialidades Médicas'
  | 'Fisioterapia & Reabilitação'
  | 'Exames e Diagnósticos'
  | 'Planinho Fidelidade Itamed';

export const CLINIC_IMAGES = {
  heroCare: '/src/assets/images/fachada_itamed_68_1797335421247.jpg',
  familyPlan: '/src/assets/images/campaign_family_plan_1797251287685.jpg',
  diagnosticsCare: '/src/assets/images/campaign_diagnostics_care_1797251292119.jpg',
  physiotherapy: '/src/assets/images/physiotherapy_itamed_studio_1797249710324.jpg',
  reception: '/src/assets/images/reception_itamed_interior_1797249708434.jpg',
} as const;

export const NAV_LINKS = [
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Exames', href: '#exames' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Planinho', href: '#planinho' },
  { label: 'Localização', href: '#contato' },
] as const;

export const RESULTS_PORTAL = {
  formActionUrl: 'https://portal.worklabweb.com.br/resultados-on-line/024',
  directUrl: 'https://portal.worklabweb.com.br/resultados-on-line/024',
  note: 'Tenha em mãos seu documento de identidade e o comprovante do exame para retirada dos resultados.',
} as const;

export interface MedicalSpecialty {
  index: string;
  name: string;
  focus: string;
}

export const CONFIRMED_MEDICAL_SPECIALTIES: MedicalSpecialty[] = [
  {
    index: '01',
    name: 'Clínica Geral',
    focus:
      'Avalia sintomas do dia a dia, acompanha sua rotina preventiva, solicita exames e orienta encaminhamentos para especialistas quando necessário.',
  },
  {
    index: '02',
    name: 'Ortopedia',
    focus:
      'Cuida de dores, lesões e alterações em ossos, músculos, articulações, ligamentos e coluna, apoiando a recuperação dos movimentos.',
  },
  {
    index: '03',
    name: 'Endocrinologia',
    focus:
      'Acompanha o equilíbrio hormonal e o metabolismo, incluindo diabetes, alterações da tireoide, colesterol e controle metabólico.',
  },
  {
    index: '04',
    name: 'Gastroenterologia',
    focus:
      'Diagnostica e trata desconfortos e condições do sistema digestivo, como estômago, intestino, fígado, vesícula e refluxo.',
  },
  {
    index: '05',
    name: 'Proctologia',
    focus:
      'Atua na avaliação, prevenção e tratamento clínico de condições ligadas ao intestino grosso, reto e região anorretal.',
  },
  {
    index: '06',
    name: 'Dermatologia',
    focus:
      'Cuida da saúde da pele, cabelos e unhas, avaliando alergias, manchas, acne, infecções e prevenção dermatológica.',
  },
  {
    index: '07',
    name: 'Neurologia',
    focus:
      'Investiga e acompanha condições do sistema nervoso, como enxaquecas, dores de cabeça frequentes, tonturas, sono e memória.',
  },
  {
    index: '08',
    name: 'Ginecologia',
    focus:
      'Acompanha a saúde da mulher em todas as fases da vida, com exames preventivos, cuidado do ciclo menstrual, anticoncepção e climatério.',
  },
  {
    index: '09',
    name: 'Psiquiatria',
    focus:
      'Realiza avaliação médica e acompanhamento em saúde mental, cuidando de quadros como ansiedade, depressão, insônia e esgotamento.',
  },
];

export interface ExamCardItem {
  code: string;
  title: string;
  detail: string;
  scheduleNote?: string;
  requiresBooking: boolean;
  bookingOption?: string;
  bookingCategory?: ServiceCategory;
}

export const EXAMS_LIST: ExamCardItem[] = [
  {
    code: '01',
    title: 'Ultrassom',
    detail:
      'Transvaginal, Pélvica, Renal, Vias urinárias, Próstata, Ombro, Joelho, Abdome Total e Mamas.',
    scheduleNote: 'Com agendamento · 20% off no Planinho Fidelidade',
    requiresBooking: true,
    bookingOption: 'Ultrassom',
    bookingCategory: 'Exames e Diagnósticos',
  },
  {
    code: '02',
    title: 'RX Diversos',
    detail: 'Não é necessário agendamento.',
    scheduleNote: 'Segunda, Terça e Quinta · 10:30 às 12:00',
    requiresBooking: false,
  },
  {
    code: '03',
    title: 'Exames Laboratoriais',
    detail: 'Não é necessário agendamento.',
    scheduleNote: 'Segunda à Sexta · 08:00 às 11:00',
    requiresBooking: false,
  },
  {
    code: '04',
    title: 'Fisioterapia Motora',
    detail: 'Atendimento somente em adultos, voltado à recuperação funcional e dos movimentos.',
    scheduleNote: 'Com agendamento · Desconto no Planinho Fidelidade',
    requiresBooking: true,
    bookingOption: 'Fisioterapia Motora (Adultos)',
    bookingCategory: 'Fisioterapia & Reabilitação',
  },
];

export const FIDELITY_PLAN = {
  name: 'Planinho Fidelidade Itamed',
  priceValue: 40,
  priceFormatted: 'R$ 40,00',
  period: 'por mês',
  benefits: [
    {
      index: '01',
      title: 'Até 50% de desconto em consultas',
      detail: 'Desconto de até 50% nas consultas médicas realizadas na clínica.',
    },
    {
      index: '02',
      title: 'Até 4 dependentes sem custo adicional',
      detail: 'Inclusão familiar direta: apenas o titular paga a mensalidade.',
    },
    {
      index: '03',
      title: 'Até 50% em exames e 20% em ultrassom',
      detail: 'Válido para RX diversos, exames laboratoriais, fisioterapia motora, ultrassom e outros.',
    },
    {
      index: '04',
      title: 'Sem juros nas prestações em atraso',
      detail:
        'Para garantir os descontos concedidos pelo plano, é necessário manter os pagamentos em dia.',
    },
  ],
  examsSummary: [
    'Ultrassom (20% off)',
    'RX diversos',
    'Exames laboratoriais',
    'Fisioterapia motora',
    'Entre outros',
  ],
} as const;

export const CONTACT_INFO = {
  street: 'Rua Expedicionário Poitena, Nº 68',
  neighborhoodCity: 'Centro — Itanhaém / SP',
  cep: 'CEP: 11740-078',
  fullAddress: 'Rua Expedicionário Poitena, Nº 68 - Centro, Itanhaém - SP, CEP: 11740-078',
  mapQuery: 'Rua Expedicionário Poitena, 68 - Centro, Itanhaém - SP, 11740-078',
  hoursPrimary: 'Segunda à Sexta · 08:00 às 17:00',
  weeklyHours: [
    { day: 'Segunda-feira', hours: '08:00 às 17:00', closed: false },
    { day: 'Terça-feira', hours: '08:00 às 17:00', closed: false },
    { day: 'Quarta-feira', hours: '08:00 às 17:00', closed: false },
    { day: 'Quinta-feira', hours: '08:00 às 17:00', closed: false },
    { day: 'Sexta-feira', hours: '08:00 às 17:00', closed: false },
    { day: 'Sábado', hours: 'Fechado', closed: true },
    { day: 'Domingo', hours: 'Fechado', closed: true },
  ],
  phone: '(13) 3421-3131',
  whatsapp: '(13) 99708-4743',
  whatsappDigits: '5513997084743',
  whatsappNote: 'Somente mensagens',
  email: 'clinicaitamed@uol.com.br',
  instagramHandle: '@itamed_clinica',
  instagramUrl: 'https://www.instagram.com/itamed_clinica/',
} as const;

export const INSURANCE_PLANS = [
  'Amil',
  'BlueMed (Alvorecer)',
  'Fundação Cesp',
  'Sabesprev',
  'Santa Saúde (Santa Casa)',
  'Sul América',
] as const;

export const BOOKING_SPECIALTY_OPTIONS = [
  'Clínica Geral',
  'Dermatologia',
  'Endocrinologia',
  'Gastroenterologia',
  'Ginecologia',
  'Neurologia',
  'Ortopedia',
  'Proctologia',
  'Psiquiatria',
  'Fisioterapia Motora (Adultos)',
  'Ultrassom',
] as const;
