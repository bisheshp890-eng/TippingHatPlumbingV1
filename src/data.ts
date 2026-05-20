import { Service, Review, FAQItem } from './types';

export const BUSINESS_INFO = {
  name: 'Tipping Hat Plumbing, Heating & Electric',
  rating: 4.7,
  reviewCount: 6967,
  phone: '(303) 222-4289',
  phoneNumeric: '3032224289',
  address: '1395 S Platte River Dr, Denver, CO 80223',
  locationDetails: 'Located in: Granite Imports - Denver',
  hours: 'Mon - Sat: 7:00 AM - 6:00 PM | Sun: Emergency Dispatch Only',
  drainGuarantee: 'We guarantee to clear out your clogged drain... or you don\'t pay a dime!',
};

export const SERVICES: Service[] = [
  {
    id: 'drain-clearing',
    name: 'Drain Clearing & Cleaning',
    category: 'plumbing',
    description: 'Slow or fully clogged drains? We clear them fast using state-of-the-art camera inspection and high-powered drain snakes. Plus, our famous $0 No-Pay guarantee is active!',
    features: [
      'No-Pay Guarantee if clog is not cleared',
      'Full video sewer & drain inspections',
      'Hydro-jetting for stubborn grease & roots',
      'Safe, eco-friendly enzymatic treatments',
    ],
    startingPrice: '$99',
  },
  {
    id: 'water-heater',
    name: 'Water Heater Installation & Repair',
    category: 'plumbing',
    description: 'Expert repairs for standard tanks and tankless water heaters. Enjoy hot water today with our rapid same-day installation and transparent pricing structure.',
    features: [
      'Same-day service available',
      'Tankless & hybrid system specializations',
      'Upfront flat-rate pricing',
      '6-year to 12-year warranty options',
    ],
    startingPrice: '$1,250',
  },
  {
    id: 'furnace-install',
    name: 'Furnace Repair & Installation',
    category: 'heating',
    description: 'Keep your Denver home warm through the freezing winters. We service and install gas furnaces, oil furnaces, boilers, and radiant heat systems.',
    features: [
      'NATE-certified heating technicians',
      'Emergency 24-hour heating diagnostics',
      'Energy-efficient furnace upgrades',
      'Complete home heating distribution tune-up',
    ],
    startingPrice: '$3,800',
  },
  {
    id: 'ac-install',
    name: 'Air Conditioning Repair & AC Install',
    category: 'ac',
    description: 'Cool comfort throughout the Colorado hot summers. We replace 20+ year old systems with energy-efficient air conditioners or heat pumps.',
    features: [
      'High-efficiency cooling systems',
      'Emergency AC repairs on all brands',
      'Ductless mini-split systems',
      'Smart thermostat alignments',
    ],
    startingPrice: '$4,200',
  },
  {
    id: 'heat-pumps',
    name: 'Heat Pump Systems & Hybrid HVAC',
    category: 'heating',
    description: 'The modern way to heat and cool your home. Heat pumps extract thermal energy from the outdoor air to keep you comfortable efficiently year-round.',
    features: [
      'Federal tax credits up to $2,000 off',
      'Dual-fuel (hybrid) heat pump furnaces',
      'Low carbon emission home upgrades',
      'Extremely quiet and uniform airflow',
    ],
    startingPrice: '$5,500',
  },
  {
    id: 'electrical-service',
    name: 'Electrical Diagnostics & Panel Upgrades',
    category: 'electric',
    description: 'Flickering lights, tripping breakers, or ready for an EV charger? Our licensed electricians guarantee safe, modern visual panels and stable voltage.',
    features: [
      'Main panel upgrades (100A to 200A+)',
      'EV home charger installs (Level 2)',
      'Code compliance inspections',
      'Whole-house surge protective units',
    ],
    startingPrice: '$150',
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Liza Fryberger',
    role: 'Local Guide',
    rating: 5,
    text: 'When i bought my home in 2023, I knew there were some ... imperfections. No AC, and a 30 year old furnace. I hemmed and hawed over replacing the furnace and adding AC, and this year started getting quotes. Tipping Hat was my final quote... Dan and the team made such a positive impression. They took the time to explain everything.',
    response: "Thank you, Liza, for your wonderful review! We're glad to hear that Dan and the team made such a positive impression and provided you with great service. Your satisfaction is our priority, and it’s fantastic to know you found the perfect solution for your home. We appreciate your support!",
    source: 'Google Review',
    time: '2 months ago',
    avatar: 'LF',
    tags: ['AC Installation', 'Furnace Replacement'],
  },
  {
    id: 'rev-2',
    author: 'Barbara Flores',
    role: 'Local Guide',
    rating: 5,
    text: 'I am extremely happy with the service we received from Tipping Hat Plumbing! Josh G , Corbin and the rest of the team were very professional, polite and friendly! Once they figured out our main issue, they did not pressure me into making a hasty decision. They explained every step clearly before replacing our main sewer line.',
    response: 'Hi Barbara, thank you so much for the 5 stars! We’re thrilled to hear that Josh G., Corbin, and the rest of our crew made you feel supported through the whole process—from diagnosing the issue, explaining every step, to replacing the main sewer line!',
    source: 'Google Review',
    time: '4 months ago',
    avatar: 'BF',
    tags: ['Sewer Replacement', 'Plumbing Diagnostics'],
  },
  {
    id: 'rev-3',
    author: 'Marrha Cotter',
    role: 'Local Guide',
    rating: 4,
    text: 'This hole crew from top to bottom did a wonderful job. Very nice group of people always keeping you in the loop. And clean and well organized. The reason for the 4 stars is the price. But it was done well and fast.',
    response: 'Hi Marrha, thanks for sharing your experience! We’re really glad our crew kept things clean, organized, and communicative for you—we aim for that every time. We hear you on price; we strive to balance quality, speed, and premium value.',
    source: 'Google Review',
    time: '4 months ago',
    avatar: 'MC',
    tags: ['Organized Crew', 'Fast Service'],
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How does your "no clear, no pay" drain guarantee work?',
    answer: 'It represents our absolute confidence in our work. If we come out to clear a standard clogged drain (with accessible cleanouts) and are unable to restore functional flow, you pay $0. No diagnostic fee, no call-out payment. We either clear it or it\'s completely free!',
    category: 'plumbing',
  },
  {
    id: 'faq-2',
    question: 'How often should I service my furnace and AC system in Denver?',
    answer: 'With Colorado\'s extreme swings from snowy winters to hot summers, we recommend annual heating inspections every fall and cooling maintenance every spring. Regular tuning prevents catastrophic middle-of-the-night failures and keeps energy bills low.',
    category: 'comfort',
  },
  {
    id: 'faq-3',
    question: 'Are your technicians licensed and background checked?',
    answer: 'Absolutely. Every plumber, heater tech, and electrician wearing the Tipping Hat uniform is fully licensed, insured, and has undergone thorough background screenings and drug tests. We only dispatch people we would comfortably trust in our own homes.',
  },
  {
    id: 'faq-4',
    question: 'Do you offer financing options for larger system replacements?',
    answer: 'Yes! We understand that a furnace, AC, or main sewer line replacement can be an unexpected cost. We offer customizable financing plans with low monthly payments, including 0% interest terms for qualified credit profiles.',
    category: 'billing',
  },
];

export const ESTIMATE_OPTIONS = {
  services: [
    { name: 'Standard Drain Cleaning', basePrice: 99, category: 'plumbing' },
    { name: 'Water Heater Repair', basePrice: 250, category: 'plumbing' },
    { name: 'New Water Heater Install', basePrice: 1400, category: 'plumbing' },
    { name: 'Furnace Repair/Tune-up', basePrice: 120, category: 'heating' },
    { name: 'New Furnace Installation', basePrice: 3800, category: 'heating' },
    { name: 'AC Repair / Diagnostics', basePrice: 150, category: 'ac' },
    { name: 'New Central AC Install', basePrice: 4200, category: 'ac' },
    { name: 'Electrical Panel Upgrade', basePrice: 2400, category: 'electric' },
    { name: 'Sewer Line Diagnostics', basePrice: 175, category: 'plumbing' },
    { name: 'General Diagnostic Visit', basePrice: 79, category: 'other' },
  ],
  complexityFactors: [
    { label: 'Standard Home Service', multiplier: 1.0 },
    { label: 'Express/Emergency Service', multiplier: 1.25 },
    { label: 'After-Hours or Weekend Dispatch', multiplier: 1.4 },
  ],
};
