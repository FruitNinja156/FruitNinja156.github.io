// All site content lives here. Edit this file to update the site.
const BASE = new URL('.', document.currentScript.src).href;
window.SITE = {
  name: 'Firew Fireyhun',
  title: 'Senior IT & Cloud Infrastructure',
  location: 'Addis Ababa, Ethiopia',
  // kept in two parts so simple address-harvesting bots don't match it
  email: ['ffireyhun156', 'gmail.com'].join('@'),
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/firew-fireyhun-641407208/' },
    { label: 'GitHub', href: 'https://github.com/FruitNinja156' },
    { label: 'CV (PDF)', href: BASE + 'cv.pdf' }
  ],
  intro: 'I run IT infrastructure at Ethiopia’s capital markets regulator: identity, the data center, Microsoft 365, and the monitoring that keeps it all up. Before that I implemented systems for clients at V-Tech Solutions and did IT support at Safaricom Ethiopia.',

  // img: logo file in logos/; logo: a domain whose site icon is shown instead; mono: fallback initials
  jobs: [
    {
      company: 'Ethiopian Capital Market Authority', short: 'ECMA', mono: 'EC', logo: 'ecma.gov.et',
      place: 'Addis Ababa', from: '2024-02', to: null,
      roles: [
        { title: 'Senior IT Officer II', from: '2025-01', to: null },
        { title: 'Senior IT Officer I', from: '2024-02', to: '2025-01' }
      ],
      points: [
        'Led commissioning of the Authority’s data center at a co-located site, as project manager from planning to go-live.',
        'Built identity and access management on Active Directory Domain Services with high-availability domain controllers.',
        'Migrated the Office 365 tenant with Microsoft’s native tools and no data loss.',
        'Helped deploy the Multi-Asset Market Surveillance System with a security-first setup.',
        'Monitor uptime with Prometheus and Splunk, holding 99.99% for all applications; run vulnerability assessments and patching.'
      ]
    },
    {
      company: 'eHealth IT Service PLC (Orbit Health)', short: 'eHealth', mono: 'eH', img: 'logos/orbit-health.png', bleed: true,
      place: 'Remote', from: '2025-07', to: '2026-01',
      roles: [{ title: 'Microsoft 365 Implementation Lead', from: '2025-07', to: '2026-01' }],
      points: [
        'Led the end-to-end Microsoft 365 rollout across departments: Exchange Online, SharePoint, Teams and OneDrive.',
        'Automated workflows with Power Automate, Power Apps, Power BI and SharePoint.',
        'Ran stakeholder engagement, change management and user acceptance testing.',
        'Coordinated vendors and reported to senior leadership through to formal handover.'
      ]
    },
    {
      company: 'V-Tech Solutions', short: 'V-Tech', mono: 'VT', img: 'logos/vtech.png',
      place: 'Addis Ababa', from: '2023-04', to: '2024-01',
      roles: [{ title: 'Senior Technical Specialist & Implementation Lead', from: '2023-04', to: '2024-01' }],
      points: [
        'Built and maintained client IT systems: servers, networks, databases and applications.',
        'Implemented security tooling for clients: PAM, DAM, WAF, WAAP, next-gen firewalls, Azure Information Protection, IAM and MFA.',
        'Configured software and managed-service offers for prospective clients.'
      ]
    },
    {
      company: 'Safaricom Telecommunications Ethiopia', short: 'Safaricom', mono: 'SF', img: 'logos/safaricom.png',
      via: 'Outsourced through Gebeya Inc.',
      place: 'Addis Ababa', from: '2022-01', to: '2023-03',
      roles: [{ title: 'IT Support Specialist', from: '2022-01', to: '2023-03' }],
      points: [
        'Set up and deployed desktop devices for the call center.',
        'Worked with Cybersecurity on BitLocker rollout and Microsoft Intune device management.',
        'Led the team handling EKYC device drivers for distributors and staff.',
        'Managed Active Directory, ERP and VPN access for users.'
      ]
    }
  ],

  education: { school: 'Unity University', mono: 'UU', logo: 'uu.edu.et', degree: 'BSc, Computer Science', from: '2017-09', to: '2021-11' },

  certs: [
    // id: credential ID as shown on LinkedIn; url: the "Show credential" link. Both appear only once filled in.
    { name: 'Azure Fundamentals', issuer: 'Microsoft', mono: 'MS', logo: 'microsoft.com', id: 'F9C4E03522200521', url: 'https://learn.microsoft.com/api/credentials/share/en-us/FirewFireyhun-4410/F9C4E03522200521?sharingId' },
    { name: 'Certified Cloud Practitioner', issuer: 'AWS', mono: 'AWS', logo: 'aws.amazon.com', id: '78221b3f73eb4d758fe30f5212182b94', url: 'https://www.credly.com/badges/9ba47f1d-add3-4c0c-b40e-31f07af30ef9/public_url' }
  ],

  project: {
    name: 'BirrN', from: '2025', mono: 'Bn', img: 'logos/birrn.png',
    links: [
      { label: 'Telegram', icon: 'telegram', href: 'https://t.me/BirrN_Official' },
      { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/company/birrn/' }
    ],
    text: 'Hourly market information from the Ethiopian Securities Exchange, with automated daily and weekly summaries of gains and losses.'
  },

  skills: ['Microsoft 365', 'Azure', 'Active Directory', 'Power Platform', 'Prometheus', 'Splunk', 'Linux', 'PowerShell', 'SQL', 'Cybersecurity', 'Project management']
};

// Boxes in the infrastructure diagram, and where each was done.
// at: the company's "short" name from jobs above (or 'BirrN').
SITE.systems = [
  { id: 'devices', name: 'Users & devices', sub: 'Intune · BitLocker', where: [
    { at: 'Safaricom', what: 'Set up and deployed desktop devices for the call center, with BitLocker and Intune device management.' },
    { at: 'Safaricom', what: 'Led the team handling EKYC device drivers for distributors and staff.' }
  ]},
  { id: 'identity', name: 'Identity', sub: 'Active Directory · MFA', where: [
    { at: 'ECMA', what: 'Built IAM on Active Directory Domain Services with high-availability domain controllers.' },
    { at: 'V-Tech', what: 'Implemented public and private IAM and MFA services for clients.' },
    { at: 'Safaricom', what: 'Managed Active Directory, ERP and VPN access for users.' }
  ]},
  { id: 'm365', name: 'Microsoft 365', sub: 'Exchange · Teams · SharePoint', where: [
    { at: 'ECMA', what: 'Migrated the Office 365 tenant with Microsoft’s native tools and no data loss.' },
    { at: 'eHealth', what: 'Led the department-wide rollout, plus Power Automate, Power Apps and Power BI workflows.' },
    { at: 'Safaricom', what: 'Supported users after the Office 365 migration.' }
  ]},
  { id: 'hq', name: 'Headquarters', sub: 'Servers · switches · firewall', where: [
    { at: 'ECMA', what: 'Commissioned and run the servers, switches and firewalls at HQ.' },
    { at: 'V-Tech', what: 'Built and maintained client servers, networks, databases and applications.' }
  ]},
  { id: 'colo', name: 'Co-located DC', sub: 'Commissioned as PM', where: [
    { at: 'ECMA', what: 'Project-managed the data center commissioning at a co-located site, from planning to go-live.' }
  ]},
  { id: 'surv', name: 'Market surveillance', sub: 'Multi-asset system', where: [
    { at: 'ECMA', what: 'Helped deploy the Multi-Asset Market Surveillance System, the Authority\u2019s regulatory monitoring platform, with a security-first setup.' }
  ]},
  { id: 'mon', name: 'Monitoring', sub: 'Prometheus · Splunk · 99.99%', where: [
    { at: 'ECMA', what: 'Monitor every application with Prometheus and Splunk, holding 99.99% uptime.' },
    { at: 'ECMA', what: 'Run vulnerability assessments and patching.' }
  ]}
];

// Shared helpers
window.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
window.fmt = ym => {
  if (!ym) return 'Present';
  if (!ym.includes('-')) return ym; // year only
  const [y, m] = ym.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleString('en', { month: 'short', year: 'numeric' });
};
window.logo = (o, cls = 'logo') =>
  `<span class="${cls}${o.bleed ? ' bleed' : ''}" aria-hidden="true"><b>${esc(o.mono)}</b>${
    o.img ? `<img src="${esc(BASE + o.img)}" alt="" draggable="false">`
    : o.logo ? `<img src="https://www.google.com/s2/favicons?domain=${esc(o.logo)}&sz=128" alt="" draggable="false" referrerpolicy="no-referrer">` : ''}</span>`;
