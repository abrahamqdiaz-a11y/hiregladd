/**
 * Copy for the job seeker pages: /jobs/ (English) and /es/trabajos/ (Spanish).
 * Both languages share one shape, so a field added to one must be added to the other.
 *
 * Form option `value`s stay in English in both languages, so every submission
 * reads the same in Netlify no matter which page it came from. Only `label`s
 * are translated.
 */

export type Lang = "en" | "es";

type Option = { value: string; label: string };

export type JobsCopy = {
  lang: Lang;
  path: string;
  thanksPath: string;
  seo: { title: string; description: string };
  switchLang: { label: string; href: string; hrefLang: Lang };
  hero: { eyebrow: string; headline: string; subhead: string; points: string[]; cta: string };
  work: { heading: string; items: { icon: string; title: string; body: string }[] };
  steps: { heading: string; items: { title: string; body: string }[] };
  formIntro: { heading: string; body: string };
  /** Equal opportunity and fair chance statement, shown in small print below the form. */
  eeo: string;
  form: {
    name: string;
    phone: string;
    email: string;
    optional: string;
    required: string;
    area: string;
    areaHint: string;
    work: string;
    workOptions: Option[];
    experience: string;
    experienceOptions: Option[];
    shifts: string;
    shiftsHint: string;
    shiftOptions: { name: string; label: string }[];
    transport: string;
    transportOptions: Option[];
    language: string;
    languageOptions: Option[];
    notes: string;
    notesHint: string;
    choose: string;
    smsConsent: string;
    submit: string;
    sending: string;
    error: string;
    privacyNote: string;
    privacyLink: string;
  };
  faq: { heading: string; items: { q: string; a: string }[] };
  thanks: {
    seo: { title: string; description: string };
    heading: string;
    body: string[];
    back: string;
  };
  /** Shown on the contact page and in the header/footer to send job seekers here. */
  crossLink: string;
};

export const jobsEn: JobsCopy = {
  lang: "en",
  path: "/jobs/",
  thanksPath: "/jobs/thanks/",
  seo: {
    title: "Looking for work? Apply with HireGladd",
    description:
      "Apply once and we'll match you with local cleaning, roofing, HVAC, plumbing and electrical companies that are hiring. Free for job seekers. English and Spanish.",
  },
  switchLang: { label: "Leer en español", href: "/es/trabajos/", hrefLang: "es" },
  hero: {
    eyebrow: "For job seekers",
    headline: "Looking for work? Apply once.",
    subhead:
      "We help local cleaning and trade companies find good people. Tell us about yourself, and when a company near you is hiring for work that fits, we'll call or text you.",
    points: ["Free. You never pay us.", "No résumé needed", "English or Spanish"],
    cta: "Apply now",
  },
  work: {
    heading: "The kind of work we hire for",
    items: [
      {
        icon: "sparkle",
        title: "Cleaning",
        body: "Office and building cleaning, floor care, porters and team leads. Lots of evening, night and weekend shifts.",
      },
      {
        icon: "roof",
        title: "Roofing",
        body: "Roofers, laborers, helpers and crew leads. Experience helps, but some companies will train.",
      },
      {
        icon: "wrench",
        title: "HVAC, plumbing and electrical",
        body: "Techs, installers, apprentices and helpers.",
      },
      {
        icon: "clipboard",
        title: "Office",
        body: "Dispatchers, schedulers, receptionists and customer service for these same companies.",
      },
    ],
  },
  steps: {
    heading: "How it works",
    items: [
      { title: "Apply here.", body: "It takes about two minutes on your phone." },
      {
        title: "We call or text you.",
        body: "When a company near you is hiring for work that fits your schedule, we reach out to talk first.",
      },
      {
        title: "You meet the company.",
        body: "If it's a good fit, we set up an interview with them. The company makes the hiring decision and pays you directly.",
      },
    ],
  },
  formIntro: {
    heading: "Apply",
    body: "Fields marked with * are required.",
  },
  form: {
    name: "Your name",
    phone: "Phone",
    email: "Email",
    optional: "(optional)",
    required: "Required",
    area: "Zip code or city where you live",
    areaHint: "We use this to match you with jobs close to home.",
    work: "What kind of work do you want?",
    workOptions: [
      { value: "Cleaning / janitorial", label: "Cleaning / janitorial" },
      { value: "Floor care", label: "Floor care (strip, wax, carpets)" },
      { value: "Roofing", label: "Roofing" },
      { value: "HVAC, plumbing or electrical", label: "HVAC, plumbing or electrical" },
      { value: "Helper / laborer", label: "Helper or laborer" },
      { value: "Office", label: "Office (dispatch, front desk, customer service)" },
      { value: "Other", label: "Other" },
    ],
    experience: "How much experience do you have in that work?",
    experienceOptions: [
      { value: "None, ready to learn", label: "None yet, I'm ready to learn" },
      { value: "Less than 1 year", label: "Less than 1 year" },
      { value: "1–3 years", label: "1 to 3 years" },
      { value: "3+ years", label: "More than 3 years" },
    ],
    shifts: "When can you work?",
    shiftsHint: "Check all that apply.",
    shiftOptions: [
      { name: "shift-days", label: "Weekdays, daytime" },
      { name: "shift-evenings", label: "Evenings" },
      { name: "shift-overnight", label: "Overnight" },
      { name: "shift-weekends", label: "Weekends" },
    ],
    transport: "How would you get to work?",
    transportOptions: [
      { value: "Own vehicle", label: "I have my own car or truck" },
      { value: "Public transit", label: "Bus or train" },
      { value: "Ride from someone", label: "A ride from someone" },
      { value: "Not sure", label: "Not sure yet" },
    ],
    language: "Which languages do you speak?",
    languageOptions: [
      { value: "English", label: "English" },
      { value: "Spanish", label: "Spanish" },
      { value: "English and Spanish", label: "English and Spanish" },
      { value: "Other", label: "Other" },
    ],
    notes: "Anything else we should know?",
    notesHint: "For example: certifications, a driver's license, or the hours you can't work.",
    choose: "Choose one",
    smsConsent:
      "HireGladd can text me about jobs at this number. Message and data rates may apply. Reply STOP to opt out at any time.",
    submit: "Send my application",
    sending: "Sending…",
    error: "Something went wrong and your application wasn't sent. Please try again.",
    privacyNote: "We share your details only with companies hiring for work that fits you. See our",
    privacyLink: "privacy policy",
  },
  eeo:
    "HireGladd screens and refers candidates to the companies we work with, and those companies make the hiring decisions. We are committed to equal opportunity, and we consider and refer candidates without regard to race, color, religion, sex (including pregnancy), sexual orientation, gender identity or expression, national origin, age, disability (including a history of disability or perceived disability), genetic information, veteran or military status, or any other status protected by law. We will consider qualified applicants with criminal histories in a manner consistent with applicable fair chance laws.",
  faq: {
    heading: "Questions",
    items: [
      { q: "Do I have to pay anything?", a: "No. Never. The companies pay us. You never do." },
      {
        q: "Is HireGladd the employer?",
        a: "No. We help companies find people. If you're hired, you work for that company, and they pay you directly.",
      },
      {
        q: "Do I need a résumé?",
        a: "No. Just fill out the form. If you have one, you can bring it to the interview.",
      },
      {
        q: "Can I apply in Spanish?",
        a: "Yes. You can apply on our Spanish page, and we'll talk with you in Spanish.",
      },
      {
        q: "When will I hear from you?",
        a: "When a company near you is hiring for work that fits your schedule. That can be soon or it can take a while, depending on your area. We keep your application on file, so you don't need to apply again.",
      },
      {
        q: "Will there be a background check?",
        a: "Some companies run one before they hire. They'll tell you, and ask your permission, before they do.",
      },
    ],
  },
  thanks: {
    seo: { title: "Application received", description: "Thanks for applying with HireGladd." },
    heading: "Thanks. We got your application.",
    body: [
      "When a company near you is hiring for work that fits, we'll call or text you from the number you gave us.",
      "You don't need to apply again. If your phone number or schedule changes, just send a new application.",
    ],
    back: "Back to the homepage",
  },
  crossLink: "Looking for work?",
};

export const jobsEs: JobsCopy = {
  lang: "es",
  path: "/es/trabajos/",
  thanksPath: "/es/trabajos/gracias/",
  seo: {
    title: "¿Busca trabajo? Aplique con HireGladd",
    description:
      "Aplique una vez y lo conectamos con empresas locales de limpieza, techos, HVAC, plomería y electricidad que están contratando. Gratis para quien busca trabajo. En español e inglés.",
  },
  switchLang: { label: "Read in English", href: "/jobs/", hrefLang: "en" },
  hero: {
    eyebrow: "Para quien busca trabajo",
    headline: "¿Busca trabajo? Aplique una sola vez.",
    subhead:
      "Ayudamos a empresas locales de limpieza y oficios a encontrar buena gente. Cuéntenos sobre usted y, cuando una empresa cerca de usted esté contratando para un trabajo que le quede bien, lo llamamos o le mandamos un mensaje de texto.",
    points: ["Gratis. Nunca nos paga nada.", "No necesita currículum", "En español o inglés"],
    cta: "Aplique ahora",
  },
  work: {
    heading: "El tipo de trabajo que ofrecemos",
    items: [
      {
        icon: "sparkle",
        title: "Limpieza",
        body: "Limpieza de oficinas y edificios, cuidado de pisos, porteros y líderes de equipo. Muchos turnos de tarde, noche y fin de semana.",
      },
      {
        icon: "roof",
        title: "Techos",
        body: "Techeros, ayudantes, trabajadores generales y líderes de cuadrilla. La experiencia ayuda, pero algunas empresas entrenan.",
      },
      {
        icon: "wrench",
        title: "HVAC, plomería y electricidad",
        body: "Técnicos, instaladores, aprendices y ayudantes.",
      },
      {
        icon: "clipboard",
        title: "Oficina",
        body: "Despachadores, programadores de citas, recepcionistas y servicio al cliente para estas mismas empresas.",
      },
    ],
  },
  steps: {
    heading: "Cómo funciona",
    items: [
      { title: "Aplique aquí.", body: "Toma unos dos minutos desde su teléfono." },
      {
        title: "Lo llamamos o le escribimos.",
        body: "Cuando una empresa cerca de usted contrate para un trabajo que encaje con su horario, nos comunicamos primero para hablar con usted.",
      },
      {
        title: "Conoce a la empresa.",
        body: "Si es un buen trabajo para usted, le programamos una entrevista. La empresa decide a quién contrata y le paga a usted directamente.",
      },
    ],
  },
  formIntro: {
    heading: "Aplicar",
    body: "Los campos marcados con * son obligatorios.",
  },
  form: {
    name: "Su nombre",
    phone: "Teléfono",
    email: "Correo electrónico",
    optional: "(opcional)",
    required: "Obligatorio",
    area: "Código postal o ciudad donde vive",
    areaHint: "Lo usamos para encontrarle trabajos cerca de su casa.",
    work: "¿Qué tipo de trabajo busca?",
    workOptions: [
      { value: "Cleaning / janitorial", label: "Limpieza / conserjería" },
      { value: "Floor care", label: "Cuidado de pisos (decapar, encerar, alfombras)" },
      { value: "Roofing", label: "Techos" },
      { value: "HVAC, plumbing or electrical", label: "HVAC, plomería o electricidad" },
      { value: "Helper / laborer", label: "Ayudante o trabajador general" },
      { value: "Office", label: "Oficina (despacho, recepción, servicio al cliente)" },
      { value: "Other", label: "Otro" },
    ],
    experience: "¿Cuánta experiencia tiene en ese trabajo?",
    experienceOptions: [
      { value: "None, ready to learn", label: "Ninguna todavía, quiero aprender" },
      { value: "Less than 1 year", label: "Menos de 1 año" },
      { value: "1–3 years", label: "De 1 a 3 años" },
      { value: "3+ years", label: "Más de 3 años" },
    ],
    shifts: "¿Cuándo puede trabajar?",
    shiftsHint: "Marque todas las que apliquen.",
    shiftOptions: [
      { name: "shift-days", label: "Entre semana, de día" },
      { name: "shift-evenings", label: "Por la tarde" },
      { name: "shift-overnight", label: "De noche (madrugada)" },
      { name: "shift-weekends", label: "Fines de semana" },
    ],
    transport: "¿Cómo llegaría al trabajo?",
    transportOptions: [
      { value: "Own vehicle", label: "Tengo carro o camioneta propia" },
      { value: "Public transit", label: "Autobús o tren" },
      { value: "Ride from someone", label: "Alguien me lleva" },
      { value: "Not sure", label: "Todavía no sé" },
    ],
    language: "¿Qué idiomas habla?",
    languageOptions: [
      { value: "Spanish", label: "Español" },
      { value: "English", label: "Inglés" },
      { value: "English and Spanish", label: "Español e inglés" },
      { value: "Other", label: "Otro" },
    ],
    notes: "¿Algo más que debamos saber?",
    notesHint: "Por ejemplo: certificaciones, licencia de manejo o las horas en que no puede trabajar.",
    choose: "Elija una opción",
    smsConsent:
      "HireGladd puede enviarme mensajes de texto sobre trabajos a este número. Pueden aplicarse cargos por mensajes y datos. Responda STOP para dejar de recibirlos en cualquier momento.",
    submit: "Enviar mi solicitud",
    sending: "Enviando…",
    error: "Algo salió mal y su solicitud no se envió. Por favor, intente de nuevo.",
    privacyNote: "Solo compartimos sus datos con empresas que contratan para trabajos que le quedan bien. Vea nuestra",
    privacyLink: "política de privacidad (en inglés)",
  },
  eeo:
    "HireGladd evalúa y recomienda candidatos a las empresas con las que trabajamos, y esas empresas toman las decisiones de contratación. Estamos comprometidos con la igualdad de oportunidades y consideramos y recomendamos candidatos sin importar su raza, color, religión, sexo (incluido el embarazo), orientación sexual, identidad o expresión de género, origen nacional, edad, discapacidad (incluido un historial de discapacidad o una discapacidad percibida), información genética, condición de veterano o militar, o cualquier otra condición protegida por la ley. Consideraremos a solicitantes calificados con antecedentes penales de acuerdo con las leyes de oportunidad justa aplicables.",
  faq: {
    heading: "Preguntas",
    items: [
      { q: "¿Tengo que pagar algo?", a: "No. Nunca. Las empresas nos pagan a nosotros. Usted nunca paga." },
      {
        q: "¿HireGladd es el empleador?",
        a: "No. Ayudamos a las empresas a encontrar gente. Si lo contratan, usted trabaja para esa empresa y ella le paga directamente.",
      },
      {
        q: "¿Necesito un currículum?",
        a: "No. Solo llene el formulario. Si tiene uno, puede llevarlo a la entrevista.",
      },
      {
        q: "¿Me van a hablar en español?",
        a: "Sí. Hablamos con usted en español desde la primera llamada.",
      },
      {
        q: "¿Cuándo me van a contactar?",
        a: "Cuando una empresa cerca de usted contrate para un trabajo que encaje con su horario. Puede ser pronto o puede tardar, según su zona. Guardamos su solicitud, así que no necesita aplicar otra vez.",
      },
      {
        q: "¿Van a revisar mis antecedentes?",
        a: "Algunas empresas lo hacen antes de contratar. Ellas le avisan y le piden permiso antes de hacerlo.",
      },
    ],
  },
  thanks: {
    seo: { title: "Solicitud recibida", description: "Gracias por aplicar con HireGladd." },
    heading: "Gracias. Recibimos su solicitud.",
    body: [
      "Cuando una empresa cerca de usted esté contratando para un trabajo que le quede bien, lo llamamos o le escribimos al número que nos dio.",
      "No necesita aplicar otra vez. Si cambia su número de teléfono o su horario, solo envíe una nueva solicitud.",
    ],
    back: "Volver a la página principal",
  },
  crossLink: "¿Busca trabajo?",
};

export const jobs: Record<Lang, JobsCopy> = { en: jobsEn, es: jobsEs };
