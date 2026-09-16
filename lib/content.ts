export const COMPANY = {
  name: "Sentinel Security Solutions",
  tagline: "Armed Response & Security for Johannesburg",
  phone: "011 234 5600",
  emergency: "0800 SENTINEL",
  email: "info@sentinelsecurity.co.za",
  address: "12 Steel Road, Bedfordview, Johannesburg, 2007",
  hours: "24 hours, 7 days a week, 365 days a year",
  psira: "PSIRA Reg. No. 1234567",
  founded: "2008",
  url: "https://sentinel-security.vercel.app",
  whatsapp: "https://wa.me/27112345600?text=Hi%20Sentinel%2C%20I%27d%20like%20to%20enquire%20about%20armed%20response%20for%20my%20property.",
  quoteUrl: "#contact",
  codelab: "https://codelabone.co.za/industries/security",
};

export const STATS = [
  { value: "3.2", unit: "min", label: "Average armed response time" },
  { value: "4 800+", unit: "", label: "Protected properties" },
  { value: "16", unit: "yr", label: "Operating in Johannesburg" },
  { value: "280", unit: "", label: "Armed officers on patrol" },
];

export const SERVICES = [
  {
    id: "armed-response",
    icon: "shield",
    title: "Armed Response",
    description: "Rapid-deployment armed officers dispatched to your property the moment an alarm triggers. Our average response time across Johannesburg is under 4 minutes.",
    features: ["24/7 armed dispatch", "Grade B armed officers", "Verified alarm response", "Direct radio communication", "Post-event reporting"],
  },
  {
    id: "cctv-monitoring",
    icon: "camera",
    title: "CCTV Monitoring",
    description: "Round-the-clock remote monitoring of your CCTV cameras from our purpose-built control room. Suspicious activity is flagged in real time and officers are dispatched immediately.",
    features: ["24/7 control room", "AI-assisted threat detection", "Instant alert dispatch", "Monthly footage review", "Cloud backup included"],
  },
  {
    id: "guarding",
    icon: "users",
    title: "On-Site Guarding",
    description: "Trained, uniformed security officers stationed at your premises around the clock. Ideal for residential estates, commercial complexes, and industrial facilities.",
    features: ["PSIRA-certified guards", "Shift supervisor oversight", "Access control management", "Daily incident logs", "Background-verified personnel"],
  },
  {
    id: "electric-fencing",
    icon: "zap",
    title: "Electric Fencing & Alarms",
    description: "Supply, installation and maintenance of electric perimeter fencing, alarm systems, and intercom infrastructure — all monitored by our control room.",
    features: ["Energizer installation", "Intruder alarm systems", "Intercom & access gates", "Regular maintenance", "Full insurance compliance"],
  },
  {
    id: "investigations",
    icon: "search",
    title: "Private Investigations",
    description: "Discreet investigations for individuals and businesses: theft, fraud, infidelity, employee misconduct, and asset recovery. Licensed under the PSIRA Private Investigator category.",
    features: ["Licensed investigators", "Surveillance operations", "Evidence compilation", "Court-admissible reports", "Full confidentiality"],
  },
  {
    id: "vip-protection",
    icon: "user-check",
    title: "VIP Close Protection",
    description: "Executive and VIP protection for individuals requiring personal security. Suitable for high-net-worth individuals, visiting executives, and high-risk personal situations.",
    features: ["Close protection officers", "Route advance planning", "Armoured vehicle coordination", "Event security detail", "International cover available"],
  },
];

export const COVERAGE_ZONES = [
  { name: "Bedfordview & Edenvale", status: "active" },
  { name: "Sandton & Morningside", status: "active" },
  { name: "Randburg & Northcliff", status: "active" },
  { name: "Fourways & Dainfern", status: "active" },
  { name: "Midrand & Halfway House", status: "active" },
  { name: "Boksburg & Benoni", status: "active" },
  { name: "Roodepoort & Florida", status: "active" },
  { name: "Germiston & Alberton", status: "active" },
  { name: "Pretoria South", status: "expanding" },
  { name: "Johannesburg CBD", status: "commercial" },
];

export const PLANS = [
  {
    name: "Residential Basic",
    price: "R599",
    period: "/month",
    description: "For homeowners wanting reliable armed response coverage.",
    features: [
      "Armed response on alarm trigger",
      "Panic button (2 remotes)",
      "24/7 control room monitoring",
      "Monthly account statement",
      "1 free site inspection per year",
    ],
    cta: "Get started",
    highlight: false,
  },
  {
    name: "Residential Premium",
    price: "R899",
    period: "/month",
    description: "Full-coverage protection for peace of mind at home.",
    features: [
      "Everything in Basic",
      "CCTV remote monitoring (up to 4 cameras)",
      "Rapid-response vehicle dedicated to your zone",
      "WhatsApp incident updates",
      "Free alarm panel installation",
      "Annual electric fence test",
    ],
    cta: "Most popular",
    highlight: true,
  },
  {
    name: "Commercial",
    price: "Custom",
    period: "quote",
    description: "Tailored security solutions for businesses of all sizes.",
    features: [
      "On-site guarding (shift-based)",
      "Unlimited CCTV cameras monitored",
      "Access control integration",
      "Dedicated account manager",
      "Monthly security audit",
      "SLA-guaranteed response times",
    ],
    cta: "Request a quote",
    highlight: false,
  },
];

export const TESTIMONIALS = [
  {
    name: "Gert van der Berg",
    role: "Property owner",
    area: "Bedfordview",
    content: "We had an attempted break-in at 2am. Sentinel had an armed officer at our gate in just under three minutes. The response was professional, thorough, and genuinely reassuring. We would not use anyone else.",
    rating: 5,
  },
  {
    name: "Nomvula Dlamini",
    role: "Estate manager",
    area: "Fourways",
    content: "Managing 340 units means security is my biggest operational concern. Sentinel's guarding team is disciplined, punctual, and their daily reports make my job significantly easier. Reliable in the real sense of the word.",
    rating: 5,
  },
  {
    name: "Marco Ferreira",
    role: "Business owner",
    area: "Germiston",
    content: "After two break-ins with our previous provider, we switched to Sentinel. Eighteen months later, zero incidents. Their CCTV monitoring team flagged a suspicious vehicle before anything happened. That proactive approach is exactly what we were looking for.",
    rating: 5,
  },
];

export const FAQS = [
  {
    q: "How quickly do your officers respond to an alarm?",
    a: "Our average armed response time across our Johannesburg coverage areas is 3.2 minutes. In high-priority zones such as Bedfordview and Sandton, we routinely achieve sub-3-minute response. Response times are recorded and shared in your monthly account report.",
  },
  {
    q: "Are your officers licensed and trained?",
    a: "All Sentinel armed response officers hold current PSIRA Grade B or higher certification, have completed accredited training in firearms handling and first aid, and undergo background checks before employment. Our guarding staff are PSIRA Grade C certified as a minimum.",
  },
  {
    q: "What happens if my alarm goes off accidentally?",
    a: "We make contact with you immediately via phone or WhatsApp before dispatching — unless the account is flagged for silent response. False alarms in the first three months of a new installation are reviewed at no charge. Repeat false alarms from a faulty system are flagged and we can arrange a service visit.",
  },
  {
    q: "Do I need to own my own alarm system?",
    a: "No. We can supply and install a complete intruder alarm system, electric fence, and panic buttons as part of your package. Existing third-party alarm systems are fully supported provided they meet minimum specification.",
  },
  {
    q: "How do I cancel or change my package?",
    a: "Residential contracts run month-to-month with 30 days' written notice to cancel. Commercial contracts are individually negotiated. There are no penalties for upgrading your package at any time.",
  },
  {
    q: "Can I get monitoring for multiple properties?",
    a: "Yes. Multi-property accounts are available for landlords, property managers, and businesses with multiple sites. We offer consolidated billing and a single point of contact across all properties.",
  },
];

export const PROCESS = [
  {
    step: 1,
    title: "Free site assessment",
    body: "A senior Sentinel officer visits your property to assess vulnerabilities, existing equipment, and the right level of coverage. No obligation, no sales pressure.",
  },
  {
    step: 2,
    title: "Tailored proposal",
    body: "We put together a written proposal within 24 hours, covering what we recommend, what it costs, and exactly what you get. No hidden fees, no surprises.",
  },
  {
    step: 3,
    title: "Activation within 48 hours",
    body: "Once you confirm, we install any required equipment and activate your monitoring and response coverage within 48 hours. You are protected from day one.",
  },
];

export const CREDENTIALS = [
  { name: "PSIRA Registered", detail: "Grade A security business" },
  { name: "SAIDSA Member", detail: "SA Intruder Detection Services Assoc." },
  { name: "ISO 9001:2015", detail: "Quality management certified" },
  { name: "First Aid Certified", detail: "All armed officers, Level 1" },
];
