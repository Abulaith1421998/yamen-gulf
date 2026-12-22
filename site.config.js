// NEXORA — the one file to edit with real business data. Then run: npm run build
// Empty value = the site shows a clearly marked placeholder. Never enter anything unverified.
module.exports = {
  siteUrl: '',          // e.g. 'https://www.your-domain.de' (enables canonical URLs + sitemap)
  businessName: '',     // registered business name
  street: '',           // street and number
  postalCode: '',
  city: '',             // also used in German page titles for local search
  phone: '',            // e.g. '+49 30 1234567'
  whatsapp: '',         // digits with country code, e.g. '4915112345678'
  email: '',
  // opening hours, e.g. [['mon-fri','09:00–18:00'],['sat','10:00–14:00'],['sun','closed']]
  hours: [],
  googleMapsQuery: '',  // address or place name as Google Maps should search it
  formEndpoint: '',     // optional POST endpoint; empty = form opens the visitor's e-mail app
  social: { facebook: '', instagram: '', tiktok: '' },

  // Switch on ONLY what is really offered at the counter
  providers: { westernunion: true, ria: true, moneygram: true },
  currencyExchange: false,
  // e.g. [{ de:['Titel','Text'], en:['Title','Text'], ar:['العنوان','النص'] }]
  additionalServices: [],
  // real team photos: [{ image:'team-anna.webp', name:'', role:{de:'',en:'',ar:''} }] (files in public/assets/img)
  team: [],

  // Legal notice (Impressum) — fill in with verified data only
  legal: {
    legalForm: '', representative: '', register: '', vatId: '',
    supervisoryAuthority: '', agentRegistration: '', responsibleForContent: '',
    hostingProvider: ''
  }
};
