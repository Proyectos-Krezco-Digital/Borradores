import type { NavLink, Plan, Testimonial, FAQItem, DashboardNavLink, Transcription, Patient, Notification, User, Consultorio } from './types';
import { HomeIcon, UsersIcon, BuildingOfficeIcon } from './components/IconComponents';


// --- Landing Page Constants ---
export const NAV_LINKS: NavLink[] = [
  { name: '¿Cómo Funciona?', href: '#how-it-works' },
  { name: 'Beneficios', href: '#benefits' },
  { name: 'Precios', href: '#pricing' },
  { name: 'Testimonios', href: '#testimonials' },
  { name: 'FAQ', href: '#faq' },
];

export const PLANS: Plan[] = [
  {
    name: 'Esencial',
    price: 5,
    features: ['50 transcripciones/mes', 'Análisis SOAP básico', 'Soporte por email', '1 Consultorio o EPS'],
  },
  {
    name: 'Avanzado',
    price: 10,
    features: [
      '150 transcripciones/mes',
      'Análisis SOAP avanzado',
      'Acceso al Chat IA (limitado)',
      'Almacenamiento de audios (90 días)',
      'Soporte prioritario',
      '2 Consultorios o EPS'
    ],
    recommended: true,
  },
  {
    name: 'Premium',
    price: 15,
    features: [
        'Transcripciones ilimitadas',
        'Análisis SOAP completo',
        'Acceso total al Chat IA',
        'Almacenamiento permanente de audios',
        'Soporte dedicado 24/7',
        'Consultorios o EPS ilimitados'
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'MedScribe AI me devolvió la tranquilidad. Antes dedicaba horas a la documentación, ahora tengo tiempo para mi familia. ¡Es transformador!',
    author: 'Dra. Ana María Soto',
    title: 'Cardióloga',
    avatar: 'https://picsum.photos/100/100?random=1',
  },
  {
    quote: 'El asistente de Chat IA es increíble. Poder preguntar al historial del paciente y obtener respuestas instantáneas ha mejorado mis diagnósticos. ¡Un copiloto clínico real!',
    author: 'Dr. Juan Pablo Restrepo',
    title: 'Médico General',
    avatar: 'https://picsum.photos/100/100?random=2',
  },
  {
    quote: 'La interfaz es tan intuitiva que no necesité tutoriales. La velocidad y precisión de la transcripción son asombrosas. Lo recomiendo totalmente.',
    author: 'Dr. Carlos Vélez',
    title: 'Pediatra',
    avatar: 'https://picsum.photos/100/100?random=3',
  },
];

export const FAQS: FAQItem[] = [
    {
        question: '¿Cómo funciona la transcripción?',
        answer: 'Utilizamos la IA de vanguardia de Google Gemini para transcribir el audio de su consulta. No solo convierte voz a texto, sino que analiza y estructura la información en el formato médico universal SOAP (Subjetivo, Objetivo, Análisis, Plan), garantizando datos limpios y organizados.'
    },
    {
        question: '¿Es segura mi información médica y la de mis pacientes?',
        answer: 'Absolutamente. La seguridad es nuestra máxima prioridad. Implementamos Seguridad a Nivel de Fila (RLS) en nuestra base de datos PostgreSQL, lo que significa que solo usted tiene acceso a sus datos. Toda la información está encriptada en tránsito y en reposo.'
    },
    {
        question: '¿Puedo exportar mis datos?',
        answer: 'Sí. Creemos que usted debe tener control total sobre su información. Estamos trabajando en una función de exportación que le permitirá descargar todas sus notas y datos en formatos estándar. Esta funcionalidad estará disponible próximamente.'
    },
    {
        question: '¿Qué tan preciso es el asistente IA?',
        answer: 'Nuestro asistente, impulsado por Google Gemini, es altamente preciso en la transcripción y el análisis semántico. Además, su verdadero poder reside en la capacidad de dialogar con el historial completo del paciente, sintetizando información de múltiples consultas para ofrecerle resúmenes y respuestas coherentes.'
    },
    {
        question: '¿Cuál es el costo después de la prueba gratuita de 15 días?',
        answer: 'Después de su prueba gratuita, puede elegir uno de nuestros flexibles planes de suscripción mensual. Nuestros planes están diseñados para adaptarse a diferentes necesidades, desde el Plan Esencial hasta el Premium, con precios transparentes que puede consultar en nuestra sección de Precios.'
    },
    {
        question: '¿Cómo puedo contactar a soporte?',
        answer: 'Ofrecemos soporte a través de email en soporte@medscribe.ai y a través de nuestro chat en vivo en la plataforma. Los planes Avanzado y Premium cuentan con soporte prioritario para garantizar que sus dudas se resuelvan con la mayor celeridad posible.'
    }
];

// --- Dashboard Constants ---

export const DASHBOARD_NAV_LINKS: DashboardNavLink[] = [
    { name: 'Panel General', icon: HomeIcon },
    { name: 'Consultorio o EPS', icon: BuildingOfficeIcon },
    { name: 'Pacientes', icon: UsersIcon },
];

export const ALL_TRANSCRIPTIONS: Transcription[] = [
    { id: 'tx1', patientId: 'p1', patient: 'Roberto Carlos', date: '2024-07-22', status: 'Completado', avatar: 'https://picsum.photos/100/100?random=4' },
    { id: 'tx2', patientId: 'p2', patient: 'Maria Rodriguez', date: '2024-07-22', status: 'Completado', avatar: 'https://picsum.photos/100/100?random=5' },
    { id: 'tx3', patientId: 'p3', patient: 'Juan Pérez', date: '2024-07-21', status: 'Procesando', avatar: 'https://picsum.photos/100/100?random=6' },
    { id: 'tx4', patientId: 'p4', patient: 'Ana Gomez', date: '2024-07-20', status: 'Error', avatar: 'https://picsum.photos/100/100?random=7' },
    { id: 'tx5', patientId: 'p1', patient: 'Roberto Carlos', date: '2024-07-19', status: 'Completado', avatar: 'https://picsum.photos/100/100?random=8' },
    { id: 'tx6', patientId: 'p2', patient: 'Maria Rodriguez', date: '2024-07-18', status: 'Completado', avatar: 'https://picsum.photos/100/100?random=9' },
    { id: 'tx7', patientId: 'p1', patient: 'Roberto Carlos', date: '2024-07-17', status: 'Completado', avatar: 'https://picsum.photos/100/100?random=10' },
    { id: 'tx8', patientId: 'p5', patient: 'Luis Fernandez', date: '2024-07-16', status: 'Procesando', avatar: 'https://picsum.photos/100/100?random=11' },
];

export const PATIENTS: Patient[] = [
  { 
    id: 'p1', 
    name: 'Roberto Carlos', 
    lastVisit: '2024-07-22', 
    totalTranscriptions: 3, 
    avatar: 'https://picsum.photos/100/100?random=4', 
    email: 'roberto.c@example.com', 
    phone: '555-0101', 
    dob: '1985-05-15',
    documentNumber: '12345678A',
    eps: 'EPS SaludTotal',
    clinicalHistory: 'Paciente masculino de 39 años con historial de hipertensión arterial (HTA) diagnosticada en 2020, actualmente en tratamiento con Losartán 50mg/día. Refiere buena adherencia. Última consulta hace 3 meses con TA controlada (130/80 mmHg). Niega dolor torácico, disnea o palpitaciones. Antecedentes familiares de cardiopatía isquémica (padre falleció de IAM a los 60 años). No fuma, consumo ocasional de alcohol. Dieta moderada en sodio. Examen físico: TA 135/85 mmHg, FC 72 lpm. Resto sin particularidades.'
  },
  { 
    id: 'p2', 
    name: 'Maria Rodriguez', 
    lastVisit: '2024-07-22', 
    totalTranscriptions: 2, 
    avatar: 'https://picsum.photos/100/100?random=5', 
    email: 'maria.r@example.com', 
    phone: '555-0102', 
    dob: '1990-11-20',
    documentNumber: '87654321B',
    eps: 'EPS Sura',
    clinicalHistory: 'Paciente femenina de 33 años que consulta por cuadro de 2 semanas de evolución de astenia y fatiga. Refiere además aumento de la caída de cabello y sensación de frío constante. Niega fiebre. Ciclos menstruales regulares. Antecedentes: Tiroiditis de Hashimoto diagnosticada hace 5 años, en tratamiento con Levotiroxina 75mcg/día. Último perfil tiroideo hace 6 meses dentro de límites normales. Examen físico: Piel seca, facies abotagada. No se palpa bocio. Se solicita TSH, T4 libre para control.'
  },
  { 
    id: 'p3', 
    name: 'Juan Pérez', 
    lastVisit: '2024-07-21', 
    totalTranscriptions: 1, 
    avatar: 'https://picsum.photos/100/100?random=6', 
    email: 'juan.p@example.com', 
    phone: '555-0103', 
    dob: '1978-01-30',
    documentNumber: '11223344C',
    eps: 'Nueva EPS',
    clinicalHistory: 'Paciente de 46 años, diabético tipo 2 desde hace 10 años, en tratamiento con Metformina 850mg c/12hs. Consulta para control. Refiere polidipsia y poliuria ocasional. Adherencia irregular al tratamiento y dieta. Última HbA1c (hace 4 meses): 8.2%. Examen físico: IMC 31. Acantosis nigricans en cuello. Pulsos pedios presentes. Se refuerzan pautas de alarma y se solicita nueva HbA1c y fondo de ojo.' 
  },
  { 
    id: 'p4', 
    name: 'Ana Gomez', 
    lastVisit: '2024-07-20', 
    totalTranscriptions: 1, 
    avatar: 'https://picsum.photos/100/100?random=7', 
    email: 'ana.g@example.com', 
    phone: '555-0104', 
    dob: '1992-03-12',
    documentNumber: '44556677D',
    eps: 'EPS Sanitas',
    clinicalHistory: 'Paciente femenina de 32 años con antecedente de asma bronquial desde la infancia. Tratamiento actual con Salbutamol a demanda. Refiere aumento de la frecuencia de uso del inhalador en las últimas 3 semanas, con 4-5 usos por semana, incluyendo un despertar nocturno. Niega sibilancias en el momento de la consulta. Examen físico: Murmullo vesicular conservado, sin ruidos agregados. Se considera asma parcialmente controlada y se agrega Budesonida/Formoterol como terapia de mantenimiento.' 
  },
  { 
    id: 'p5', 
    name: 'Luis Fernandez', 
    lastVisit: '2024-07-19', 
    totalTranscriptions: 1, 
    avatar: 'https://picsum.photos/100/100?random=8', 
    email: 'luis.f@example.com', 
    phone: '555-0105', 
    dob: '1988-09-05',
    documentNumber: '99887766E',
    eps: 'Compensar',
    clinicalHistory: 'Paciente masculino de 35 años, sin antecedentes de jerarquía. Consulta por dolor lumbar de inicio súbito hace 48hs tras realizar un esfuerzo de levantamiento. El dolor es de características mecánicas, irradia a glúteo derecho, sin parestesias ni pérdida de fuerza. Maniobra de Lasègue negativa. Se diagnostica lumbalgia mecánica y se indica reposo relativo, AINEs y calor local.' 
  },
  { 
    id: 'p6', 
    name: 'Elena Castillo', 
    lastVisit: '2024-07-18', 
    totalTranscriptions: 0, 
    avatar: 'https://picsum.photos/100/100?random=9', 
    email: 'elena.c@example.com', 
    phone: '555-0106', 
    dob: '1995-07-25',
    documentNumber: '66554433F',
    eps: 'EPS Sura',
    clinicalHistory: 'Paciente femenina de 29 años, consulta por primera vez para control de salud. No refiere síntomas. Sin antecedentes patológicos personales ni familiares de relevancia. Estilo de vida activo, dieta balanceada. Se realiza examen físico completo sin hallazgos patológicos. Se solicitan laboratorios de rutina.' 
  },
];

export const CONSULTORIOS: Consultorio[] = [
    { id: 'c1', name: 'Clínica del Corazón', address: 'Av. Siempre Viva 123', phone: '555-1001', stats: { patients: 35, transcriptions: 89 } },
    { id: 'c2', name: 'Centro Médico General del Sur', address: 'Calle Falsa 456', phone: '555-1002', stats: { patients: 25, transcriptions: 54 } },
];


export const NOTIFICATIONS: Notification[] = [
    { id: 'n1', text: "La transcripción de 'Roberto Carlos' ha finalizado.", time: 'hace 5 minutos', read: false },
    { id: 'n2', text: "Nuevo paciente 'Elena Castillo' añadido.", time: 'hace 2 horas', read: false },
    { id: 'n3', text: "Error en la transcripción de 'Ana Gomez'.", time: 'hace 1 día', read: true },
];

export const CURRENT_USER: User = {
    name: 'Dra. Ana Soto',
    email: 'ana.soto@medscribe.ai',
    avatar: 'https://picsum.photos/seed/doctor/100/100',
    profession: 'Cardiología',
    plan: 'Avanzado',
};