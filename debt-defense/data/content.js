/* Every word of the proposal pages and the HubSpot journeys. The prototypes' words are in data/try.js, those of ads, posts and
 * messages in data/media.js, those of the data section in data/data.js, those of AI in data/ai.js, those of the member area in data/member.js.
 * To address the proposal to one firm, set `firm` below, for example 'Example Law Firm'. Leave it empty for the general version.
 *
 * What goes where: a page holds what a visitor needs in order to choose or to carry on. Everything that explains goes in D.info
 * and opens in the drawer (Hub.drawer 'info'). A journey step is one short line on the page, and `more` is its drawer.
 *
 * House rules: second person, plain words, American spelling, no em dashes, no exclamation points, no italics. We help and
 * pursue; we never promise outcomes. Write the way you would explain it to a partner at the firm: say the concrete thing first,
 * let sentences differ in length, and leave out slogans, "not this but that", sets of three and closing one-liners.
 * Page bodies are trusted HTML. */
(function () {
  var D = window.HUB_DATA = window.HUB_DATA || {}, firm = '', when = 'December 2026', yours = firm || 'your firm';
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;'); }
  /* a list to choose from. ask: each row opens the drawer. go: each row opens a page */
  function ask(list) { return '<ul class="xl-rows">' + list.map(function (r) { return '<li><button type="button" class="xl-row" data-d="info:' + r[0] + '"><b>' + r[1] + '</b>' + (r[2] ? '<span>' + r[2] + '</span>' : '') + '</button></li>'; }).join('') + '</ul>'; }
  function go(list) { return '<ul class="xl-rows">' + list.map(function (r) { return '<li><a class="xl-row xl-row--go" href="#' + r[0] + '"><b>' + r[1] + '</b><span>' + r[2] + '</span></a></li>'; }).join('') + '</ul>'; }
  function h(t) { return '<h2 class="xl-h">' + t + '</h2>'; }
  function p() { return [].slice.call(arguments).map(function (t) { return '<p>' + t + '</p>'; }).join(''); }
  function ul(list) { return '<ul>' + list.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>'; }
  function to(route, label) { return '<p class="xl-go"><a href="#' + route + '">' + label + '</a></p>'; }
  D.parts = { ask: ask, go: go, h: h, p: p, ul: ul, to: to };
  var ENT = ' <span class="xl-badge">Enterprise</span>';

  /* the button in the menu and the top bar, and the link on Next steps */
  D.book = { privacy: { label: 'Privacy policy', url: 'https://nsc.agency/privacy-policy.html' }, cookies: { label: 'Cookie settings', url: 'https://nsc.agency/cookie-policy.html#settings' }, url: 'https://nsc.agency/book-a-call', label: 'Book a Call', note: 'Opens the calendar in a new tab' };
  D.words = {
    enlarge: 'Enlarge', close: 'Close', where: 'In HubSpot:', of: '{n} of {t}', back: 'Back', next: 'Next', more: 'About this screen', about: 'How this works',
    steps: 'Steps', step: 'Step {n}: {title}', person: 'The person', screen: 'This screen', notes: 'Notes', needs: 'What you need', compare: 'Side by side', proof: 'From our work', numbers: 'All numbers', labels: 'What the address says', rules: 'Rules to know about'
  };

  D.nav = [
    { id: 'proposal', sec: 'Proposal', items: [
      { label: 'Overview', route: '/proposal' }, { label: 'Your firm today', route: '/today' }, { label: 'Why HubSpot', route: '/why-hubspot' },
      { label: 'What we would build', route: '/scope' }, { label: 'Next steps', route: '/next-steps' }] },
    { id: 'demos', sec: 'See it working', items: [
      { label: 'Try the website', route: '/try', children: [
        { label: 'One whole visit', route: '/try/visit' }, { label: 'Phone number by ad', route: '/try/phone' }, { label: 'Form and chat together', route: '/try/form-chat' },
        { label: 'Thank-you chat', route: '/try/thank-you' }, { label: 'Campaign pages', route: '/try/campaigns' }, { label: 'One original for Google', route: '/try/originals' }] },
      { label: 'Ads, social and messages', route: '/media', children: [
        { label: 'Google ads', route: '/media/google' }, { label: 'Facebook and Instagram ads', route: '/media/meta' }, { label: 'LinkedIn ads', route: '/media/linkedin' },
        { label: 'Posts and comments', route: '/media/social' }, { label: 'WhatsApp and Messenger', route: '/media/inbox' }] },
      { label: 'Member area and app', route: '/member', children: [
        { label: 'Use it as a client', route: '/member/client' }, { label: 'One case, both sides', route: '/member/both' }, { label: 'When a client invites someone', route: '/member/invite' },
        { label: 'How it is connected', route: '/member/connected' }, { label: 'What you can measure', route: '/member/reports' }] },
      { label: 'Data and reporting', route: '/data', children: [
        { label: 'How it is connected', route: '/data/connected' }, { label: 'One person, five platforms', route: '/data/person' }, { label: 'Inside the platforms', route: '/data/platforms' },
        { label: 'What each ad cost', route: '/data/results' }, { label: 'From click to client', route: '/data/clients' }] },
      { label: 'AI apps and agents', route: '/ai', children: [
        { label: 'How AI is connected', route: '/ai/connected' },
        { label: 'Review the whole account', route: '/ai/review' }, { label: 'Move from your current system', route: '/ai/move' }, { label: 'The Monday report', route: '/ai/morning' },
        { label: 'From a question to a page', route: '/ai/content' }, { label: 'A clean contact list', route: '/ai/cleanup' }, { label: 'HubSpot\'s own agents', route: '/ai/agents' }] },
      { label: 'Follow a person', route: '/showcase', children: [
        { label: 'Client: sued over a debt', route: '/journey/sued' }, { label: 'Client: collectors calling', route: '/journey/collectors' }, { label: 'Client: a payment comes back', route: '/journey/payment' },
        { label: 'Intake team', route: '/journey/intake' }, { label: 'Legal team', route: '/journey/legal' }, { label: 'Negotiator', route: '/journey/negotiator' }, { label: 'Client service', route: '/journey/service' },
        { label: 'Managing partner and marketing', route: '/journey/management' }, { label: 'How the money moves', route: '/journey/money' }, { label: 'Every status', route: '/statuses' }] }] },
    { id: 'north-star', sec: 'North Star', items: [
      { label: 'About North Star', route: '/about' }, { label: 'Who leads the work', route: '/lead' }, { label: 'Debt-defense track record', route: '/track-record' }] }
  ];

  /* the drawer when it is opened from its icon: who is reading, and what to look at in which order */
  D.guide = {
    icon: 'Guide', title: 'Who are you at the firm?', lede: 'Choose the closest one and we suggest what to look at. The list stays here while you move around.', sub: 'Suggested pages, in order', other: 'Choose another role',
    roles: [
      { id: 'partner', name: 'Managing partner', text: 'Costs, results and the plan.', stops: [['/today', 'Eight questions about your firm'], ['/journey/management', 'What the ads bring in'], ['/data/results', 'What each ad cost'], ['/data/clients', 'From click to client'], ['/member/reports', 'What the member area tells you'], ['/journey/money', 'How the money moves'], ['/scope', 'What we would build']] },
      { id: 'marketing', name: 'Marketing', text: 'Ads, pages and phone numbers.', stops: [['/try/visit', 'One whole visit'], ['/try/campaigns', 'Campaign pages'], ['/try/phone', 'Phone number by ad'], ['/media/google', 'Google ads'], ['/data/connected', 'How it is connected'], ['/data/results', 'What each ad cost'], ['/data/clients', 'From click to client']] },
      { id: 'intake', name: 'Intake', text: 'From the first message to a signed agreement.', stops: [['/try/visit', 'One whole visit'], ['/try/thank-you', 'The chat after the form'], ['/journey/intake', 'A day on the intake team'], ['/member/invite', 'When a client invites someone'], ['/media/inbox', 'WhatsApp and Messenger']] },
      { id: 'attorney', name: 'Attorney or paralegal', text: 'Deadlines, court dates and approvals.', stops: [['/journey/sued', 'A client who has been sued'], ['/journey/legal', 'Lawsuits and answer deadlines'], ['/member/both', 'Court papers from a client\'s phone'], ['/ai/content', 'How you approve a page written with AI'], ['/why-hubspot', 'Disclosures, texting and AI rules']] },
      { id: 'service', name: 'Client service or negotiation', text: 'Payments, requests and creditors.', stops: [['/journey/service', 'Requests and cancellations'], ['/member/client', 'What your clients would see'], ['/journey/payment', 'A payment that comes back'], ['/journey/negotiator', 'Creditors and offers'], ['/ai/agents', 'A brief before you call a client']] }
    ]
  };

  D.pages = {
    '/proposal': {
      top: (firm ? 'Proposal for ' + firm : 'Proposal for a debt-defense firm') + ', ' + when,
      title: 'HubSpot for debt-defense firms, with the website included',
      lede: 'We have already built it for an invented firm called Merrowfield Legal. You can click through all of it here before we ever speak, and if it suits you, we set it up for ' + yours + '.',
      start: ['/try/visit', 'Start with one visit to the website', 'Two minutes'],
      body: h('Look around') + go([
          ['/try', 'Try the website', 'Fill in the form, talk to the chat and watch what the firm learns.'],
          ['/media', 'Ads, social and messages', 'What happens after someone taps an ad or writes on WhatsApp.'],
          ['/member', 'Member area and app', 'Where clients follow their case and write to your team.'],
          ['/data', 'Data and reporting', 'How the platforms are connected and what each client cost.'],
          ['/ai', 'AI apps and agents', 'Six jobs, from an account review to a brief before a call.'],
          ['/showcase', 'Follow a person through HubSpot', 'Three clients, and the people at the firm who look after them.']]) +
        h('What you would get') + ask([
          ['website', 'A 57-page website'], ['capture', 'Forms, chats and a phone number for each ad'], ['intake', 'Boards for intake and agreements'], ['program', 'Records for programs, debts and court dates'],
          ['team', 'Screens, lists and message templates'], ['reports', 'Automations and dashboards'], ['ai-part', 'AI, with your attorneys setting the limits'], ['yours', 'What we change to fit your firm']]),
      next: [['/scope', 'How we would build it for you'], ['/track-record', 'Who has done this before']]
    },
    '/today': {
      title: 'Eight questions about your firm',
      lede: 'You can answer them in five minutes. Open the ones you are unsure about to see why we ask and how the demo handles it.',
      body: ask([
        ['q-ring', 'Which ad made the phone ring yesterday?'], ['q-page', 'Where does an ad about lawsuits take people?'], ['q-first', 'What do you know before the first call?'], ['q-night', 'What happens to someone who writes at 11 PM?'],
        ['q-wait', 'How long does a new inquiry wait for a call?'], ['q-deadline', 'Where are your answer deadlines kept?'], ['q-bounce', 'Who finds out when a client\'s payment bounces?'], ['q-best', 'Which ad brought in your best clients this year?']]),
      next: [['/why-hubspot', 'Why HubSpot']]
    },
    '/why-hubspot': {
      title: 'Why we built this on HubSpot',
      lede: 'Most firms keep the website, the intake list, the case notes and the client payments in separate tools. HubSpot can hold a client\'s record from the first ad through to the last settlement, and your team logs in once.',
      body: h('What that changes') + ask([['why-records', 'Debts, programs and creditors get records of their own'], ['why-followup', 'Follow-up calls are created for you'], ['why-reports', 'You can trace a client back to an ad'], ['why-ai', 'AI has something to work with']]) +
        h('Before you decide') + ask([['edition', 'You would need the Enterprise edition for all of it'], ['texting', 'HubSpot restricts text messages about debt'], ['money', 'Client money stays with your payment provider'], ['ai-rules', 'AI needs rules from your attorneys first'], ['disclosures', 'Your disclosures stay the way you wrote them']]),
      next: [['/scope', 'What we would build']]
    },
    '/scope': {
      title: 'What we would build',
      lede: 'We move the demo setup into your HubSpot account and fit it to the way you work. It takes seven phases, and your team can start using each one as soon as it is finished.',
      body: '<ol class="xl-num">' + ask([
        ['p1', 'Foundations', 'Everyone'], ['p2', 'Website', 'Future clients, marketing'], ['p3', 'Forms, chats and phone numbers', 'Future clients, intake'], ['p4', 'Intake and agreements', 'Intake team'],
        ['p5', 'Program, legal and service', 'Negotiators, legal, client service'], ['p6', 'Reports and ads', 'Managing partner, marketing'], ['p7', 'AI apps and agents', 'Every team']]).replace(/^<ul class="xl-rows">|<\/ul>$/g, '') + '</ol>' +
        h('How finished is it?') + ask([['works', 'What already runs in the demo'], ['added', 'What we add with you']]),
      next: [['/next-steps', 'Next steps']]
    },
    '/next-steps': {
      title: 'Next steps',
      lede: 'We start with a 45-minute call and walk through the demo with your intake lead, an attorney and whoever looks after marketing. You tell us where it doesn\'t match how you work.',
      body: '<div class="xl-prose">' + p('After that we send a fixed price for each phase, along with the HubSpot edition and the number of seats you need. When you say yes, we begin with your account and your current clients. Much of the demo moves over as it is.') + '</div>' +
        '<div class="xl-next"><a class="xl-primary" href="' + D.book.url + '" target="_blank" rel="noopener" title="' + D.book.note + '">' + D.book.label + '</a></div>' + ask([['call-questions', 'What we will ask you on the call']]),
      next: [['/about', 'About North Star']]
    },
    '/try': {
      title: 'Try the website',
      lede: 'These are working copies of the demo website. Click, type and send the form as a visitor would. A panel beside the page shows what is happening at the firm.',
      body: go([['/try/visit', 'One whole visit', 'Start here. From an ad to the first call.'], ['/try/phone', 'Phone number by ad', 'The number on the page depends on the ad.'], ['/try/form-chat', 'Form and chat together', 'When the chat speaks up, and when it leaves people alone.'],
          ['/try/thank-you', 'Thank-you chat', 'It checks the answers before anyone calls.'], ['/try/campaigns', 'Campaign pages', 'Seven campaigns, each with a small website of its own.'], ['/try/originals', 'One original for Google', 'How 39 ad pages stay out of each other\'s way in search.']]) +
        ask([['safe-try', 'Is anything I type sent anywhere?']])
    },
    '/showcase': {
      title: 'Follow a person through HubSpot',
      lede: 'What happens after an inquiry arrives, one screen at a time. The pictures come from the demo account, which we filled with invented people at every stage.',
      body: h('Clients') + go([['/journey/sued', 'Sued over a debt', 'Taylor, New York. A lawsuit in month ten of the program.'], ['/journey/collectors', 'Collectors calling', 'Elena, Ohio. Wants answers without a phone call.'], ['/journey/payment', 'A payment comes back', 'Felix, Texas. Wants to stay, and is embarrassed to call.']]) +
        h('People at the firm') + go([['/journey/intake', 'Intake team', 'Calls, qualification and agreements.'], ['/journey/legal', 'Legal team', 'Lawsuits and answer deadlines.'], ['/journey/negotiator', 'Negotiator', 'Creditors, offers and savings.'], ['/journey/service', 'Client service', 'Requests, and clients who want to cancel.'], ['/journey/management', 'Managing partner and marketing', 'What the ads and the automation bring in.']]) +
        h('The whole thing at once') + go([['/journey/money', 'How the money moves', 'From the monthly plan to a settlement offer.'], ['/statuses', 'Every status', 'All 23 stages on one page.']])
    },
    '/about': {
      title: 'North Star Communications',
      lede: 'We are a communications and revenue-development agency, founded in 2019. This proposal is revenue work: we build the system that brings clients to a firm and keeps track of them afterward.',
      body: '<div class="xl-prose">' + p('We have implemented HubSpot directly on client accounts for years, and in December 2026 we began joining the HubSpot Solutions Partner Program.', 'We put early versions in front of real people and change them based on what we see. Until there is enough evidence, we won\'t tell you that something works.', '<a href="https://nsc.agency" target="_blank" rel="noopener">nsc.agency</a>') + '</div>' + ask([['services', 'What else we do'], ['values', 'What we care about']]),
      next: [['/lead', 'Who leads the work']]
    },
    '/lead': {
      title: 'Miloš Milosavljević',
      photo: { name: 'milos', alt: 'Portrait of Miloš Milosavljević' },
      link: { url: 'https://www.linkedin.com/in/milosmilosavljevic/', label: 'Miloš on LinkedIn', note: '(opens in a new tab)' },
      lede: 'Miloš owns North Star Communications, leads the HubSpot work on client accounts and led the build of this demo. Before that came years in product and marketing operations.',
      body: ask([['academy', 'Nine HubSpot Academy certifications', 'Earned between 2016 and 2020']]),
      next: [['/track-record', 'Debt-defense track record']]
    },
    '/track-record': {
      title: 'We already work for a debt-defense firm',
      lede: 'Throughout 2026 we have run marketing and lead handling for a US consumer debt-defense law firm. We keep its name private, and we would do the same with yours.',
      body: ask([['t-situations', 'Seven kinds of clients'], ['t-pages', 'More than 28 landing pages'], ['t-ads', 'Ads on Google, Meta and Nextdoor'], ['t-chat', 'Chats and page tests'], ['t-posts', 'Posts on four networks every week'], ['t-hub', 'Reports, and a hub where the firm approves everything'], ['t-ai', 'AI in the daily work']]) +
        '<div class="xl-prose">' + p('The page structure, the way we test and the rules we follow for legal advertising would carry over to ' + yours + '. We help and pursue, and we never promise outcomes.') + '</div>',
      next: [['/next-steps', 'Next steps']]
    }
  };

  /* what the drawer shows. [title, HTML] */
  D.info = {
    website: ['A 57-page website', p('You get a home page, six service pages, articles and the legal pages, all in one design. Around them sit 32 landing pages for ads, grouped into seven campaigns, and each campaign has a small home page of its own.', 'Names, colors, fonts, logos and phone numbers live in one brand file. We replace that file and the site is in your brand.', 'To launch a campaign, you start from a finished page about lawsuits, garnishment, medical bills or collector calls, change the words and connect the ad. Each campaign page also names one original, so your ad tests don\'t compete with the page you want people to find on Google.') + to('/try/campaigns', 'Try the campaign pages')],
    capture: ['Forms, chats and a phone number for each ad', p('The form has three steps and asks about the debt, its stage and the state before it asks for contact details. Someone who hesitates can answer the same questions in a chat. A second chat, after the form, checks the answers and says when you will call.', 'The phone number on the page changes with the ad. Every form inquiry arrives with its ad, campaign and page, and with the person\'s consent to calls and texts.') + to('/try/visit', 'Try one whole visit')],
    intake: ['Boards for intake and agreements', p('Intake works from a lead board with eight stages. When an agreement goes out, the person moves to a second board with five stages that ends at the first cleared payment.', 'New inquiries become leads by themselves, and each one gets a call task due in five minutes. The caller can already see what kind of problem it is and how much debt is involved. When someone doesn\'t become a client, the reason is recorded.') + to('/journey/intake', 'Follow the intake team')],
    program: ['Records for programs, debts and court dates', p('A client\'s program, debts, payments and documents each have their own record, all linked to the client.' + ENT, 'The program board has ten stages and the debt board has nine. A debt carries its answer deadline, its court date and the case details. The nearest deadline shows at the top of the client\'s page, and one list has every open court case in order of its deadline.', 'Creditors have pages too, with the rules they negotiate by. A separate board holds client requests, letters and cancellations.') + to('/journey/legal', 'Follow the legal team')],
    team: ['Screens, lists and message templates', p('Nine record layouts put the information each team needs at the top. There are 27 saved lists, such as court cases by answer deadline and clients with payment problems.', 'You also get 15 email templates and 14 short replies, covering everything from a missed call to a completed program. The quote and invoice layouts use your brand.', 'We made about 180 fields for debt-defense work, so your team doesn\'t have to invent them.') + to('/showcase', 'See the screens')],
    reports: ['Automations and dashboards', p('Nine automations cover new form inquiries, new chats, follow-up calls, welcome and check-in calls, disputes, returned payments, pauses, cancellations and graduation.', 'The intake dashboard has 13 reports and runs from the ad source to the first payment. The client dashboard has 10, on payments, debts, settlements and cancellations. Together they let you compare ad sources by the clients they brought.') + to('/journey/management', 'See it as a managing partner')],
    'ai-part': ['AI, with your attorneys setting the limits', p('You can connect an AI app of your choice to HubSpot and use it for account reviews, imports, weekly reports and page drafts. HubSpot\'s own assistant writes summaries before a call and notes after it. Its agents each take one job, such as answering a late chat or filling in a field.', 'Your attorneys decide what AI may read, and a person approves what it does. In this proposal the AI pages are simulations. We connect the real thing in your own account.') + to('/ai', 'See the AI pages')],
    yours: ['What we change to fit your firm', p('Your logo, colors, disclosures, page copy and templates replace the ones in the demo. We set the states you serve, the smallest debt you accept, your fees, your stages and your teams.', 'With you, we connect your phone lines, payment provider, e-signature, ad accounts, social pages and WhatsApp. Your current clients and their debts come across too.', 'In the demo, the two automations for new inquiries are switched on. The other seven are built and switched off, because the clients are invented. We turn each one on with you after your team has checked it.', 'If you want AI, we also write down what it may read and who approves its work.') + to('/scope', 'See the seven phases')],

    'q-ring': ['Which ad made the phone ring yesterday?', p('Calls are often the best leads. If you can\'t trace them, the budget goes to the ads that get clicks, and the ones that make people call look like a waste.', 'In the demo, visitors from each ad source see a different phone number.') + to('/try/phone', 'Try the phone numbers')],
    'q-page': ['Where does an ad about lawsuits take people?', p('Someone who has just been sued is looking for a page about being sued. If the ad opens a general page about debt, they have to work out for themselves whether you can help.') + to('/try/campaigns', 'See the campaign pages')],
    'q-first': ['What do you know before the first call?', p('If the form asks only for a name and a number, the person has to tell a hard story from the beginning. The demo form asks about the situation first, so the caller can start there.') + to('/try/visit', 'Try the form')],
    'q-night': ['What happens to someone who writes at 11 PM?', p('Many people look for help at night, and if nobody answers they try the next firm. In the demo, the chat collects the situation and the contact details and says when you will call.') + to('/try/thank-you', 'Switch the office to closed and try it')],
    'q-wait': ['How long does a new inquiry wait for a call?', p('People in this position often contact more than one firm. You have a better chance if you call first and already know the story. The demo sets a call task for five minutes after the form arrives.') + to('/journey/intake', 'Follow the intake team')],
    'q-deadline': ['Where are your answer deadlines kept?', p('A spreadsheet or someone\'s memory works until that person is out sick. In the demo, one list shows every open case in order of its answer deadline.') + to('/journey/legal', 'Follow the legal team')],
    'q-bounce': ['Who finds out when a client\'s payment bounces?', p('A client who misses a payment may be about to leave. A quick call can keep the program going, as long as somebody knows about it that day.') + to('/journey/payment', 'See a returned payment')],
    'q-best': ['Which ad brought in your best clients this year?', p('To answer that, you need the ad, the call, the agreement and the first payment in one system. Few firms have them there.') + to('/journey/management', 'See the reports')],

    'why-records': ['Debts, programs and creditors get records of their own', p('A client is linked to their program, each debt, each payment and each document. A creditor has a page with its negotiation rules and every client debt it holds.', 'Client questions become requests with an owner and a status, and they sit next to the debts and payments they are about.') + to('/journey/negotiator', 'See a creditor\'s page')],
    'why-followup': ['Follow-up calls are created for you', p('When an inquiry comes in, HubSpot creates the lead and a task to call. Missed calls, returned payments and check-ins can work the same way, so nobody has to remember them.') + to('/journey/intake', 'See the task it creates')],
    'why-reports': ['You can trace a client back to an ad', p('Website, form, chat and client records are in one place, and every visit is tied to the person who later signs. That makes it possible to report on inquiries by ad and agreements by stage, and to spend more on the sources that bring clients.') + to('/data/results', 'Compare a few ads')],
    'why-ai': ['AI has something to work with', p('An AI app can only compare your ads with your clients if it can reach both. With HubSpot holding the records, it can review the account, prepare reports and draft pages. HubSpot\'s own agents take on smaller daily jobs.') + to('/ai', 'See the AI pages')],
    edition: ['You would need the Enterprise edition for all of it', p('Enterprise is what allows the custom records, such as debts and program payments. A setup on Professional is possible with fewer features. Where something depends on Enterprise, we mark it in the scope.')],
    texting: ['HubSpot restricts text messages about debt', p('HubSpot lists debt collection and debt forgiveness among the restricted uses of its text messaging. Before you rely on it, we would ask HubSpot to confirm that your firm is eligible. If it isn\'t, we connect a separate texting tool.')],
    money: ['Client money stays with your payment provider', p('No client money moves through HubSpot. Your provider keeps handling the payments, and HubSpot keeps a record of each one so your team can answer questions about it.') + to('/journey/money', 'How the money moves')],
    'ai-rules': ['AI needs rules from your attorneys first', p('Your attorneys decide which client information an AI app or an agent may read, and we write that down before anything is connected.', 'There is also a cost. Most AI apps need a paid plan of their own, and HubSpot\'s agents use HubSpot credits.')],
    disclosures: ['Your disclosures stay the way you wrote them', p('We build your attorney-advertising and state disclosures into every page and template, in your team\'s wording.')],

    p1: ['Phase 1: Foundations', p('We set up the account, your users and your teams. We add the records for debts, enrollments, program payments and client documents' + ENT + ' and the stages every person passes through. Then we import your current clients.', 'Everyone at the firm uses this part.')],
    p2: ['Phase 2: Website', p('Your site moves to HubSpot in your brand. That covers the ordinary pages, the campaign pages with their menus, one original page for each kind of problem, the three-step form and the thank-you page.') + to('/try', 'Try the demo website')],
    p3: ['Phase 3: Forms, chats and phone numbers', p('Each ad source gets a phone number. We set up the page chat and the thank-you chat with your office hours, the consent to calls and texts, and the source on every inquiry. WhatsApp and Messenger come into the same inbox.') + to('/try/form-chat', 'Try the chat')],
    p4: ['Phase 4: Intake and agreements', p('We switch on the automation for new inquiries and set up the call lists and follow-up calls. You decide which debt amount and which states qualify. Agreements are tracked through to the first payment.') + to('/journey/intake', 'Follow the intake team')],
    p5: ['Phase 5: Program, legal and service', p('This phase covers debts and lawsuits with their answer deadlines, the negotiation lists and the creditor pages. It also covers follow-up on returned payments, client requests and check-in calls.', 'The member area belongs here too, if you want one. It needs the program and the debts to be in place first.') + to('/journey/legal', 'Follow the legal team') + to('/member', 'See the member area')],
    p6: ['Phase 6: Reports and ads', p('You get dashboards for intake, clients and marketing. We connect Google, Meta and LinkedIn ads with their own forms, and send results back to those platforms. Posts and comments are handled in HubSpot, and we agree on a routine for testing ads and pages.') + to('/data', 'See how it is connected')],
    p7: ['Phase 7: AI apps and agents', p('We start with written rules about what AI may read and do. Then we connect the AI app of your choice, set so that it asks before changing anything. Two or three agents are tested with your team and given a monthly limit, and we train the people who will use them.') + to('/ai', 'See the AI pages')],
    works: ['What already runs in the demo', p('The 57-page website, the form, both chats and the phone numbers by source all work. So do the two automations that turn a form or a chat into a lead and a call task. The records, stages, saved lists and dashboards are in place.', 'Seven more automations are built and switched off, because the clients in the demo are invented. They handle follow-up calls, welcome and check-in calls, disputes, returned payments, pauses, cancellations and graduation.')],
    added: ['What we add with you', p('Real phone lines, your payment provider, e-signature, your ad accounts, your social pages, your WhatsApp number and the people who answer. Your AI app and HubSpot\'s agents are connected at this point too.', 'The member area works in the demo, and we would open it to a few of your clients first. The phone app is a prototype and would come after that.', 'You see each piece in the account as we build it.') + to('/media', 'How ads and messages will work')],
    'call-questions': ['What we will ask you on the call', ul(['How do people reach you today, and who answers after hours?', 'How do you track answer deadlines now?', 'What can your payment provider share with other systems?', 'Which client information would your attorneys let an AI assistant read?', 'How many new clients a month would make next year a good one?'])],

    'safe-try': ['Is anything I type sent anywhere?', p('No. The copies run in your browser and nothing you enter leaves it. The visitor in the examples, Jordan Ellis, is invented.', 'Each page also links to the same page on the live demo website. That one is connected to HubSpot, so please use made-up details there.', 'Two words we use a lot: a landing page is the page someone sees after clicking an ad, and a lead is a person who has contacted you but isn\'t a client yet.')],
    services: ['What else we do', p('Besides revenue development, which we call RevDev, we have four services.') + ul(['Brand Works: developing a brand or refreshing one.', 'Community Connect: bringing a brand into the places where its audience already meets.', 'Attention Grab: getting people to notice something that matters.', 'IRL: events.'])],
    values: ['What we care about', p('We use technology to bring people closer together, and we don\'t want it to stand in for a real relationship. For a debt-defense firm, that means a frightened caller should reach a person quickly.', 'We would like your growth to match what your team can handle, and we build things to keep working when plans change.')],
    academy: ['Nine HubSpot Academy certifications', p('Miloš earned these at HubSpot Academy.') + '<table class="xl-table"><thead><tr><th>Certification</th><th>Earned</th></tr></thead><tbody>' + [['HubSpot Marketing Software', '2020'], ['Email Marketing', '2020'], ['HubSpot CMS for Marketers', '2020'], ['HubSpot Sales Software', '2020'], ['Frictionless Sales', '2020'], ['Inbound Sales', '2019'], ['Inbound Marketing', '2019'], ['Inbound', '2019'], ['Content Marketing', '2016']].map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>'; }).join('') + '</tbody></table>' + p('Our application to the HubSpot Solutions Partner Program is in progress, as of December 2026.')],
    't-situations': ['Seven kinds of clients', p('We sorted the market into seven situations. People who have been sued write and search differently from people whose wages are being taken, so each group has its own wording. We then tested which groups produced clients.')],
    't-pages': ['More than 28 landing pages', p('They are built from shared parts, with one set of pages for each situation. A small website of service pages, with a menu of its own, surrounds them.')],
    't-ads': ['Ads on Google, Meta and Nextdoor', p('We have written more than 36 variations of ad copy. Every week we review what people searched for before they clicked. Each ad group has its own phone number.')],
    't-chat': ['Chats and page tests', p('There is a chat on the landing pages and a second one on the thank-you page. We wait until enough people have seen a test before we read its result.')],
    't-posts': ['Posts on four networks every week', p('We post on Facebook, Instagram, LinkedIn and Nextdoor, with links we can track.')],
    't-hub': ['Reports, and a hub where the firm approves everything', p('We mapped the firm\'s CRM and set up a daily performance report. The firm reviews and approves every asset in a shared marketing hub.')],
    't-ai': ['AI in the daily work', p('We use it for search-term reviews, reports, page drafts and the move from old dashboards to HubSpot stages. A person approves each result.') + to('/ai', 'See the AI pages')]
  };

  var TAYLOR = 'Contacts › Taylor Dawson';
  D.journeys = {
    '/journey/sued': {
      name: 'Sued over a debt',
      persona: { initials: 'TD', name: 'Taylor Dawson', from: 'New York, invented', about: 'Taylor owes about $17,000 on two accounts and signs up while still only worried about a lawsuit. In month ten of the program, a collection agency files one. Taylor wants to know that someone is watching the deadline.' },
      steps: [
        { title: 'Taylor finds an ad about debt lawsuits', text: 'It opens a page on that subject, with a phone number that belongs to this ad.', more: 'Taylor is behind on two debts and afraid of being sued. If Taylor calls the number on the page, the firm knows which ad led to the call.', ad: { label: 'Sponsored · sample ad', url: 'merrowfield.demo/debt-lawsuit-respond-on-time', headline: 'Sued by a Creditor? | You Have a Deadline', desc: 'Our attorneys can help you respond in time. Free review of your case. Attorney Advertising.' }, go: ['/try/visit', 'Make this visit yourself'] },
        { title: 'The form becomes a lead', text: 'HubSpot also creates a task to call within five minutes.', more: 'The list shows how each person got in touch, so the caller knows whether to expect someone who filled in the form or someone who used the chat.', where: 'Leads › New leads', shot: 'leads-now' },
        { title: 'Ten months later, Taylor has been sued', text: 'The answer deadline and the court date have moved to the top of the record.', more: 'Everything since the first form is on this one record. The court deadline card is there because one of Taylor\'s debts is in a lawsuit. Other clients don\'t see space wasted on it.', where: TAYLOR, shot: 'contact-taylor' },
        { title: 'How Taylor became a client', text: 'The deal shows the signed agreement, the plan and the first cleared payment.', more: 'The budget Taylor went through with intake on the phone is here too, so nobody has to ask about income and expenses again.', where: 'Deals › Taylor Dawson · Program', shot: 'deal-taylor' },
        { title: 'Two debts on two different paths', text: 'One is being disputed. The other is the one in the lawsuit.', more: 'Each debt moves through its own stages. The monthly payments are listed on the same tab.', where: TAYLOR + ' › Debts and program', shot: 'contact-taylor-debts' },
        { title: 'The lawsuit has a page', text: 'Served on December 11, 2026. The answer is due on January 10, 2027, and the court date is March 2.', more: 'The case number and the court are on the page as well. It links to Taylor and to the creditor.', where: 'Debts › the debt in the lawsuit', shot: 'debt-legal', go: ['/member/both', 'See this case on Taylor\'s phone'] },
        { title: 'Someone calls Taylor before court', text: 'The program has moved to the stage "Court", and its status asks for a call.', more: 'Without this, the client is usually the one who has to call and ask what happens next.', where: 'Enrollments › Taylor Dawson · Program', shot: 'enrollment-taylor' }]
    },
    '/journey/collectors': {
      name: 'Collectors calling',
      persona: { initials: 'EP', name: 'Elena Prescott', from: 'Ohio, invented', about: 'Elena has two debts, $8,000 in all, and a phone that doesn\'t stop ringing. Nobody has sued. Elena found the firm through Bing and would like to understand the options before talking to anyone.' },
      steps: [
        { title: 'Elena reads the page and a chat opens', text: 'It asks one easy question, and no phone call is needed.', more: 'The campaign "Stop the calls" has its own small website. Elena had been scrolling for a moment when the chat offered help.', go: ['/try/form-chat', 'Try the chat yourself'] },
        { title: 'The chat creates a lead, like the form does', text: 'Intake gets the same call task, and the answers are already on the contact.', more: 'HubSpot treats both ways of getting in touch alike. On this board you can see where each lead stands.', where: 'Leads › Intake board', shot: 'board-leads' },
        { title: 'Eleven payments later', text: 'Elena is a client. The record shows the next payment and how much is saved for settlements.', more: 'You can also see the payments cleared so far and the two debts in the program.', where: 'Contacts › Elena Prescott', shot: 'contact-elena' },
        { title: 'Elena asks to move a payment', text: 'The request to pay on the 15th and the firm\'s answer are both on the timeline.', more: 'Earlier steps are listed in order below it, so a colleague who picks up the phone next time can read what was agreed.', where: 'Contacts › Elena Prescott › Activities', shot: 'contact-elena-activity' },
        { title: 'Another client who has finished', text: 'All three of Felix Whitlock\'s debts are settled, and the program status is "Graduated".', more: 'Felix Whitlock is invented too. We added this record to show what the end of a program looks like.', where: 'Contacts › Felix Whitlock', shot: 'contact-whitlock' }]
    },
    '/journey/payment': {
      name: 'A payment comes back',
      persona: { initials: 'FI', name: 'Felix Ibarra', from: 'Texas, invented', about: 'Felix has three debts, $39,000 in all, and a plan of 48 monthly payments. Nine have cleared, and then the December payment came back. Felix wants to stay in the program but is embarrassed to call. Many programs end this way, with a missed payment that nobody talks about.' },
      steps: [
        { title: 'The bank returns the December payment', text: 'The reason is insufficient funds. The bank will try again on December 11.', more: 'The payment came back on December 6. In a live setup, your payment provider would send this information every day.', where: 'Program payments › Returned payments', shot: 'returned' },
        { title: 'Felix\'s record asks for a call', text: 'It has moved to the stage "Payment". The nine good payments are visible too.', more: 'Whoever opens the record sees what happened and what is needed. Knowing about the nine good payments tends to make for a kinder conversation.', where: 'Contacts › Felix Ibarra', shot: 'contact-felix-i' },
        { title: 'The team works through one short list', text: 'It has every client with a returned payment and the reason for it.', more: 'The list also shows how many payments in a row have come back and when the next one is due. A client leaves the list once the problem is solved.', where: 'Enrollments › Payment problems', shot: 'payment-problems', go: ['/member/client?as=returned', 'See Felix\'s case a month later'] },
        { title: 'HubSpot can assign these calls', text: 'The automation for returned payments is built. In the demo it is switched off.', more: 'Switched on, it would assign the call and keep following up until someone has spoken to the client. It is off because the clients here are invented.', where: 'Automation › Workflows', shot: 'workflows' }]
    },
    '/journey/intake': {
      name: 'Intake team',
      persona: { initials: 'IN', name: 'Intake specialist', from: '', about: 'Calls new leads, checks whether the firm can help and sends the agreement. The aim is to reach every new lead within minutes and to spend no time on data entry.' },
      steps: [
        { title: 'The people to call now', text: 'New leads from the form, the chat and the phone are in one list.', more: '"Chatbot Assisted" in the list means that the person also used the chat.', where: 'Leads › New leads', shot: 'leads-now' },
        { title: 'Nobody has to create the task', text: 'When a form arrives, HubSpot adds "Call new inquiry now" by itself.', more: 'It creates the lead and marks the person as one at the same time. In the demo the task has no owner. In your account it would go to whoever is on duty.', where: 'Automation › New inquiry', shot: 'workflow-new' },
        { title: 'The lead board', text: 'A lead moves from new to calling, reached, qualified and submitted.', more: 'In the demo, qualified means $6,000 or more of debt in a state the firm serves. You would set your own line.', where: 'Leads › Intake board', shot: 'board-leads' },
        { title: 'The agreement board', text: 'After the agreement goes out, the person is tracked here until the first payment clears.', more: 'The stages are sent, signed, enrolled and first payment cleared. Overdue agreements are marked, so somebody can check in with the person.', where: 'Deals', shot: 'board-deals' },
        { title: 'How the day went', text: 'Inquiries by form, chat and phone, and by ad source.', more: 'You can also see how many call attempts it took to reach people.', where: 'Dashboards › Intake', shot: 'dash-intake' }]
    },
    '/journey/legal': {
      name: 'Legal team',
      persona: { initials: 'LT', name: 'Attorney and paralegal', from: '', about: 'They handle the lawsuits against clients in the program. No answer deadline can be missed, so they want every case in one place and the closest deadline first.' },
      steps: [
        { title: 'Court cases by answer deadline', text: 'The demo has six. The one due first is at the top.', more: 'Each line has the case number, the court and the kind of problem, which can be a summons, a judgment or a garnishment.', where: 'Debts › Court cases by answer deadline', shot: 'list-court' },
        { title: 'One case, opened', text: 'The dates, the court, the case number and the balance are on one page.', more: 'It shows the original creditor and the current one. The client is one click away.', where: 'Debts › the debt in the lawsuit', shot: 'debt-legal' },
        { title: 'The client\'s page shows it too', text: 'A court deadline card appears at the top when a client has a debt in a lawsuit.', more: 'Anyone who picks up the phone sees it, including people who don\'t work on the case.', where: TAYLOR, shot: 'contact-taylor' },
        { title: 'Agreements, notices and letters', text: 'Every document has a type and a status, and is linked to the client.', more: 'Because documents are records, you can list all the ones that are still missing or waiting for a signature.', where: 'Client documents', shot: 'documents' }]
    },
    '/journey/negotiator': {
      name: 'Negotiator',
      persona: { initials: 'NG', name: 'Negotiator', from: '', about: 'Works on clients\' debts with creditors and debt buyers, account by account. Needs to know which accounts to work on today and what the other side usually accepts.' },
      steps: [
        { title: 'All 58 debts on one board', text: 'Each sample debt sits at its own stage, from enrollment to settlement.', more: 'In between are the stages for dispute, collections, lawsuit and negotiation.', where: 'Debts › Debt resolution', shot: 'board-debts' },
        { title: 'The 17 being negotiated', text: 'Each one is listed with its balance and the current offer.', more: 'The list also has the date the first settlement payment would fall due.', where: 'Debts › Debts in negotiation', shot: 'list-negotiation' },
        { title: 'What this creditor usually accepts', text: 'The page has the lowest settlement they tend to take and the longest payment term.', more: 'You also see how to reach them, their hours and every client debt they hold. If a negotiator leaves, this stays with the firm.', where: 'Companies › Cedar Recovery Group, a sample', shot: 'creditor' },
        { title: 'Whether the client can pay for it yet', text: 'Elena\'s record shows how much is saved for settlements.', more: 'With that number in view, an offer can wait until there is enough money to honor it.', where: 'Contacts › Elena Prescott', shot: 'contact-elena' }]
    },
    '/journey/service': {
      name: 'Client service',
      persona: { initials: 'CS', name: 'Client service specialist', from: '', about: 'Answers clients\' questions about payments, documents and the letters they receive. A program runs for years, and clients who feel looked after are more likely to stay in it.' },
      steps: [
        { title: 'Fifteen open requests', text: 'Each one says who it is waiting for: the firm, the client or the creditor.', more: 'Typical requests are a new payment date, help with a document or a question about a letter.', where: 'Tickets › Open client requests', shot: 'tickets', go: ['/member/both', 'See how a client sends one'] },
        { title: 'Taylor\'s request, beside Taylor\'s case', text: 'The debts, payments and documents are on the same page as the question.', more: 'The specialist can answer without looking anything up in another system.', where: 'Enrollments › Taylor Dawson · Program', shot: 'enrollment-taylor' },
        { title: 'A client asks to cancel', text: 'The status calls for a conversation before anything is closed.', more: 'The record shows what the program has achieved so far, which is worth going over with the client. Taylor Castillo is invented.', where: 'Contacts › Taylor Castillo', shot: 'contact-castillo' },
        { title: 'All clients by stage', text: 'You can see where people need attention today.', more: 'The stages include onboarding, processing, payment, legal, court and retention.', where: 'Enrollments › Client program', shot: 'board-program' }]
    },
    '/journey/money': {
      name: 'How the money moves',
      persona: { initials: 'TD', name: 'Taylor Dawson', from: 'New York, invented', about: 'Taylor enrolled $17,000 of debt and pays $300 a month. Ten of 24 payments have cleared. Your payment provider moves the money, and none of it passes through HubSpot. HubSpot keeps the record, so anyone at the firm can answer a question about it.' },
      steps: [
        { title: 'The monthly amount is agreed first', text: 'It comes from Taylor\'s income and expenses, and it is saved beside the signed agreement.', more: 'Nothing is charged until the plan is agreed.', where: 'Deals › Taylor Dawson · Program', shot: 'deal-taylor' },
        { title: 'Every payment is listed', text: 'Each has a due date, an amount and a result, which is either cleared or returned.', more: 'If Taylor asks about one particular month, the answer is on this screen.', where: TAYLOR + ' › Debts and program', shot: 'contact-taylor-debts' },
        { title: 'Fees and savings', text: 'The program page shows the fee paid so far and the money saved for settlements.', more: 'The agreed fee and the number of cleared payments are next to them.', where: 'Enrollments › Taylor Dawson · Program', shot: 'enrollment-taylor' },
        { title: 'The negotiator compares offers', text: 'What is owed, what is offered, and when the first settlement payment would be due.', more: 'The list covers every debt that is being negotiated.', where: 'Debts › Debts in negotiation', shot: 'list-negotiation' },
        { title: 'Payments that came back', text: 'There are six in the demo, with the bank\'s reason and the date of the next try.', more: 'The journey "A payment comes back" shows what the team does with this list.', where: 'Program payments › Returned payments', shot: 'returned' }]
    },
    '/journey/management': {
      name: 'Managing partner and marketing',
      persona: { initials: 'MP', name: 'Managing partner and marketing lead', from: '', about: 'They decide where to spend and what to change on the site, and they want to hear about a problem before a client does.' },
      steps: [
        { title: 'Where inquiries came from', text: 'In the demo, Google leads with 26. Bing has 15 and Meta 12.', more: 'By type, there were 32 forms, 22 phone calls and 19 chats. The page and the phone numbers collect this, so nobody types it in.', where: 'Dashboards › Intake', shot: 'dash-intake' },
        { title: 'Which of them became clients', text: 'A deal counts as won when the first payment clears.', more: 'You can send that result back to Google and Meta, so their ads look for more people like this one.', where: 'Deals', shot: 'board-deals' },
        { title: 'How current clients are doing', text: 'Clients by stage and by state, and the reasons people leave.', more: 'The dashboard also shows debts by stage.', where: 'Dashboards › Clients', shot: 'dash-clients' },
        { title: 'What the automation does', text: 'Every automation is in one list, and you can open each one and read its steps.', more: 'The status column tells you which are on and which are off.', where: 'Automation › Workflows', shot: 'workflows' },
        { title: 'Marketing can add pages', text: 'A new campaign page is put together from the same blocks as the others.', more: 'Each new page names its original, so Google knows which one to list.', go: ['/try/campaigns', 'Look at the campaign pages'] }]
    }
  };

  function st(name, count, means, next, end) { return { name: name, count: count, means: means, next: next, end: end }; }
  D.tours = {
    '/statuses': {
      title: 'Every status a person can have',
      lede: 'A person is a lead first, then a deal until the first payment clears, and after that a client in the program. Select a stage to read about it.',
      labels: { next: 'Next', count: 'In the demo account:', bar: 'Every stage, in order', prev: 'Previous stage', nextStage: 'Next stage', key: 'Dashed stages are the ways out. The small number is how many invented records are at that stage.' },
      bands: [
        { label: 'Lead', object: 'Intake', unit: 'lead', units: 'leads', shot: 'board-leads', where: 'Leads › Intake board', stages: [
          st('New lead', 8, 'A form, chat or call came in and nobody has spoken to the person yet.', 'Intake calls within five minutes.'),
          st('Calling', 7, 'Intake is trying to reach the person.', 'Five to seven attempts over about two days.'),
          st('Reached', 4, 'Intake has spoken to the person.', 'Check the debt amount and the state.'),
          st('Qualified', 4, 'The firm can help. In the demo that means $6,000 or more of debt in a state it serves, and you would set your own line.', 'Collect the details and agree on a plan.'),
          st('Submitted', 35, 'A file is created and handed over to the next board.', 'The agreement goes out.'),
          st('Not qualified', 5, 'The firm reached the person but can\'t help. The reason is recorded.', 'Over time, the reasons show which ads attract the wrong people.', 1),
          st('Dead lead', 6, 'Every call attempt was used and nobody answered.', 'You can contact the person again later if they agreed to it.', 1),
          st('Lost', 4, 'The firm could have helped, but the person declined or went silent for 14 days.', 'The reason is kept for the next conversation.', 1)] },
        { label: 'Deal', object: 'Agreement to first payment', unit: 'deal', units: 'deals', shot: 'board-deals', where: 'Deals', stages: [
          st('Agreement sent', 4, 'The service agreement is out for signature.', 'A reminder if it isn\'t signed.'),
          st('Agreement signed', 3, 'The agreement came back signed.', 'The program is checked and approved.'),
          st('Enrolled', 9, 'The program is approved and the payments are scheduled.', 'Wait for the first payment.'),
          st('First payment cleared', 14, 'The first payment arrived, and the person is now a client.', 'Send this result back to the ad platforms.', 2),
          st('Did not enroll', 5, 'The agreement fell through or the person chose another way.', 'The reason is recorded.', 1)] },
        { label: 'Client', object: 'Client program', unit: 'program', units: 'programs', shot: 'board-program', where: 'Enrollments › Client program', stages: [
          st('Onboarding', 3, 'A new client, waiting for the first payment.', 'A welcome call.'),
          st('Processing', 2, 'Payments arrive and the debts are being worked on.', 'Check-in calls at regular times.'),
          st('Payment', 2, 'A payment came back.', 'A call, then a new payment date.'),
          st('Legal', 3, 'One of the debts is in a lawsuit.', 'The answer deadline is set and watched.'),
          st('Court', 3, 'One of the debts is in court.', 'The client gets a call before the court date.'),
          st('Retention', 1, 'The client asked to cancel.', 'A conversation about what has been achieved and what is possible.'),
          st('Paused', 1, 'Payments are paused for an agreed time.', 'The program continues on the agreed date.'),
          st('Graduated', 3, 'The debts in the program are resolved and the program is done.', 'A closing letter.', 2),
          st('Cancelled', 1, 'The program ended early.', 'The reason is on file.', 1),
          st('Returned', 2, 'The agreement was signed, then the file was sent back.', 'Intake looks at it again.', 1)] }]
    }
  };
})();
