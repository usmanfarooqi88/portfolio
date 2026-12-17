import type { CaseStudyBlock } from '../caseStudyBlocks'

export const rakPropertiesBlocks: CaseStudyBlock[] = [
  // ── Scope + Platform (supplement to hero Role + Timeline) ─────────────────
  {
    type: 'metrics',
    id: 'rak-meta',
    items: [
      { metric: 'Scope', value: '4 flows, 63 screens' },
      { metric: 'Platform', value: 'iOS app' },
    ],
  },

  {
    type: 'image',
    id: 'rak-hero-phones',
    src: '/images/case-studies/rak-properties/hero.webp',
    alt: 'RAK Properties app redesign — five screens: onboarding welcome, guest home, resident dashboard, landlord overview, and AI assistant',
    width: 'full',
    imgWidth: 1200,
    imgHeight: 342,
    loading: 'eager',
    zoom: true,
  },

  // ── 01 · THE STARTING POINT ───────────────────────────────────────────────
  {
    type: 'heading',
    id: 'rak-01-heading',
    label: '01 · The starting point',
    content: 'The old file had screens, but no system',
  },
  {
    type: 'text',
    id: 'rak-01-intro',
    size: 'md',
    content:
      'Before designing anything, I audited the existing Figma file. These numbers come straight from that audit.',
  },
  {
    type: 'metrics',
    id: 'rak-01-audit',
    items: [
      { metric: 'Text styles', value: '0' },
      { metric: 'Text layers with no style', value: '579' },
      { metric: 'Font families', value: '4' },
      { metric: 'Sign-in screens that were flat images', value: '3' },
    ],
  },

  // ── 02 · THE APPROACH ──────────────────────────────────────────────────────
  {
    type: 'heading',
    id: 'rak-02-heading',
    label: '02 · The approach',
    content: 'From scattered screens to one connected app',
  },
  {
    type: 'text',
    id: 'rak-02-intro',
    size: 'md',
    content: 'The redesign kept what worked in the brand and rebuilt everything underneath it.',
  },
  {
    type: 'before-after',
    id: 'rak-02-comparison',
    before: {
      label: 'Old file',
      items: [
        'Each flow lived on a different page of the file',
        'No text styles, so every screen drifted a little',
        'Main button colour did not match the logo terracotta',
        'Sign-in screens saved as flat images',
      ],
    },
    after: {
      label: 'Redesign',
      items: [
        'Four journeys: onboarding, guest, resident and landlord',
        'One themed design system, with the brand colour matched to the logo',
        'Prices use the official Dirham symbol through one component',
        '63 editable screens, all linked in one prototype',
      ],
    },
  },


  // ── 03 · THE SYSTEM ───────────────────────────────────────────────────────
  {
    type: 'heading',
    id: 'rak-03-heading',
    label: '03 · The system',
    content: 'A design system themed to the RAK brand',
  },
  {
    type: 'text',
    id: 'rak-03-intro',
    size: 'md',
    content:
      'I took my own design system, re-themed it with RAK colours and fonts taken from rakproperties.ae, and added the pieces a property app needs.',
  },
  {
    type: 'color-swatches',
    id: 'rak-03-swatches',
    items: [
      { name: 'Navy', hex: '#051C2C' },
      { name: 'Terracotta', hex: '#A4634C' },
      { name: 'Sage', hex: '#BEC8BE' },
      { name: 'Light', hex: '#F2F6FA' },
      { name: 'White', hex: '#FFFFFF' },
    ],
  },
  {
    type: 'features',
    id: 'rak-03-type',
    items: [
      {
        name: 'Black Mango SemiBold',
        description:
          'Large headings only. Loses legibility at small sizes.',
      },
      {
        name: 'Ping LCG',
        description:
          'Everything else: body, labels, buttons, prices. Buttons and tabs are uppercase with tracking to match the website.',
      },
    ],
  },
  {
    type: 'heading',
    id: 'rak-03-rules-heading',
    level: 3,
    content: 'Rules I set',
  },
  {
    type: 'features',
    id: 'rak-03-rules',
    items: [
      {
        name: 'Dirham symbol, never AED',
        description:
          'Every price uses one Price component with the official Dirham glyph.',
      },
      {
        name: 'Tokens, not hex codes',
        description:
          'Colours, spacing and radius come from variables with light and dark modes.',
      },
      {
        name: 'Pill controls',
        description:
          'Buttons and chips follow the rounded shape used on the website.',
      },
      {
        name: 'Standard status colours',
        description:
          'Green, amber and red stay familiar so meaning is never guessed.',
      },
    ],
  },

  // ── 04 · COMPONENTS ───────────────────────────────────────────────────────
  {
    type: 'heading',
    id: 'rak-04-heading',
    label: '04 · Components',
    content: 'Built once, reused on every screen',
  },
  {
    type: 'text',
    id: 'rak-04-intro',
    size: 'md',
    content:
      'These are live components taken straight from the screens. One change in the library updates every flow.',
  },
  {
    type: 'features',
    id: 'rak-04-components',
    items: [
      {
        name: 'Project card',
        description: 'Dark navy card for a development with name, type and price.',
      },
      {
        name: 'Filter chips',
        description: 'All / Villas / Apartments / Townhouses / Off-plan.',
      },
      {
        name: 'Approval card',
        description: 'Title, priority, cost and Reject / Approve actions in one surface.',
      },
      {
        name: 'Unit card',
        description: 'Community, unit, bedrooms, bathrooms, area and price.',
      },
      {
        name: 'Status and price',
        description: 'Overdue badge with amount and a Pay now call to action.',
      },
      {
        name: 'List row',
        description: 'Request title, ID and status in a compact scannable row.',
      },
      {
        name: 'Quick actions',
        description: 'New request, Visitor pass, Amenities, Access card.',
      },
      {
        name: 'Fact tiles',
        description: 'Handover, unit types and payment plan in a horizontal strip.',
      },
    ],
  },

  {
    type: 'image',
    id: 'rak-04-components-board',
    src: '/images/case-studies/rak-properties/sec05-components.webp',
    alt: 'Component library for the RAK Properties app — project cards, filter chips, approval cards, unit cards, status badges, list rows, quick actions, and fact tiles',
    width: 'full',
    imgWidth: 900,
    imgHeight: 574,
    zoom: true,
  },

  // ── 05 · THE FLOWS ────────────────────────────────────────────────────────
  {
    type: 'heading',
    id: 'rak-05-heading',
    label: '05 · The flows',
    content: 'Four journeys, one app',
  },
  {
    type: 'text',
    id: 'rak-05-intro',
    size: 'md',
    content:
      "Each person who opens the app has a different job to do. The app asks who you are once, then shows only what matters to you.",
  },
  {
    type: 'steps',
    id: 'rak-05-flows',
    items: [
      {
        label: 'Onboarding',
        detail:
          'Sign in or create an account, then pick your space: resident, landlord, or just looking.',
      },
      {
        label: 'Guest',
        detail:
          'Browse projects and units, save favourites, filter by type and book a viewing without an account.',
      },
      {
        label: 'Resident',
        detail:
          'Pay service charges, raise maintenance requests, book amenities and get community updates.',
      },
      {
        label: 'Landlord',
        detail:
          'Approve tenant requests, track units and leases, see income and expenses in one place.',
      },
    ],
  },

  {
    type: 'image',
    id: 'rak-05-flow-onboarding',
    src: '/images/case-studies/rak-properties/flow1-onboarding.webp',
    alt: 'RAK Properties onboarding screen — welcome screen with Sign In and Explore as Guest',
    width: 'inset',
    imgWidth: 220,
    imgHeight: 473,
    zoom: true,
  },
  {
    type: 'image',
    id: 'rak-05-flow-guest',
    src: '/images/case-studies/rak-properties/flow2-guest.webp',
    alt: 'RAK Properties guest home — project browsing with featured listings and filter chips',
    width: 'inset',
    imgWidth: 220,
    imgHeight: 473,
    zoom: true,
  },
  {
    type: 'image',
    id: 'rak-05-flow-resident',
    src: '/images/case-studies/rak-properties/flow3-resident.webp',
    alt: 'RAK Properties resident dashboard — service charge balance, active requests, and community news',
    width: 'inset',
    imgWidth: 220,
    imgHeight: 473,
    zoom: true,
  },
  {
    type: 'image',
    id: 'rak-05-flow-landlord',
    src: '/images/case-studies/rak-properties/flow4-landlord.webp',
    alt: 'RAK Properties landlord overview — rent collected, unit occupancy, and pending approval requests',
    width: 'inset',
    imgWidth: 220,
    imgHeight: 473,
    zoom: true,
  },

  // ── 06 · FLOWS IN MOTION ─────────────────────────────────────────────────
  {
    type: 'heading',
    id: 'rak-06-heading',
    label: '06 · Flows in motion',
    content: 'See each journey from start to finish',
  },
  {
    type: 'videos-grid',
    id: 'rak-06-videos',
    items: [
      {
        label: 'Onboarding',
        src: '/videos/case-studies/rak-properties/onboarding.mp4',
        poster: '/images/case-studies/rak-properties/onboarding-poster.webp',
      },
      {
        label: 'Guest',
        src: '/videos/case-studies/rak-properties/guest.mp4',
        poster: '/images/case-studies/rak-properties/guest-poster.webp',
      },
      {
        label: 'Resident',
        src: '/videos/case-studies/rak-properties/resident.mp4',
        poster: '/images/case-studies/rak-properties/resident-poster.webp',
      },
      {
        label: 'Landlord',
        src: '/videos/case-studies/rak-properties/landlord.mp4',
        poster: '/images/case-studies/rak-properties/landlord-poster.webp',
      },
    ],
  },

  // ── 07 · STRUCTURE ────────────────────────────────────────────────────────
  {
    type: 'heading',
    id: 'rak-07-heading',
    label: '07 · Structure',
    content: 'Five tabs per role, no more',
  },
  {
    type: 'text',
    id: 'rak-07-intro',
    size: 'md',
    content:
      'Every role gets its own bottom navigation. Tabs follow what each person does most often, in that order.',
  },
  {
    type: 'tabs-structure',
    id: 'rak-07-tabs',
    note: 'Someone who is both a resident and a landlord picks a space at sign in, and can switch from the resident profile.',
    roles: [
      {
        role: 'Guest',
        subtitle: 'Looking to buy or rent',
        tabs: ['Home', 'Search', 'Projects', 'Saved', 'Contact'],
      },
      {
        role: 'Resident',
        subtitle: 'Lives in a RAK community',
        tabs: ['Home', 'Payments', 'Requests', 'Community', 'Profile'],
      },
      {
        role: 'Landlord',
        subtitle: 'Owns and leases units',
        tabs: ['Home', 'Approvals', 'Portfolio', 'Finance', 'Requests'],
      },
    ],
  },

  // ── 08 · KEY DECISIONS ───────────────────────────────────────────────────
  {
    type: 'heading',
    id: 'rak-08-heading',
    label: '08 · Key decisions',
    content: 'The calls that shaped the app',
  },
  {
    type: 'decision',
    id: 'rak-08-d1',
    title: 'One hub for every request',
    evidence:
      'Residents raise maintenance issues, move-in permits and visitor passes through separate parts of the original app.',
    decision:
      'Maintenance, move-in permits and visitor passes all sit in one Requests tab, so residents raise and track everything in one place.',
    tradeoff: 'The tab carries more types of item, but residents scan one list rather than three.',
    result: 'Single Requests tab with type labels and status badges.',
  },
  {
    type: 'decision',
    id: 'rak-08-d2',
    title: 'Pick your space once',
    evidence: 'Some users own units and also live in a RAK community, so they have both a resident and a landlord role.',
    decision:
      'One account can hold more than one role. After signing in, people choose which space to open: their home or their portfolio.',
    tradeoff: 'An extra step at sign-in, but the app then shows only what that role needs.',
    result: 'Space-picker screen on first sign-in, with a switch option from the resident profile.',
  },
  {
    type: 'decision',
    id: 'rak-08-d3',
    title: 'Reject with a reason',
    evidence:
      'Landlords approving or rejecting tenant requests need a way to communicate the outcome.',
    decision:
      'Landlords cannot reject a request silently. They pick a reason, so the tenant knows what happens next.',
    tradeoff: 'More steps for a rejection, but fewer ambiguous outcomes for the tenant.',
    result: 'Reject modal with pre-set reason chips and a free-text field.',
  },
  {
    type: 'decision',
    id: 'rak-08-d4',
    title: 'Prices people trust',
    evidence:
      'The original screens used inconsistent currency formats; some showed AED, others showed no symbol.',
    decision:
      'Every amount uses the official Dirham symbol and a clear breakdown, so nothing looks like a placeholder.',
    tradeoff: 'One Price component to maintain, but every screen stays consistent.',
    result: 'Price component with Dirham glyph, amount and optional breakdown.',
  },
  {
    type: 'decision',
    id: 'rak-08-d5',
    title: 'Calmer status badges',
    evidence:
      'On review, the badges felt crowded.',
    decision:
      'I reduced their size, padding and text weight in the library, and every screen updated at once.',
    tradeoff: 'Less visual emphasis on status, but a calmer overall hierarchy.',
    result: 'Smaller badge tokens applied globally via the design system.',
  },

  // ── 09 · TWO HOMES ────────────────────────────────────────────────────────
  {
    type: 'heading',
    id: 'rak-09-heading',
    label: '09 · Two homes',
    content: 'Same building, different questions',
  },
  {
    type: 'text',
    id: 'rak-09-intro',
    size: 'md',
    content:
      'A resident asks what they owe and what is broken. A landlord asks what needs approval and how the units are doing. Each home screen answers its own question first.',
  },
  {
    type: 'role-compare',
    id: 'rak-09-compare',
    roles: [
      {
        role: 'Resident home',
        question: 'What do I owe, and what is in progress?',
        bullets: [
          'Outstanding balance with a Pay now button at the top',
          'Quick actions for requests, visitor passes, amenities and access cards',
          'Active requests with clear status',
        ],
      },
      {
        role: 'Landlord home',
        question: 'What needs my decision today?',
        bullets: [
          'Rent collected this month, with what is still pending',
          'Occupancy, plus open approvals and requests at a glance',
          'The next decision with its cost, ready to approve or reject',
        ],
      },
    ],
  },

  // ── 10 · BY THE NUMBERS ───────────────────────────────────────────────────
  {
    type: 'heading',
    id: 'rak-10-heading',
    label: '10 · By the numbers',
    content: 'What was delivered',
  },
  {
    type: 'metrics',
    id: 'rak-10-stats',
    items: [
      { metric: 'Screens designed', value: '63' },
      { metric: 'Connected flows', value: '4' },
      { metric: 'Prototype links', value: '207' },
      { metric: 'Weeks, start to finish', value: '3' },
    ],
  },

  // ── 11 · NEXT STEPS ───────────────────────────────────────────────────────
  {
    type: 'heading',
    id: 'rak-11-heading',
    label: '11 · Next steps',
    content: 'What I would test next',
  },
  {
    type: 'text',
    id: 'rak-11-intro',
    size: 'md',
    content:
      'This is a self-initiated redesign, so it has not been tested with real residents or landlords yet. These are the first things I would check.',
  },
  {
    type: 'features',
    id: 'rak-11-next',
    items: [
      {
        name: 'Usability test',
        description:
          'Five residents and five landlords, each completing their top three tasks, to see where they hesitate.',
      },
      {
        name: 'Arabic and right-to-left',
        description:
          'Mirror every screen for Arabic, check the Dirham symbol and numbers, and test with native readers.',
      },
      {
        name: 'Accessibility',
        description:
          'Audit contrast, touch targets and screen reader labels against WCAG 2.2 AA.',
      },
    ],
  },
  {
    type: 'spacer',
    id: 'rak-end-spacer',
    size: 'lg',
  },
  {
    type: 'text',
    id: 'rak-disclaimer',
    size: 'sm',
    content:
      'Independent concept. Not affiliated with or endorsed by RAK Properties.',
    className: 'cs-block-disclaimer',
  },
]
