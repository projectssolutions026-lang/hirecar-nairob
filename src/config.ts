const phoneIntl = '254706855633';

/** Opens WhatsApp with the message already typed. Works on any host, no server needed. */
export const waUrl = (message: string) => `https://wa.me/${phoneIntl}?text=${encodeURIComponent(message)}`;

export const site = {
  name: 'HireCar Nairobi',
  persona: 'Njeri',
  phoneIntl,
  tagline: 'Vetted Nairobi car hire, quoted on WhatsApp',
  domain: 'https://hirecarnairobi.co.ke',
  waLink: waUrl("Hello Njeri, I'd like a car hire quote."),
  usdRate: 129,
  partners: [],
  partnerDisclosure: 'Vehicles are supplied by independent, vetted car-hire operators in Kenya.',
  contactEmail: '',
  retentionMonths: 24,
  bookingRefPrefix: 'HCN',
  analytics: { enabled: false, measurementId: '' }
} as const;
