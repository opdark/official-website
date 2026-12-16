/**
 * English copy. Source: "Opdark website content" doc (rev 132, 15 Dec 2026).
 * fr.ts must have exactly the same keys: run `npm run check:i18n`.
 *
 * "Opdark" in headings, eyebrows and page titles is drawn as the wordmark
 * image by the templates, so headings here leave it out ("Digital World").
 * In running text "Opdark" stays plain text.
 */
export const en = {
  meta: {
    siteName: 'Opdark',
    defaultDescription:
      'Opdark is an African group, born in Ghana, using technology and enterprise to help Africans build Africa, raise young leaders and take pride in who we are.',
  },

  common: {
    skipToContent: 'Skip to content',
    menu: 'Menu',
    closeMenu: 'Close menu',
    language: 'Language',
    theme: 'Colour theme',
    themeLight: 'Switch to light mode',
    themeDark: 'Switch to dark mode',
    switchTo: 'Lire en français',
    learnMore: 'Learn more',
    comingAfter2030: 'Coming after 2030',
    relaunching: 'Relaunching Feb 2027',
    active: 'Active',
    live: 'Live',
    comingSoon: 'Coming soon',
    getUpdates: 'Get updates',
    tagline: 'Build what we own. Own what we build.',
    legalDraft:
      'This page is a draft awaiting legal review. It describes how we intend to handle your information.',
  },

  nav: {
    about: 'About',
    arms: 'Our arms',
    armsOverview: 'All our arms',
    armsOverviewDesc: 'Five businesses, one purpose.',
    foundation: 'Foundation',
    careers: 'Careers',
    news: 'News',
    contact: 'Contact',
  },

  /** Arms, in site order. `name` is used after the wordmark; `short` in lists. */
  armsList: {
    digital: {
      name: 'Digital World',
      short: 'Digital',
      tagline: 'Experts of the Digital World',
      card: 'Technology that moves businesses and institutions forward: AI, cloud, data and platforms.',
      status: 'Relaunching Feb 2027',
    },
    farms: {
      name: 'Farms',
      short: 'Farms',
      tagline: 'Healthy food on every table.',
      card: 'Growing food, connecting farmers to markets and processing produce, so Africa can feed itself.',
      status: 'Active',
    },
    finance: {
      name: 'Finance',
      short: 'Finance',
      tagline: 'Your money, in safe hands.',
      card: 'Savings, payments, trading apps and other financial services, properly licensed.',
      status: 'Coming after 2030',
    },
    logistics: {
      name: 'Logistics',
      short: 'Logistics',
      tagline: 'Safe and on time, every time.',
      card: 'Moving people and goods: passenger transport, haulage, freight, warehousing and delivery.',
      status: 'Coming after 2030',
    },
    realEstate: {
      name: 'Real Estate',
      short: 'Real Estate',
      tagline: 'Builders of Communities',
      card: 'Affordable estates that bring back African community life.',
      status: 'Coming after 2030',
    },
    foundation: {
      name: 'Foundation',
      short: 'Foundation',
      tagline: 'Raisers of Builders',
      card: 'Our non-profit arm: raising young African leaders and giving policymakers practical solutions.',
      status: '',
    },
  },

  pillars: {
    build: { title: 'Build', theme: 'Self-reliance', adinkra: 'Fawohodie, independence', short: 'Africans developing Africa with our own ideas, our own hands and our own resources.', long: 'Africans developing Africa with our own resources and ideas.' },
    raise: { title: 'Raise', theme: 'Leadership', adinkra: 'Nyansapo, wisdom', short: 'Young people of integrity who love their country and serve it.', long: 'Young people with high moral standards, integrity and love for their country.' },
    celebrate: { title: 'Celebrate', theme: 'Cultural dignity', adinkra: 'Sankofa, go back and get it', short: 'Pride in African identity, history and the way we live together.', long: 'Pride in African identity and history, and bringing the African community back into our homes.' },
  },

  newsletter: {
    title: 'Build with us.',
    copy: "One short email a month on what we're building. No spam.",
    emailLabel: 'Email address',
    placeholder: 'you@example.com',
    button: 'Subscribe',
    success: "Thank you. You're on the list.",
  },

  forms: {
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    phoneHint: 'Include your country code, e.g. +233 24 123 4567',
    topic: 'What is this about?',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending…',
    required: 'Required',
    errorGeneric: "Sorry, that didn't go through. Please try again, or email us at",
    mailtoNote: 'Your email app will open with your message ready to send.',
    topics: {
      digital: 'Digital',
      farms: 'Farms',
      foundation: 'Foundation',
      careers: 'Careers',
      partnerships: 'Partnerships',
      media: 'Media',
      other: 'Other',
    },
  },

  footer: {
    group: 'Group',
    armsCol: 'Arms',
    foundationCol: 'Foundation',
    contactCol: 'Contact',
    programmes: 'Programmes',
    getInvolved: 'Get involved',
    privacy: 'Privacy policy',
    terms: 'Terms of use',
    rights: 'All rights reserved.',
    social: 'Follow us',
  },

  home: {
    title: 'Opdark | Build what we own. Own what we build.',
    description:
      'Opdark is an African group, born in Ghana, using technology and enterprise to help Africans build Africa, raise young leaders and take pride in who we are.',
    hero: {
      eyebrow: 'Born in Ghana, building for Africa',
      title: 'Build what we own. Own what we build.',
      sub: 'We are an African group, born in Ghana, using technology to help Africans build Africa, raise young leaders worthy of the continent, and take pride in who we are.',
      ctaPrimary: 'Explore our arms',
      ctaSecondary: 'Become a Builder',
    },
    pillarsTitle: 'Three pillars, in this order.',
    armsTitle: 'One group. Five arms. One purpose.',
    foundation: {
      title: 'Raisers of Builders',
      copy: 'Our non-profit arm raises young African leaders and gives policymakers practical solutions, through a non-partisan Policy Lab, a Heritage & Creative Fund, and sponsorships and fellowships. It accepts support only with no strings attached.',
      button: 'About the Foundation',
    },
    stats: [
      { value: '100,000', label: 'young Africans trained in technology, leadership and patriotism by 2040' },
      { value: '5', label: 'business arms under one purpose' },
      { value: 'Born in Ghana', label: 'for all of Africa' },
    ],
    cta: {
      title: "Have a problem worth solving? Let's build the solution together.",
      primary: 'Talk to us',
      secondary: 'See careers',
    },
  },

  about: {
    title: 'About Opdark | The Builders',
    description:
      'Opdark is an African holding company, founded in Takoradi, Ghana. We build what we own and own what we build, guided by integrity, ownership and ambition, delivered.',
    hero: {
      eyebrow: 'About us',
      title: 'We are the Builders.',
      sub: 'Opdark is an African holding company, born in Takoradi, Ghana. We build what we own, and we own what we build.',
    },
    story: {
      title: 'Our story',
      paragraphs: [
        'Africa has the land, the minerals, the minds and the young people to build itself. Too often we wait for someone else to do it, and too often they take more than they leave.',
        'Opdark was founded to reverse that. We began in Ghana with technology and farming, and we are building for the whole continent, growing into finance, logistics and real estate. Every business we build is meant to solve a real problem for ordinary people, and to prove that Africans can own and run what powers our future.',
        'Opdark began with a conviction its founders share: Africans can build, own and run the systems our future depends on. We started small, with software and a farm of crops and poultry, and we are growing one arm at a time.',
      ],
    },
    purpose: {
      title: 'Our purpose',
      text: 'To use technology to help Africans build Africa, raise young leaders worthy of the continent, and take pride in who we are.',
    },
    mission: {
      title: 'Our mission',
      text: 'We use technology and enterprise to help Africans build Africa with our own resources and ideas, groom people of integrity who go on to inspire and serve their communities, and restore pride in African values, culture and community life. Profit is the means; the mission is the end.',
    },
    vision: {
      title: 'Our vision',
      text: 'An Africa that builds what it owns, is led by people of integrity, and is proud of who it is.',
    },
    pillarsTitle: 'Our pillars',
    values: {
      title: 'Our values',
      items: [
        { title: 'Integrity', text: 'We are upright in everything, even when it costs us. We tell the truth, keep honest books and never give or take a bribe. We would rather walk away from a profit, a deal or a government contract than win it by unclear means.' },
        { title: 'Ownership', text: "Every Builder is a stakeholder, not just an employee. We take responsibility, act without waiting to be told, and speak up when something is wrong, even when it isn't our area. Ownership goes both ways: people who live our values earn a real share in what they create." },
        { title: 'Ambition, delivered', text: 'We dream big, take on bold projects and deliver them with discipline: on time, right first time, and to the same standard whether or not anyone is watching.' },
      ],
      note: 'When our values pull in different directions, Integrity comes first.',
    },
    decide: {
      title: 'How we decide',
      items: [
        { title: 'Mission before profit.', text: 'Every arm must make money, because profit funds the mission. But no deal that breaks a pillar or a value is worth taking.' },
        { title: 'Clean money or no money.', text: 'We accept no funding with conditions that would compromise our values or our vision.' },
        { title: 'Always non-partisan.', text: 'We serve every government and every party equally. We build; we never campaign against anyone.' },
        { title: 'For all of Africa.', text: 'Ghana is where we were born; Africa is who we serve.' },
      ],
    },
    ambition: {
      title: 'Our 2040 ambition',
      items: [
        'Train 100,000 young Africans in technology, leadership and love of country, with our partners.',
        'Power African businesses with platforms we build and own, starting with agriculture, logistics, payments and recruitment.',
        'Help governments solve real national problems through the Policy Lab.',
      ],
      onTheWayLabel: 'On the way:',
      onTheWay: 'by 2030, Digital and Farms are fully operational and funding their own growth. Then we start Finance, Logistics and Real Estate.',
    },
    who: {
      title: 'Who we are',
      text: 'Opdark is led by its founders: African engineers and entrepreneurs building it alongside their careers. For now we let our work speak first. You will meet us by name as Opdark grows.',
    },
  },

  armsPage: {
    title: 'Our arms | Opdark Group',
    description: 'Digital, Farms, Finance, Logistics and Real Estate: five businesses, one purpose, building what Africa needs.',
    hero: {
      eyebrow: 'Group',
      title: 'Five arms. One purpose.',
      sub: 'Each Opdark business solves a real need for real people. Together they equip, feed, finance, move and house the communities we serve, and fund the work of the Opdark Foundation.',
    },
    together: {
      title: 'How the arms work together',
      text: 'Our arms are built to strengthen one another. Digital builds the technology every arm runs on, starting with the agri-tech behind Opdark Farms. Farms grows food and connects farmers to markets. Finance will help farmers, businesses and families save, pay and grow. Logistics will move people and the goods our farmers produce. Real Estate will build communities where people live and work together. Profit from the Group supports the Foundation, which raises the next Builders.',
      hubCenter: 'Group',
    },
    roadmap: {
      title: 'Our roadmap',
      items: [
        { when: 'Now to 2030', text: 'We are establishing Digital and Farms as fully operational businesses.' },
        { when: 'After 2030', text: 'We open Finance, Logistics and Real Estate.' },
      ],
    },
    cardsTitle: 'Meet the arms',
  },

  digital: {
    title: 'Opdark Digital World | Experts of the Digital World',
    description: 'Digital transformation for African businesses and institutions: AI, cloud, data, custom software and agri-tech, built by African engineers.',
    hero: {
      eyebrow: 'Relaunching February 2027',
      title: 'Experts of the Digital World.',
      sub: 'We help African businesses and institutions work smarter with technology, from the first spreadsheet you outgrow to AI that runs at scale.',
      ctaPrimary: 'Start a project',
      ctaSecondary: 'See what we do',
    },
    whatTitle: 'What we do',
    what: [
      { title: 'Digital transformation', text: 'We study how your business runs today and move it onto systems that save time, cut waste and show you your numbers.' },
      { title: 'Custom software and platforms', text: 'Web and mobile applications, back-office systems and APIs, built to fit how you work.' },
      { title: 'AI and data', text: 'Dashboards, reporting and AI assistants that answer questions from your own data, securely.' },
      { title: 'Cloud and infrastructure', text: 'Hosting, migration, security and support, so your systems stay up.' },
      { title: 'Agri-tech', text: "Farm management, produce marketplaces and workforce tools for Africa's farms, proven first on Opdark Farms." },
    ],
    whoTitle: 'Who we serve',
    who: [
      'Small and growing businesses across Africa',
      'Schools, churches, associations and public institutions',
      'Farms, cooperatives and agribusinesses',
    ],
    platformsTitle: 'Our platforms',
    platformsIntro: 'We also build products of our own.',
    platforms: {
      agriErp: { title: 'Agri ERP', text: 'Run your farm from one place: records, stock, workers and sales, with a marketplace for your produce.' },
      pos: { title: 'Point of sale', text: 'Sell, take payment and track stock from one simple till, built for African shops and small businesses.' },
      rentals: { title: 'Accommodation rentals', text: 'Find, list and manage rooms and homes for rent.' },
      savings: { title: 'Savings app', text: 'Put money aside toward your goals, a little at a time.' },
    },
    processTitle: 'How we work',
    process: [
      { title: 'Listen', text: 'We learn your business and the problem worth solving.' },
      { title: 'Design', text: 'We propose a solution, a timeline and a cost estimate.' },
      { title: 'Build', text: 'We deliver in short stages, so you see progress every week or two.' },
      { title: 'Support', text: 'We train your team and stay with you after launch.' },
    ],
    cta: { title: "Tell us what's slowing your business down.", button: 'Book a free consultation' },
  },

  farms: {
    title: 'Opdark Farms | Healthy food on every table',
    description: 'Opdark Farms grows food and connects farmers to markets, helping Africa feed itself. Order fresh crops and livestock, or register as a farmer.',
    hero: {
      eyebrow: 'Active',
      title: 'Healthy food on every table.',
      sub: 'We grow food, connect farmers to markets and add value to what Africa produces, so our continent can feed itself.',
      ctaPrimary: 'Order produce',
      ctaSecondary: 'Partner with us',
    },
    whatTitle: 'What we do',
    what: {
      farm: { title: 'We farm.', text: 'We run our own farms, starting with cabbage, ginger and bell pepper on the crop side and poultry on the livestock side, and growing from there.' },
      connect: { title: 'We connect.', text: 'We link farmers and cooperatives to buyers who pay fairly and on time.' },
      process: { title: 'We process.', text: 'We turn raw produce into products that last longer and earn more.' },
    },
    produceTitle: 'Our produce',
    produceIntro: 'Our first produce: cabbage, ginger and bell pepper from our crops, and poultry from our livestock.',
    produce: [
      { name: 'Cabbage', kind: 'Crops' },
      { name: 'Ginger', kind: 'Crops' },
      { name: 'Bell pepper', kind: 'Crops' },
      { name: 'Poultry', kind: 'Livestock' },
    ],
    orderTitle: 'How to order',
    orderText: 'Buy our produce in our marketplace app, coming in 2027. Until it launches, tell us what you need and we will get back to you.',
    orderTextNamed: 'Buy our produce in the {app} marketplace app, coming in 2027. Until it launches, tell us what you need and we will get back to you.',
    notifyButton: "Notify me when it's live",
    getAppButton: 'Get the app',
    orderNowButton: 'Order by message',
    buyersTitle: 'For buyers',
    buyersText: 'Hotels, restaurants, schools, shops and families: tell us what you need each week and we will supply it on schedule.',
    buyersButton: 'Request a supply quote',
    farmersTitle: 'For farmers',
    farmersText: 'Grow with us. We offer a market for your produce, advice on better yields and, as our platform grows, tools to run your farm. Farmer registration opens in late January 2027.',
    farmersButton: 'Join the waiting list',
    whyText: 'Africa has some of the world’s best farmland, yet we still import food we can grow. Opdark Farms exists to change that, one farm at a time.',
    notifyFormTitle: 'Be the first to know',
    notifyFormText: 'Leave your email and we will tell you when the marketplace app is live.',
    waitlistFormTitle: 'Farmer waiting list',
    waitlistFormText: 'Leave your details and we will contact you when registration opens.',
    farmLocation: 'Where is your farm? (town, region)',
    whatYouGrow: 'What do you grow or raise?',
    join: 'Join the waiting list',
    notify: 'Notify me',
  },

  finance: {
    title: 'Opdark Finance | Your money, in safe hands',
    headline: 'Your money, in safe hands.',
    copy: "Opdark Finance will help families and businesses save, pay and grow their money, through savings and payment apps, trading tools and other financial services. We will offer each service only with the licence each country's regulator requires, or through a licensed partner.",
  },
  logistics: {
    title: 'Opdark Logistics | Safe and on time, every time',
    headline: 'Safe and on time, every time.',
    copy: 'Opdark Logistics will move people and goods across Africa: passenger transport, haulage, freight, warehousing and last-mile delivery, run with the discipline our customers can rely on.',
  },
  realEstate: {
    title: 'Opdark Real Estate | Builders of Communities',
    headline: 'Builders of Communities.',
    copy: 'We will build estates the African way. Shared courtyards, a community square under a great tree, a market, and space for festivals and gatherings, so neighbours know each other again. And homes priced for the average family, not only the few. We will also build hotels and tourism sites designed to celebrate Africa: its art, its cultures and its food, so visitors live the continent, not just see it.',
  },
  futureArm: {
    updatesTitle: 'Hear when we open',
    updatesText: 'Leave your email and we will tell you when this arm opens. No services are offered yet.',
    otherArms: 'Our other arms',
  },

  foundation: {
    title: 'Opdark Foundation | Raisers of Builders',
    description: "The Opdark Foundation raises Africa's next leaders through non-partisan policy work, heritage and the arts, and sponsorships.",
    hero: {
      eyebrow: 'Non-profit',
      title: 'Raisers of Builders.',
      sub: 'A non-profit, non-partisan foundation raising young Africans of integrity who will build, lead and serve.',
      ctaPrimary: 'Our programmes',
      ctaSecondary: 'Stay in touch',
    },
    programmesTitle: 'Our programmes',
    programmes: [
      { title: 'Policy Lab', text: 'A non-partisan think tank that keeps a public repository of national problems and practical solutions for policymakers.' },
      { title: 'Heritage & Creative Fund', text: "Support for music, art, film and tourism that tell Africa's own story." },
      { title: 'Sponsorships & Fellowships', text: 'Backing for promising young people to study, build and serve their communities.' },
    ],
    fundedTitle: 'How we are funded',
    fundedText: 'We are funded by gifts from individuals, organisations and the African diaspora, and by support from Opdark Group.',
    promisesTitle: 'Our promises',
    promises: [
      { title: 'Clean money only.', text: 'We accept no gift with conditions that would compromise our values or vision.' },
      { title: 'Always non-partisan.', text: 'We serve the country, not a party.' },
      { title: 'A firewall with the Group.', text: "An independent board, a conflict-of-interest policy, separate accounts and annual audits. Donations never benefit Opdark's businesses." },
    ],
    involvedTitle: 'Get involved',
    involved: [
      { title: 'Mentors', text: 'Guide young people through our Sponsorships & Fellowships.' },
      { title: 'Experts', text: 'Contribute problems and solutions to the Policy Lab.' },
      { title: 'Supporters', text: 'Pledge your support today; we will contact you when we can receive gifts.' },
    ],
    pledgeTitle: 'Pledge your support',
    pledgeText: 'We are completing our registration as a non-profit. Until then we take pledges and expressions of interest only, not donations.',
    pledgeAs: 'I would like to help as a',
    pledgeRoles: { mentor: 'Mentor', expert: 'Expert', supporter: 'Supporter' },
    pledgeButton: 'Pledge your support',
  },

  careers: {
    title: 'Careers | Become a Builder',
    description: 'Join Opdark and build what Africa needs. We look for ambitious people of integrity, ownership and ambition. Remote-first roles across Africa.',
    hero: {
      eyebrow: 'Careers',
      title: 'Become a Builder.',
      sub: "We don't hire employees. We bring in Builders: people who dream big, own their work and deliver.",
      cta: 'See open roles',
    },
    meansTitle: 'What it means to be a Builder',
    means: [
      { title: 'You play straight.', text: 'Clean money or no money. No shortcuts, no bribes, no excuses.' },
      { title: 'You are a stakeholder.', text: "If you see it, you own it. You act without waiting to be told and speak up when something is wrong, even if it isn't “your” job." },
      { title: 'You dream big and deliver.', text: 'You take on bold work and finish it: on time, right first time.' },
      { title: 'You share in what you build.', text: 'Builders who live our values earn a real share in what they create.' },
    ],
    howTitle: 'How we work',
    how: [
      'Flexible and remote-first, with clear commitments everyone is held to.',
      'Mentoring from people who have built real systems.',
      'Work that matters to ordinary Africans.',
    ],
    launchTitle: 'Built to launch you',
    launchText: "We don't expect you to spend decades at Opdark. We expect you to learn, grow, and one day start your own venture and serve your community with integrity. We count that as a success.",
    pledgeTitle: "The Builder's pledge",
    pledge: [
      'I am an Opdark Builder.',
      'I build what I own, and I own what I build.',
      'My word is my bond, and my hands are clean.',
      "I don't wait to be told: if I see it, I own it.",
      'I dream big, and I deliver what I promise, when I promise it.',
      'When I leave Opdark, I leave to build for my community and my country.',
    ],
    rolesTitle: 'Open roles',
    noRoles: 'No open roles right now. Send us your CV and tell us what you would build.',
    sendCv: 'Send your CV',
    cvSubject: 'CV: what I would build at Opdark',
  },

  news: {
    title: 'News & Insights | Opdark',
    description: "What we're building, what we're learning and where we're going.",
    hero: {
      eyebrow: 'News & Insights',
      title: 'News from the Builders.',
      sub: "What we're building, what we're learning and where we're going.",
    },
    empty: 'More stories soon. Join our newsletter to hear first.',
  },

  contact: {
    title: 'Contact Opdark',
    description: 'Tell us what you need and the right arm will get back to you.',
    hero: {
      eyebrow: 'Contact',
      title: "Let's talk.",
      sub: 'Tell us what you need and the right arm will get back to you within {days} working days.',
    },
    detailsTitle: 'Reach us',
    address: 'Address',
    email: 'Email',
    phone: 'Phone',
    whatsapp: 'WhatsApp',
    formTitle: 'Send us a message',
    success: "Thank you. We've received your message and will reply within {days} working days.",
  },

  privacy: {
    title: 'Privacy policy | Opdark',
    heading: 'Privacy policy',
    updated: 'Last updated',
    sections: [
      { h: 'Who we are', p: ['This website is run by Opdark, a holding company based in Takoradi, Ghana. When we say “we” or “us”, we mean Opdark and its arms. We follow Ghana’s Data Protection Act, 2012 (Act 843).'] },
      { h: 'What we collect', p: ['We only collect what you choose to send us through this site: your name, email address, phone number and the message you write in the contact form; your email address when you subscribe to our newsletter or ask to be told about a launch; and the details you give when you join a waiting list, make a pledge or send your CV.', 'We do not use advertising cookies or tracking pixels on this site.'] },
      { h: 'Why we collect it', p: ['To answer your message, send you the newsletter or launch news you asked for, consider your application, or contact you about your pledge or registration. We do not sell your information, and we do not use it for anything you did not ask for.'] },
      { h: 'How long we keep it', p: ['We keep messages and applications only for as long as we need them to deal with your request. Newsletter addresses are kept until you unsubscribe, and every newsletter tells you how.'] },
      { h: 'Who we share it with', p: ['Only with the services we use to run this site and our email, and only so they can do that job for us. We share nothing with anyone else unless the law requires it.'] },
      { h: 'Your rights', p: ['You can ask us at any time to show you the information we hold about you, to correct it, or to delete it. Write to us at the email address below and we will act on your request as the law requires.'] },
      { h: 'Contact', p: ['For any question about your information, email us at'] },
    ],
  },

  terms: {
    title: 'Terms of use | Opdark',
    heading: 'Terms of use',
    updated: 'Last updated',
    sections: [
      { h: 'Using this site', p: ['By using opdark.com you agree to these terms. If you do not agree, please do not use the site.'] },
      { h: 'Our content', p: ['The words, images, logos and the Opdark Display typeface on this site belong to Opdark. You may share links to our pages and quote short passages with credit, but you may not copy our brand or present our content as your own.'] },
      { h: 'Information on this site', p: ['We describe what we are building and our plans as honestly as we can. Plans can change, and arms marked “Coming after 2030” do not offer any services yet. Nothing on this site is an offer of financial services or investment.'] },
      { h: 'Links to other sites', p: ['Where we link to other websites, we are not responsible for their content or how they handle your information.'] },
      { h: 'Liability', p: ['We provide this site as it is. To the extent the law allows, we are not liable for any loss that comes from using it.'] },
      { h: 'Governing law', p: ['These terms are governed by the laws of the Republic of Ghana.'] },
      { h: 'Contact', p: ['Questions about these terms? Email us at'] },
    ],
  },

  notFound: {
    title: "This page hasn't been built yet.",
    copy: 'Sorry, we can’t find this page. Go back to the home page, or tell us what you were looking for.',
    home: 'Go home',
    contact: 'Contact us',
  },
};
