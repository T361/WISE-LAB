export interface CohortStartup {
  id: string
  name: string
  founder: string
  cohort: string
  sector: string
  logo: string
  logoTone?: 'light' | 'dark'
  tagline?: string
  website?: string
  websiteLabel?: string
  paragraphs: string[]
}

const LOGO_BASE = '/WISE%20cohort1%20startup%20logos'

export const COHORT_1_STARTUPS: CohortStartup[] = [
  {
    id: 'aao-kahani-ghar',
    name: 'Aao Kahani Ghar',
    founder: 'Aisha Shaikh',
    cohort: 'Cohort 1',
    sector: 'EdTech & Media',
    logo: `${LOGO_BASE}/Aao_Kahani_Ghar.webp`,
    tagline: 'Original Urdu audio stories on Spotify and animated video stories on YouTube for children.',
    paragraphs: [
      'Aao Kahani Ghar creates original Urdu Audio and Video stories that inspire children to think, reflect and grow. Our stories are available on YouTube and Spotify, and our vision is to share them with children around the world through books, animation and creative learning resources.',
      "Aao Kahani Ghar is a Pakistani children's storytelling platform creating original Urdu audio and video stories. We are building a growing library of original intellectual property (IP), with a long-term vision of expanding into books, e-books, animation and creative learning resources for children around the world.",
      'Original Urdu audio stories on Spotify and animated video stories on YouTube for children.',
    ],
  },
  {
    id: 'cardana',
    name: 'Cardana',
    founder: 'Alishba Sajid',
    cohort: 'Cohort 1',
    sector: 'Sustainable Manufacturing',
    logo: `${LOGO_BASE}/Cardana.webp`,
    paragraphs: [
      'Cardana Pvt. Ltd. is a sustainable manufacturing venture transforming agricultural and kitchen waste into eco-friendly disposable and food-packaging products. Our flagship product line, Cardana Utensils, focuses on producing biodegradable plates, trays, containers, and other food-service solutions using bagasse and other plant-based waste materials, reducing dependence on plastic and conventional disposable products.',
      'Our idea is rooted in turning waste into value while creating a practical alternative for restaurants, cafés, caterers, food businesses, institutions, and environmentally conscious consumers. Unlike plastic disposables that can persist in the environment for years, Cardana’s products are designed to be more environmentally responsible and suitable for everyday food-service use.',
      'Cardana also aims to create local economic opportunities through sustainable manufacturing, with a particular focus on inclusive employment and women’s participation in the workforce. Currently, several stages of our production are carried out manually, and we are working toward acquiring machinery to increase production capacity, improve consistency, and reduce production costs. Our long-term vision is to build a scalable Pakistani sustainable-products brand that converts locally available waste into commercially viable products, supports a circular economy, and helps businesses transition toward more responsible packaging and food-service solutions.',
    ],
  },
  {
    id: 'qabil',
    name: 'Qabil',
    founder: 'Bushra Kashaf',
    cohort: 'Cohort 1',
    sector: 'Home Services Marketplace',
    logo: `${LOGO_BASE}/Qabil.webp`,
    paragraphs: [
      'Qabil is a digital marketplace connecting households with verified blue-collar workers for reliable home services. We solve a simple but common problem: finding a skilled, trustworthy worker without relying on word of mouth or uncertain pricing.',
      'Qabil makes booking easier through verified profiles, transparent rate cards, ratings, secure payments, and smart matching. At the same time, it helps workers move beyond “daily luck” by giving them consistent job opportunities, a digital professional profile, and fairer access to customers. In short, Qabil brings trust, transparency, and dignity to Pakistan’s informal home-services market.',
    ],
  },
  {
    id: 'momsa',
    name: 'Momsa',
    founder: 'Kishmala Islam',
    cohort: 'Cohort 1',
    sector: 'Nutrition & Baby Food',
    logo: `${LOGO_BASE}/Momsa.webp`,
    paragraphs: [
      "We are providing healthy baby food to mothers who need convenience. Our product is based on research (what suits a baby at young age/ what nutrients they need at young age/ allergy exposures). It's a great alternative for parents who are not using Cerelac as it contains sugar and it is on boycott list for many families.",
    ],
  },
  {
    id: 'ustadapp',
    name: 'UstadApp',
    founder: 'Sana Khalid',
    cohort: 'Cohort 1',
    sector: 'EdTech & AI',
    logo: `${LOGO_BASE}/UstadApp.webp`,
    tagline: 'Gamified Quran memorisation with AI-powered recitation correction.',
    paragraphs: [
      'UstadApp is a gamified Quran memorization and learning platform inspired by modern learning apps like Duolingo. The app helps users build consistency in Hifz and Quran learning through structured lessons, revision systems, pronunciation practice, and AI powered correction.',
      'UstadApp combines traditional Quran learning with gamification and AI driven guidance to create a more engaging and habit based learning experience. Unlike many existing Quran apps, our focus is not only on memorization but also on long term retention, consistency, and user motivation through interactive levels, revision cycles, streaks, and personalized learning journeys.',
    ],
  },
  {
    id: 'ecomuhafiz',
    name: 'EcoMuhafiz',
    founder: 'Aniqa Gulraiz',
    cohort: 'Cohort 1',
    sector: 'ClimateTech & Edge AI',
    logo: `${LOGO_BASE}/EcoMuhafiz.webp`,
    paragraphs: [
      "Forest monitoring in Pakistan is manual and reactive, so illegal logging is only discovered once the trees are gone. EcoMuhafiz makes forests visible in real time. What makes us unique is one device doing three jobs at once, threat detection, biodiversity monitoring, and carbon measurement, on local, on-device AI trained for Pakistani forests. Existing tools do one of these; we combine all three, and we're the first to do live biodiversity monitoring in Pakistan.",
    ],
  },
  {
    id: 'bayrish-naturals',
    name: 'Bayrish Naturals',
    founder: 'Ayesha Amir',
    cohort: 'Cohort 1',
    sector: 'Green Enterprise & Wellness',
    logo: `${LOGO_BASE}/Bayrish_Naturals.webp`,
    paragraphs: [
      'Bayrish Naturals is a women-led green enterprise based in Rowshan Village, District Ghizer, Gilgit-Baltistan. We transform locally available but underutilized mountain produce—including walnuts, wild almonds, apricot kernels and sweet almonds—into premium cold-pressed natural oils. Our future product range will include handmade soaps, beauty bars and other value-added products developed from oil-extraction by-products.',
      'The venture addresses two interconnected challenges: the underutilization of valuable local natural resources and the limited income-generating opportunities available to rural women and youth. Local communities often sell raw produce at low prices or leave it unused, while consumers across Pakistan struggle to find pure, traceable and responsibly produced natural oils.',
      'Bayrish Naturals offers a sustainable solution by sourcing raw materials locally, applying cold-press extraction methods to preserve their natural quality, and developing market-ready products rooted in Gilgit-Baltistan. Through quality certification, attractive packaging, digital marketing, e-commerce and a scalable supply network, we aim to reach health-conscious consumers across Pakistan. Our venture will empower rural women, create sustainable livelihoods, reduce resource wastage, encourage environmentally responsible production and showcase the natural richness of Gilgit-Baltistan in national markets.',
    ],
  },
  {
    id: 'parr',
    name: 'Parr',
    founder: 'Hamna Asif',
    cohort: 'Cohort 1',
    sector: 'FinTech & MSME SaaS',
    logo: `${LOGO_BASE}/Parr.webp`,
    logoTone: 'dark',
    paragraphs: [
      'Parr is a business management platform built for women running home-based and small businesses in Pakistan, including tailors, home bakers, mehndi artists, designers, and food entrepreneurs among others. Many of these businesses already operate digitally through WhatsApp and Instagram, but their actual business management still happens across notebooks, chat histories, spreadsheets, and memory. This makes it difficult to track orders, customer details, expenses, payments, inventory, and most importantly, whether the business is actually profitable.',
      "A user-first approach, Parr is built around the same principles, and in the exact manner a tailor would write a 'parchi' in their notebook; giving them all the benefits of digitalization, but with the familiarity associated with how they run their business. Users can manage orders and customers, record costs and payments, track outstanding balances, organize inventory and materials, and understand their margins without needing accounting or technical knowledge.",
      'Technology is central to Parr’s long-term vision. We are building toward WhatsApp integration, automated order and payment tracking, AI-led onboarding and AI-assisted business decision-making, and eventually integrations with forecasting, digital payments and banking. Rather than asking women to adapt to complex software built for larger companies, Parr uses technology to create infrastructure specifically around the way small, home-grown businesses work and grow.',
    ],
  },
  {
    id: 'phoneflip-pk',
    name: 'PhoneFlip.pk',
    founder: 'Sadaf Alam',
    cohort: 'Cohort 1',
    sector: 'ReCommerce & Marketplace',
    logo: `${LOGO_BASE}/PhoneFlip.webp`,
    logoTone: 'dark',
    paragraphs: [
      'Pakistan has a huge mobile phone market, but a large part of it still works offline. Thousands of mobile shops, wholesalers and repair technicians have little or no online presence. At the same time, buying and selling a used phone can be confusing because there is no clear way to know its fair market price. That is the problem PhoneFlip.PK is trying to solve.',
      'PhoneFlip.PK is a platform focused completely on the mobile phone industry. People can buy and sell used phones, while mobile businesses can get discovered online. Our bigger goal is to bring Pakistan’s fragmented mobile market online. We are working to digitize 18,400+ mobile shops and related businesses, including retailers, wholesalers and repair professionals.',
      'We are also building a used phone price discovery platform. Since we focus specifically on used phone data and prices, we want to help buyers understand what a phone is actually worth and help sellers make better pricing decisions. PhoneFlip.PK is not just trying to be another marketplace. We want to make Pakistan’s mobile phone market easier to access, more transparent and better connected by bringing consumers and thousands of offline businesses onto one digital platform.',
    ],
  },
  {
    id: 'caremindx',
    name: 'CareMindx',
    founder: 'Parveena Abbas',
    cohort: 'Cohort 1',
    sector: 'HealthTech & AI',
    logo: `${LOGO_BASE}/CareMindx.webp`,
    paragraphs: [
      'CareMindx is an AI-powered mental health platform designed to make psychological support more accessible, private, affordable, and stigma-free. Users create a secure profile, complete an AI-based mental health assessment, and receive a personalized wellness report with recommended next steps. They can then choose to continue with the 24/7 AI wellness assistant, engage in daily mood and wellness activities, or book an online appointment with a verified psychologist through chat, audio, or video. CareMindx also gives users the option to seek support anonymously, helping reduce the fear and stigma associated with mental healthcare.',
      'For psychologists, the platform provides a professional dashboard for registration, verification, appointment management, online consultations, client insights, and earnings. Our core innovation is a hybrid AI + Human care model, where AI supports early screening and continuous engagement while qualified psychologists provide professional care. Starting in Islamabad, CareMindX aims to expand across Pakistan and eventually into other emerging markets. Our future ecosystem includes CareMindX AI, CareMindX Sphere, WhatsApp AI support, and Voice AI, creating a complete digital mental wellness experience.',
    ],
  },
  {
    id: 'adal-flow',
    name: 'Adal Flow',
    founder: 'Zoya Khalid',
    cohort: 'Cohort 1',
    sector: 'LegalTech & Safety AI',
    logo: `${LOGO_BASE}/Adal_Flow.webp`,
    paragraphs: [
      "Adal-Flow is a free mobile app putting real legal power, safety, and economic opportunity directly in the hands of Pakistani women. No lawyer, no gatekeeper, no waiting for someone else to explain her rights to her. Right now, a woman signs a Nikkahnama without knowing what she just agreed to. She doesn't know her inheritance share, or how to claim it. If she's in danger, there's no single place she can check for a verified shelter or police station. If she's job-hunting, she has no way to tell a genuinely safe listing from a risky one. And if she has a business idea, she has nowhere to turn for the tools to actually build it.",
      'Adal-Flow closes every one of these gaps in her hand, not someone else\'s office. She asks a legal question in her own words and gets a plain-language answer grounded in real Pakistani law, not guesswork. She taps one button and her live location goes straight to someone she trusts. She browses jobs that have been machine-screened for red flags before she ever applies. And if she has an idea for a business, Adal-Flow walks her from "I don\'t know where to start" to a real venture with pricing, finance tracking, and a live Instagram presence, without needing to hire anyone or beg for help.',
      "This isn't a wrapper around a chatbot. It's real AI and machine learning: retrieval grounded legal search, geospatial safety infrastructure, trained classifiers screening job listings for exploitation, engineered specifically for a woman with no legal background, no spare income for consultants, and no patience left for being told to wait. Adal-Flow doesn't ask her to trust the system. It gives her the tools to act on her own.",
    ],
  },
  {
    id: 'career-compass-ai',
    name: 'Career Compass AI',
    founder: 'Fozia Andalibe',
    cohort: 'Cohort 1',
    sector: 'CareerTech & AI',
    logo: `${LOGO_BASE}/Career_Compass.webp`,
    paragraphs: [
      'Career Compass AI is a technology-enabled career intelligence platform designed to help students make informed decisions about education and careers. In Pakistan, many students choose academic programs and career paths based on family expectations, social trends, limited information, or incomplete guidance. This can lead to unsuitable degree choices, wasted educational investment, skills gaps, and poor employability.',
      'Career Compass AI addresses this gap through personalized digital career guidance. Users complete structured assessments covering interests, strengths, preferences, and skills, after which the platform generates suitable career options and personalized pathways. It will also connect career recommendations with relevant degree programs, universities, scholarships, skills, certifications, internships, and future employment opportunities. Rather than replacing human counselors, the platform makes quality career guidance more accessible, affordable, and scalable. The long-term vision is to build a career intelligence ecosystem that supports students from career discovery through education, skill development, internships, and employment, while providing educational institutions with data-driven tools to improve student outcomes.',
    ],
  },
  {
    id: 'foxy-audit',
    name: 'Foxy Audit',
    founder: 'Fatima Rahman',
    cohort: 'Cohort 1',
    sector: 'AI Security & Compliance',
    logo: `${LOGO_BASE}/Foxy_Audit.webp`,
    paragraphs: [
      'Foxy Audit is an AI Runtime Security Management and Auditing tool. Foxy works alongside an AI system and creates a unique digital fingerprint for every interaction on the company’s own system. The actual conversation never leaves their environment. Instead, Foxy receives only the proof and safe metadata, such as which policy was applied or whether sensitive data was detected. Each proof is connected to the previous one, creating a history where any hidden change becomes visible.',
      'But customers do not have to trust Foxy either. They can export their evidence and let an independent verification tool check it themselves. An auditor or regulator can verify that the evidence is genuine without ever seeing the original sensitive information. Foxy also uses an AI compliance judge to identify potential risks. When a situation is unclear, it can escalate it to a human reviewer rather than making the final decision itself. Foxy gives companies something traditional logging cannot: trusted AI accountability without creating another warehouse of sensitive data. We hold the proof. They keep the data.',
    ],
  },
  {
    id: 'orvex',
    name: 'Orvex',
    founder: 'Iqra Noor',
    cohort: 'Cohort 1',
    sector: 'Computer Vision & Security AI',
    logo: `${LOGO_BASE}/Orvex.webp`,
    logoTone: 'dark',
    tagline: 'Cameras see. Orvex understands.',
    paragraphs: [
      'Most CCTV footage is only watched after something goes wrong. Orvex changes that.',
      'Our AI follows people across cameras, spots critical events as they happen, and connects them into one clear story, helping security teams respond in seconds, not hours. Cameras see. Orvex understands.',
    ],
  },
]
