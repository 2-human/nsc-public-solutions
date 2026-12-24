/* House rules: data/content.js. `about`, `needs`, `rules` and `compare` open in the drawer.
 * Every word of "Ads, social and messages": simulated ads, native forms, posts, message threads and results. Layout and logic
 * are in media.js. All people, firms and numbers are invented. No ad account, page or phone number is connected.
 * What the screens claim about HubSpot, Google, Meta, LinkedIn and WhatsApp was checked in their help pages on 23 December 2026
 * (sources in tools/proposal/README.md). When real accounts are added to the demo, replace a screen with a picture of the real one. */
(function () {
  var D = window.HUB_DATA = window.HUB_DATA || {};
  var J = { first: 'Jordan', last: 'Ellis', name: 'Jordan Ellis', phone: '(212) 555-0147', email: 'jordan.ellis@example.com' };
  var M = { first: 'Morgan', last: 'Reyes', name: 'Morgan Reyes', email: 'morgan.reyes@example.com', job: 'HR manager', company: 'Harbor Pine Logistics', phone: '(212) 555-0171' };
  var SITE = '/debt-lawsuit-respond-on-time';
  /* invented Google results, the same numbers on both result pages: ads/build-results.py, through tools/proposal/build.py */
  var G = D.adResults;
  function google(i) { var c = G.campaigns[i]; return ['Google · ' + c.name, c.spend, c.clicks, c.steps[0], c.steps[4]]; }
  var PRO = '<span class="xl-badge">Marketing Hub Professional</span>';

  /* what HubSpot sends back to the ad platform as a person moves forward */
  function back(net, path) {
    var site = path === 'site', meta = net === 'Meta';
    return {
      net: net, start: 'Move ' + J.first + ' forward', done: 'Start again',
      idle: 'Nothing has been sent yet. Move ' + J.first + ' forward and watch.',
      stages: [
        { name: 'Inquiry', team: 'The inquiry is on the lead board.', event: site ? 'Form sent' : (meta ? 'Lead' : 'New inquiry') },
        { name: 'Qualified', team: 'Intake has called. The firm can help.', event: meta && site ? '' : 'Qualified lead', none: 'Not sent. For Meta ads that lead to a website, HubSpot sends the form, not the later stages.' },
        { name: 'Client', team: 'The first payment has cleared.', event: meta && site ? '' : 'Client', none: 'Not sent to Meta. The result is still in your own report, beside the ad.' }],
      keys: net === 'Google' ? ['The number of the ad click', 'Email and phone, scrambled'] : ['Email and phone, scrambled'],
      sent: 'Sent to ' + net, notSent: 'Stays in HubSpot', matched: 'Matched by', never: 'Never sent: the debt, the court papers, notes or anything said on a call.'
    };
  }

  D.media = {
    ui: {
      back: '← Back', restart: 'Start again', sim: 'Simulation', simHub: 'Simulated HubSpot screen', stepOf: 'Step {n} of {t}',
      safe: 'A simulation with invented people. No ad is running, and nothing you press or type is sent.',
      names: { name: 'Name', phone: 'Phone', email: 'Email', debt: 'Total debt' },
      saved: 'What HubSpot knows', about: 'About this person', activity: 'Activity', task: 'Next task',
      sponsored: 'Sponsored', submit: 'Submit', next: 'Next', required: 'Prefilled'
    },
    person: J, partner: M, first: { answer: 'I was sued', time: 'As soon as possible' },

    google: {
      route: '/media/google',
      title: 'Google ads',
      lede: 'Jordan searches for help with court papers. The ad can open your website or a short form on Google.',
      pickTitle: 'The ad opens',
      pick: [['site', 'Your website'], ['form', 'A form on Google']],
      query: 'served court papers credit card debt',
      ad: { firm: 'Merrowfield Legal', url: 'merrowfield.demo › lawsuits', title: 'Sued Over a Debt? You Have a Deadline', text: 'Find out what your court papers mean and what you can do next. Talk to a debt-defense attorney. Attorney advertising.', formCta: 'Get a call back' },
      organic: [['How to answer a debt lawsuit', 'court-help.example', 'What a summons is, where to find the deadline and how to file an answer.'], ['What happens if you ignore a summons', 'legal-answers.example', 'If nobody answers, the court can decide without hearing your side.']],
      url: SITE + '?utm_source=adwords&utm_medium=ppc&utm_campaign=respond-in-time&utm_term=served+court+papers&hsa_net=adwords&hsa_cam=2101&hsa_grp=3307&hsa_ad=5512&hsa_kw=served+court+papers&gclid=sample-click-71',
      labels: [['utm_source', 'The platform: Google Ads'], ['utm_campaign', 'The campaign'], ['utm_term', 'The search words that showed the ad'], ['hsa_…', 'HubSpot\'s own labels for the campaign, ad group and ad'], ['gclid', 'The number of this one click, used later to report the result']],
      form: { head: 'Merrowfield Legal', title: 'Get a call about your court papers', text: 'Tell us how to reach you. An intake specialist will call.', ask: 'What is happening?', options: ['I was sued', 'Collectors are calling', 'My wages are being taken'], consent: 'By submitting, you agree to our privacy policy.', done: 'Thank you. We will call you.', doneText: 'Google shows this message. The person never left the search page.' },
      paths: {
        site: [
          { name: 'Search', screen: 'search', title: 'The ad answers the search', text: 'Jordan typed a few words about court papers. Click the ad.', go: 'Click the ad' },
          { name: 'Website', screen: 'site', title: 'The page about lawsuits opens', text: 'This is the real demo website. HubSpot has added labels to the address, so it knows which ad this visit came from.', go: 'See it in HubSpot' },
          { name: 'HubSpot', screen: 'record', title: 'The record shows the ad', text: 'The campaign and the search words are next to Jordan\'s answers, where the person who calls can see them.', go: 'See what Google learns' },
          { name: 'Result', screen: 'back', title: 'Telling Google who became a client', text: 'Google knows who clicked. HubSpot can report who signed, and Google can then look for similar people.' }],
        form: [
          { name: 'Search', screen: 'search', title: 'The same search with a form', text: 'This ad has a button that opens a form on the search page. Press it.', go: 'Open the form' },
          { name: 'Form', screen: 'gform', title: 'Google fills in the contact details', text: 'They come from Jordan\'s Google account. Choose an answer and submit.', go: 'Submit the form' },
          { name: 'HubSpot', screen: 'record', title: 'HubSpot collects the form', text: 'This can take up to two hours. A form on your own website arrives right away.', go: 'See what Google learns' },
          { name: 'Result', screen: 'back', title: 'Telling Google who became a client', text: 'This works the same way for both kinds of form.' }]
      },
      record: {
        site: { source: 'Paid search · Google', props: [['Phone', J.phone], ['Email', J.email], ['Stage of the debt', 'Being sued'], ['Total debt', '$17,000'], ['State', 'New York'], ['Ad campaign', 'Respond in time'], ['Search words', 'served court papers']], activity: [['10:31 AM', 'Clicked an ad', 'Sued Over a Debt? You Have a Deadline. Campaign: Respond in time.'], ['10:31 AM', 'Viewed a page', 'Debt lawsuit: respond on time'], ['10:34 AM', 'Sent the website form', 'Six answers about the debt, plus agreement to calls and texts.']], task: 'Call Jordan Ellis. Due in 5 minutes.' },
        form: { source: 'Paid search · Google', props: [['Phone', J.phone], ['Email', J.email], ['What is happening', '{answer}'], ['Ad campaign', 'Respond in time'], ['Lead form', 'Call about court papers']], activity: [['10:32 AM', 'Filled in a Google lead form', 'Name, phone, email and one answer.'], ['Up to 2 hours later', 'Contact created in HubSpot', 'Collected from the Google Ads account.']], task: 'Call Jordan Ellis. Ask about the amount, the state and the court date.' }
      },
      back: { site: back('Google', 'site'), form: back('Google', 'form') },
      compare: [['', 'Your website', 'A form on Google'], ['What you learn', 'The debt, the stage, the state and consent', 'Contact details and a few short answers'], ['When it reaches HubSpot', 'Right away', 'Up to two hours later'], ['Effort for the person', 'About two minutes', 'A few seconds'], ['Phone number and chat', 'Both, on the page', 'Neither'], ['A good use', 'Lawsuits and other cases with a deadline', 'A test beside the website, with quick call-backs']],
      about: ['Someone with administrator access to your Google Ads account signs in from HubSpot once. Your campaigns, ads and costs then appear there, and HubSpot adds its labels to the address of each ad.', 'You choose which results go back to Google: new inquiries, qualified leads or clients.', 'An ad can bring many clicks and very few clients. You find that out when every record shows where the person came from.'],
      needs: ['An active Google Ads account that belongs to your firm. HubSpot connects single accounts and can\'t connect an agency\'s manager account.', 'An administrator of that account who signs in once.', 'Any HubSpot edition for the connection and the forms. To send results back you need Marketing Hub Starter or higher.', 'For Google\'s own form: automatic tagging switched on, and a link to your privacy policy.'],
      rules: 'Google requires a certificate for ads about debt settlement and debt management. Its page does not say how it treats law firms that defend debt lawsuits, so we settle that with Google before the first ad runs. Google also limits audiences built on money problems, which is why we plan around what people search for.'
    },

    meta: {
      route: '/media/meta',
      title: 'Facebook and Instagram ads',
      lede: 'Jordan sees an ad while scrolling. It can open your website or a form inside the app.',
      pickTitle: 'The ad opens',
      pick: [['site', 'Your website'], ['form', 'A form in the app']],
      ad: { firm: 'Merrowfield Legal', meta: 'Sponsored', text: 'Court papers do not have to mean a judgment. Find out what you can do before the deadline.', title: 'Served over a debt?', sub: 'Talk to a debt-defense attorney. Attorney advertising.', url: 'merrowfield.demo', ctaSite: 'Learn more', ctaForm: 'Get help' },
      url: SITE + '?utm_source=facebook&utm_medium=paid&utm_campaign=court-papers&hsa_net=facebook&hsa_cam=4410&hsa_grp=4421&hsa_ad=4437&fbclid=sample-click-18',
      labels: [['utm_source', 'The platform: Facebook'], ['utm_campaign', 'The campaign'], ['hsa_…', 'HubSpot\'s own labels for the campaign, ad set and ad'], ['fbclid', 'Facebook\'s number for this click']],
      form: { pages: [
        { kind: 'intro', title: 'You may have more options than you think', text: 'Answer two short questions and tell us how to reach you. An intake specialist will call.', list: ['Speak with a debt-defense firm', 'Bring your court papers to the call', 'Decide after you know your options'], go: 'Continue' },
        { kind: 'ask', title: 'Question 1 of 2', ask: 'What is happening?', key: 'answer', options: ['I was sued', 'Collectors are calling', 'My wages are being taken', 'I am behind on payments'] },
        { kind: 'ask', title: 'Question 2 of 2', ask: 'When is a good time to call?', key: 'time', options: ['As soon as possible', 'In the afternoon', 'In the evening'] },
        { kind: 'contact', title: 'Your contact details', text: 'Filled in from your Facebook profile.', go: 'Continue' },
        { kind: 'review', title: 'Check and send', text: 'Merrowfield Legal may call or text you about your request. Read the privacy policy.', tick: 'I agree to calls and texts about my request', go: 'Send' },
        { kind: 'done', title: 'Thank you, Jordan', text: 'We will call you. If your deadline is close, you can also call us now at (212) 555-0100.', go: 'Continue to HubSpot' }] },
      paths: {
        site: [
          { name: 'Ad', screen: 'feed', title: 'The ad appears between friends\' posts', text: 'Jordan wasn\'t looking for a lawyer, so the first line has to get attention. Tap "Learn more".', go: 'Tap the ad' },
          { name: 'Website', screen: 'site', title: 'The website opens', text: 'This is the real page as it looks on a phone, with the phone number for Facebook ads.', go: 'See it in HubSpot' },
          { name: 'HubSpot', screen: 'record', title: 'A full inquiry', text: 'Jordan answered six questions, so the first call can start with the case.', go: 'See what Meta learns' },
          { name: 'Result', screen: 'back', title: 'Telling Meta that the form was sent', text: 'HubSpot reports the form to Meta. What happens later stays in your own reports.' }],
        form: [
          { name: 'Ad', screen: 'feed', title: 'The same ad with a different button', text: 'Tap "Get help" and a form opens without leaving Facebook.', go: 'Tap the ad' },
          { name: 'Form', screen: 'mform', title: 'A form inside Facebook', text: 'Go through it as Jordan would. The contact details are already there.', go: 'Fill it in for me' },
          { name: 'HubSpot', screen: 'record', title: 'A short inquiry', text: 'You have a name, a number and two answers. The call has to find out the rest.', go: 'See what Meta learns' },
          { name: 'Result', screen: 'back', title: 'Telling Meta who became a client', text: 'With its own forms, Meta can receive each stage and look for people who go further than the form.' }]
      },
      record: {
        site: { source: 'Paid social · Facebook', props: [['Phone', J.phone], ['Email', J.email], ['Stage of the debt', 'Being sued'], ['Total debt', '$17,000'], ['State', 'New York'], ['Ad campaign', 'Court papers']], activity: [['7:12 PM', 'Clicked an ad', 'Served over a debt? Campaign: Court papers.'], ['7:12 PM', 'Viewed a page', 'Debt lawsuit: respond on time'], ['7:16 PM', 'Sent the website form', 'Six answers about the debt, plus agreement to calls and texts.']], task: 'Call Jordan Ellis. Due in 5 minutes.' },
        form: { source: 'Paid social · Facebook', props: [['Phone', J.phone], ['Email', J.email], ['What is happening', '{answer}'], ['Best time to call', '{time}'], ['Ad campaign', 'Court papers'], ['Lead form', 'Court papers, two questions']], activity: [['7:13 PM', 'Filled in a Facebook lead ad form', 'Name, phone, email and two answers.'], ['After the form', 'Contact created in HubSpot', 'A follow-up can start from this form.']], task: 'Call Jordan Ellis. Ask about the amount, the state and the court date.' }
      },
      back: { site: back('Meta', 'site'), form: back('Meta', 'form') },
      compare: [['', 'Regular ad, your website', 'Native ad, instant form'], ['Where it is filled in', 'On your page', 'Inside Facebook or Instagram'], ['Contact details', 'Typed by the person', 'Filled in from the profile, sometimes an old address'], ['What you learn', 'Six answers about the debt, and consent', 'A few short answers, and consent if you ask for it'], ['What else the person sees', 'Your page, phone number and chat', 'Only the form'], ['Sent back to Meta', 'The form', 'Each stage, up to client'], ['Follow-up', 'Call task within five minutes', 'Call quickly, before the person forgets']],
      about: ['One sign-in connects both Facebook and Instagram. It has to be someone who manages your firm\'s Meta business account. Ads, costs and forms then show up in HubSpot, and each instant form creates or updates a contact.', 'Instant forms are easy to send, so you get more of them, and some people hardly remember it when you call. The website asks more of people and tells you more about them.', 'We would run both for a while and compare how many clients each one brings.'],
      needs: ['A Facebook page and an ad account in the same Meta business account.', 'A person who manages both and has access to the page\'s leads.', 'Any HubSpot edition for the connection and the forms. Automatic follow-up and sending results back need Marketing Hub Starter or higher.', 'Some patience on the first day, because the first forms can take up to two hours to appear.'],
      rules: 'In the United States, Meta puts ads for financial products and services in a special category with fewer targeting choices. We confirm with Meta whether your ads belong there. The sample form does not ask how much a person owes, because Meta restricts questions about personal finances. HubSpot also says that it does not track website visits from Meta campaigns set up with the "Leads" goal. Your own website form saves the source, so those visits are still counted.'
    },

    linkedin: {
      route: '/media/linkedin',
      title: 'LinkedIn ads',
      lede: 'This ad is for people who could send you clients, such as HR managers and accountants.',
      ad: { firm: 'Merrowfield Legal', meta: 'Promoted', text: 'When an employee\'s wages are garnished, HR is often the first to know. Our two-page guide explains the paperwork and what the employee can do.', title: 'Wage garnishment: a guide for HR teams', cta: 'Download' },
      form: { title: 'Wage garnishment: a guide for HR teams', text: 'Your details come from your LinkedIn profile.', fields: [['First name', M.first], ['Last name', M.last], ['Work email', M.email], ['Job title', M.job], ['Company', M.company]], consent: 'Merrowfield Legal may contact me about this guide.', go: 'Submit', done: 'Thank you. Your guide is ready.', doneText: 'LinkedIn shows a link to the guide.' },
      paths: { form: [
        { name: 'Ad', screen: 'lifeed', title: 'Shown to HR managers', text: 'LinkedIn can choose people by job title, industry, company size and place. Press "Download".', go: 'Press Download' },
        { name: 'Form', screen: 'liform', title: 'LinkedIn fills in the form', text: 'The job title and the company come from Morgan\'s profile. One press sends it.', go: 'Submit the form' },
        { name: 'HubSpot', screen: 'record', title: 'Saved as a partner', text: 'HubSpot marks Morgan as a possible referral partner, so intake isn\'t asked to call about a debt.', go: 'See what happens later' },
        { name: 'Referral', screen: 'refer', title: 'Morgan sends someone to you', text: 'The new client is linked to Morgan, and through Morgan to the ad.' }] },
      record: { form: { who: 'partner', source: 'Paid social · LinkedIn', props: [['Work email', M.email], ['Job title', M.job], ['Company', M.company], ['Type', 'Referral partner'], ['Ad campaign', 'HR teams, New York'], ['Lead form', 'Wage garnishment guide']], activity: [['Tuesday', 'Filled in a LinkedIn lead gen form', 'Five details from the profile.'], ['Tuesday', 'Contact and company linked', 'Harbor Pine Logistics.']], task: 'Send the guide and offer a short call for the HR team.' } },
      refer: { title: 'Referred clients', from: 'Referred by', list: [['Avery Collins', 'Wage garnishment', 'Client, program month 2'], ['Riley Novak', 'Being sued', 'Qualified, agreement sent']], note: 'Invented example. LinkedIn can receive a stage change, such as "Client", when you choose to send it.' },
      about: ['An account manager of your LinkedIn ad account signs in from HubSpot. The same person needs a leads role on your company page. The email field in the form has to be required, because HubSpot uses it to recognize people.', 'Partners go to a list of their own and get different emails and tasks from people who need help.', 'Clicks on LinkedIn usually cost more than elsewhere. That can still be worth it if one HR department sends you several people over time, and HubSpot will show you whether it does.'],
      needs: ['A LinkedIn ad account and a company page for your firm.', 'A person who is account manager on the first and can manage leads on the second.', 'Any HubSpot edition for the connection and the forms. Marketing Hub Starter or higher to send results back.'],
      rules: 'Check your state bar\'s rules on referrals before you offer partners anything in return. The guide in this example is information and has no conditions.'
    },

    social: {
      route: '/media/social',
      title: 'Posts and comments',
      lede: 'Plan a post for all your pages, then answer the comment it gets.',
      steps: [
        { name: 'Write', title: 'Choose a post', text: 'Switch a network on or off and the preview changes with it.', go: 'Schedule it' },
        { name: 'Schedule', title: 'It is on the calendar', text: 'A colleague or an attorney can read it before Thursday.', go: 'Go to Thursday' },
        { name: 'Comment', title: 'Someone comments', text: 'The comment arrives in HubSpot, whichever network it was written on. Choose a reply.', go: 'Reply for me' },
        { name: 'Result', title: 'What the post led to', text: 'The link in it is tracked. When someone who clicked it writes to you, the post is on their record.' }],
      nets: [['fb', 'Facebook', 'Merrowfield Legal'], ['ig', 'Instagram', 'merrowfieldlegal'], ['li', 'LinkedIn', 'Merrowfield Legal']],
      posts: [
        { name: 'Court papers', img: 'what-writing.jpg', text: 'Served with court papers over a debt? Write down the day you got them and keep the envelope. The deadline to answer is on the first pages, and it matters.', link: 'What to do after you are served' },
        { name: 'Ask for proof', img: 'why-desk.jpg', text: 'You can ask a debt collector to show what you owe and to whom. Ask in writing and keep a copy of your letter.', link: 'How to ask for proof of a debt' },
        { name: 'Calls at night', img: 'who-phone.jpg', text: 'Under federal law, debt collectors generally may not call before 8 AM or after 9 PM, your time. Keep a note of every call that comes outside those hours.', link: 'What collectors may not do' }],
      foot: 'Attorney advertising. General information, not legal advice.',
      words: { choose: 'Post', where: 'Publish to', preview: 'Preview', none: 'Switch on at least one network.', link: 'hubs.li/sample', igLink: 'Link in profile', igNote: 'Links in Instagram captions cannot be tapped, so the preview points to your profile instead.', cal: 'January 2027', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], planned: 'Planned', others: ['Office hours', 'Meet the team', 'Know your rights', 'Client question'], at: 'Thursday, 9:00 AM', inbox: 'Comments', commenter: 'Sam Porter', comment: 'I got papers last week but the debt is not even mine. Do I still have to answer?', replyTitle: 'Reply as Merrowfield Legal', replies: ['Hi Sam, please do not ignore the papers, even if you think the debt is not yours. We cannot discuss a case in public. Send us a private message or call (212) 555-0100.', 'Hi Sam, thank you for asking. A lawsuit usually needs an answer either way. Please message us privately so we can look at your situation.'], replied: 'Reply published on {net}', assign: 'Link Sam to a contact', assigned: 'Linked to Sam Porter, new contact', results: [['People who saw it', '1,840'], ['Link clicks', '46'], ['Comments', '7'], ['Inquiries', '2']], resultNote: 'Sample numbers for one post.', record: 'Sam Porter · Source: organic social, {net} · Sent the website form on Friday' },
      about: ['HubSpot can publish to Facebook, Instagram, LinkedIn, X, YouTube and TikTok from one calendar. Comments and mentions come back to one list, where you can reply and link the person to a contact.', 'People often read a firm\'s posts for weeks before they write. The source on the record tells you whether the posts had anything to do with it.'],
      needs: ['Marketing Hub Professional or higher for publishing, comments and Instagram messages.', 'A Facebook page, a LinkedIn page and an Instagram business account linked to the Facebook page.', 'An administrator of each page who signs in once. Facebook asks for this again every 90 days.'],
      rules: 'A public reply is a public statement by a law firm. The sample replies give no advice on a case and ask the person to write privately.'
    },

    inbox: {
      route: '/media/inbox',
      title: 'WhatsApp and Messenger',
      lede: 'You see the person\'s phone next to your team\'s inbox. Play the conversation with the button, or type in either one.',
      pickTitle: 'The person writes on',
      pick: [['wa', 'WhatsApp', 'Jordan already sent your website form'], ['ms', 'Facebook Messenger', 'Casey found your Facebook page']],
      labels: { title: 'Conversations', box: 'New inquiries', person: 'The person\'s phone', team: 'Your team, in HubSpot', typeThem: 'Type as {n}', typeUs: 'Reply as Merrowfield Legal', send: 'Send', unknown: 'Unknown visitor', contact: 'Contact', none: 'No contact yet', empty: 'No message yet', open: 'Free reply open: {h} left', human: 'Automatic messages have stopped. A person can still reply: {h} left', closed: 'Free reply closed', closedHint: { wa: 'More than 24 hours have passed. Only an approved template can be sent.', ms: 'More than 7 days have passed. Call or email instead.' }, template: 'Approved template', auto: 'Automatic', you: 'Alex, intake', again: 'Play it again', done: 'That is the whole conversation.', later: { wa: 'One day later', ms: 'One day later', wk: 'One week later' } },
      others: [['Website chat', 'Avery C.', 'Yes, that is right'], ['Form', 'Riley N.', 'New form inquiry'], ['Email', 'Taylor D.', 'Re: your documents']],
      wa: {
        app: 'WhatsApp', name: 'Jordan', head: 'Merrowfield Legal', sub: 'Business account', hours: 24,
        script: [
          { by: 'them', text: 'Hello. I was handed court papers on Friday. They say I owe $17,000. Do I have to answer?', go: 'Send Jordan\'s message', tell: ['The message reaches your team', 'It lands beside the website chats, where everyone on intake can see it.'], contact: { how: 'Matched by phone number', rows: [['Phone', J.phone], ['Debt', '$17,000, being sued'], ['First contact', 'Website form, Google ad'], ['Agreed to WhatsApp', 'Yes, on the form']] } },
          { by: 'us', text: 'Hello Jordan, this is Alex at Merrowfield Legal. I have your form here, thank you. Please do not ignore the papers. Is there a date on the first page?', go: 'Reply from HubSpot', tell: ['Alex can see who this is', 'HubSpot recognized the phone number, so the form and the ad are on the right.'] },
          { by: 'them', text: 'It says 20 days. I got them on January 8.', go: 'Send Jordan\'s answer', tell: ['The conversation stays on the record', 'An attorney who opens Jordan\'s page tomorrow can read every line.'] },
          { by: 'us', text: 'Thank you. I will show this to an attorney today. Can we call you tomorrow at 2 PM?', go: 'Reply from HubSpot', tell: ['Alex has 24 hours to reply freely', 'WhatsApp starts that clock after each message from the person. It is shown above the reply box.'], task: 'Call Jordan, Wednesday 2 PM' },
          { by: 'time', key: 'wa', go: 'Let a day pass', tell: ['The 24 hours are over', 'Jordan didn\'t answer. From now on, WhatsApp only accepts a message it has approved in advance.'] },
          { by: 'tpl', text: 'Hello Jordan, this is a reminder of your call with Merrowfield Legal today at 2 PM. Reply here if you need another time.', go: 'Send an approved reminder', tell: ['An approved reminder', 'Jordan agreed to WhatsApp messages, and WhatsApp has approved this text. HubSpot can also send it by itself before each call.'] },
          { by: 'them', text: 'Thank you, 2 PM is fine.', go: 'Send Jordan\'s answer', tell: ['The clock starts again', 'Jordan\'s answer gives you another 24 hours.'] }]
      },
      ms: {
        app: 'Messenger', name: 'Casey', head: 'Merrowfield Legal', sub: 'Law firm', hours: 24,
        script: [
          { by: 'them', text: 'Hi, do you help when debt collectors call me at work?', go: 'Send Casey\'s message', tell: ['A stranger writes to your page', 'Messenger doesn\'t pass on an email address or a phone number, so HubSpot can\'t tell who this is yet.'], contact: { how: 'Not linked to a contact', rows: [['Came from', 'Facebook page']] } },
          { by: 'auto', text: 'Thank you for writing to Merrowfield Legal. A person will answer soon. In case we get cut off, what are your email address and phone number?', go: 'Let the automatic reply answer', tell: ['An automatic reply asks how to reach Casey', 'It works at night too. Messenger limits how long you can answer, so it helps to get a phone number early.'] },
          { by: 'them', text: 'casey.monroe@example.com, (646) 555-0163', go: 'Send Casey\'s answer', tell: ['Now there is a contact', 'The email address links the conversation to a contact. If Casey ever sent a form, that is there too.'], contact: { how: 'Linked by email address', name: 'Casey Monroe', rows: [['Email', 'casey.monroe@example.com'], ['Phone', '(646) 555-0163'], ['Came from', 'Facebook page'], ['Stage', 'New lead']] } },
          { by: 'us', text: 'Thank you, Casey. There are limits on calling people at work, and an attorney can tell you what applies to you. When did they last call?', go: 'Reply from HubSpot', tell: ['Alex takes over', 'Casey sees the answer in Messenger, under your firm\'s name.'] },
          { by: 'them', text: 'Yesterday, twice. My manager picked up.', go: 'Send Casey\'s answer', tell: ['Details for the case', 'The dates of the calls are written down in Casey\'s own words.'], task: 'Call Casey today' },
          { by: 'time', key: 'ms', go: 'Let a day pass', tell: ['Automatic messages stop after 24 hours', 'A person on your team can still answer for up to seven days after Casey\'s last message.'] },
          { by: 'us', text: 'Hi Casey, we tried to call you this morning. Is there a better time to reach you?', go: 'Reply from HubSpot', tell: ['A person can still reply', 'Alex wrote this one, so Messenger allows it.'] },
          { by: 'time', key: 'wk', go: 'Let a week pass', tell: ['Messenger is closed', 'You can\'t write there anymore. You can still call, because the first reply asked for a phone number.'] }]
      },
      compare: [['', 'WhatsApp', 'Facebook Messenger'], ['What you connect', 'A business phone number', 'Your Facebook page'], ['How HubSpot recognizes the person', 'By phone number', 'After the person gives an email address'], ['Free replies', '24 hours after their last message', '24 hours, and up to 7 days when a person replies'], ['After that', 'Approved templates, if the person agreed', 'Phone or email'], ['HubSpot edition', 'Marketing or Service Hub Professional', 'Depends on how many people answer'], ['Good to know', 'Your number can stay in the WhatsApp Business app on a phone', 'Collect the phone number early']],
      about: ['WhatsApp needs a business number and Messenger needs your Facebook page. Each is connected once, and the messages follow the same people and office hours as the website chat.', 'Without a shared inbox, messages sit on one person\'s phone. If that person is off, nobody answers, and the firm has no copy of what was said.'],
      needs: ['WhatsApp: a phone number, a Meta business account and its administrator, plus a HubSpot super admin.', 'WhatsApp templates: written with you and sent to Meta for approval. HubSpot includes 1,000 template messages a month. Your form also needs a line where people agree to WhatsApp messages.', 'Messenger: a Facebook page administrator who signs in once.', 'Instagram messages are answered in HubSpot too, in the social tool from the previous page, not in this inbox.'],
      rules: 'WhatsApp does not accept debt collection businesses. Your firm defends people against them, but the two can look alike to a reviewer, so we ask Meta to confirm before you print the number anywhere. Meta has paused marketing messages to US numbers since April 2025, so plan to use WhatsApp for answers and reminders.'
    },

    results: {
      route: '/data/results',
      title: 'What each ad cost',
      lede: 'Five campaigns, compared in three ways.',
      pickTitle: 'Compare the cost of',
      pick: [['cpc', 'A click'], ['cpi', 'An inquiry'], ['cpa', 'A client']],
      say: { cpc: 'The Facebook ad to the website has the cheapest clicks.', cpi: 'The instant form has the cheapest inquiries, because it is so quick to send.', cpa: 'The Google campaign about lawsuits has the cheapest clients, although its clicks cost the most.' },
      head: ['Campaign', 'Spent', 'Clicks', 'Inquiries', 'Clients', 'Cost per client'], low: 'Lowest', chart: 'Cost for each campaign, lowest first', sample: 'Invented numbers for 13 sample weeks. They show how the report works, not what to expect.',
      rows: [google(0), google(1), ['Meta · Court papers, website', 3600, 1770, 57, 5], ['Meta · Court papers, instant form', 2700, 960, 108, 3], ['LinkedIn · HR teams', 1350, 112, 13, 1]],
      about: ['HubSpot reads the costs from your ad accounts. Inquiries are contacts with a source, and a client is counted for the ad that started it when the first payment clears.', 'With these numbers you can move money to the campaigns that bring clients, and explain the decision.'],
      note: 'Phone calls need call tracking that is connected to HubSpot. Without it, a caller has a source only when someone on your team records it.',
      needs: ['Costs and results by campaign: the ads tool, in every HubSpot edition.', 'Reports that give credit to several ads for one client: Marketing Hub Professional or higher.', 'Results sent back to the platforms: Marketing Hub Starter or higher. The edition sets how many kinds of results you can send.']
    },

    clients: {
      route: '/data/clients',
      title: 'From click to client',
      lede: 'What happened to the people who came from seven Google campaigns, up to the first payment.',
      pickTitle: 'Show', all: 'All seven',
      pick: [['all', 'All seven']].concat(G.campaigns.map(function (c) { return [c.id, c.name]; })),
      say: '{inquiries} people asked for help, and {clients} became clients.', spent: '{spend} spent on {clicks} clicks, {each} a click',
      steps: ['Asked for help', 'Fits what the firm does', 'Qualified by intake', 'Agreement sent', 'First payment cleared'],
      each: '{v} each', tip: ['Cost for each', 'Of the step before'],
      more: 'Search words and reasons',
      sample: 'Invented numbers for 13 sample weeks. They show how the report works, not what to expect.',
      tabs: ['Ad groups', 'Search words', 'Why some did not qualify'], groupHead: ['Spent', 'Inquiries', 'Clients'], wordHead: ['Clicks', 'Inquiries'],
      lostNote: 'Intake picks the reason in HubSpot when it closes an inquiry. If many people are turned away for the same reason, the ad or its page may need to say more.',
      stepsTab: 'Each step',
      record: [['Asked for help', 'The website form is sent, or the chat has a name and a way to reach the person.', 'generate_lead'], ['Fits what the firm does', 'The answers say $6,000 or more, unsecured, in a state the firm serves. HubSpot marks this without anyone looking.', 'marketing_qualify_lead'],
        ['Qualified by intake', 'A person has called and moved the inquiry to Qualified.', 'qualify_lead'], ['Agreement sent', 'The deal reaches Agreement sent.', 'send_contract'], ['First payment cleared', 'The deal reaches First payment cleared.', 'close_convert_lead']],
      when: 'Recorded when', event: 'Name in Google Analytics',
      about: ['Google knows what a click cost. HubSpot knows who called, who qualified and who paid. The link that opened the website carries the campaign, the ad group and the search words, and HubSpot keeps them on the person\'s record, so the two can be read together.', 'An ad can bring many inquiries and few clients. You see that here at the step where people drop out.'],
      note: 'The cost of a click and of an inquiry sits near averages LocaliQ published for legal and bankruptcy ads in the United States, measured in 2022 and 2023. Everything after the inquiry is our own invention. The ads have never been shown.',
      needs: ['An active Google Ads account that belongs to your firm.', 'The pipelines and the website from this proposal. Each step is recorded while intake does its normal work.', 'The steps can also go to Google Analytics, and from there to Google Ads. We set that up in your accounts.']
    }
  };

  /* the introduction page, drawn by views.js like the other pages */
  var P = D.parts;
  D.pages['/media'] = {
    title: 'Ads, social and messages',
    lede: 'You see each ad or message from both sides, the person\'s and your team\'s. These are simulations, because the demo firm doesn\'t advertise. What the ads cost and bring in is under "Data and reporting".',
    body: P.go([['/media/google', 'Google ads', 'Your website, or a form that opens on Google.'], ['/media/meta', 'Facebook and Instagram ads', 'The same ad with your website or a form in the app.'], ['/media/linkedin', 'LinkedIn ads', 'For HR teams and others who could send you clients.'],
        ['/media/social', 'Posts and comments', 'One calendar for every page, and one list of comments.'], ['/media/inbox', 'WhatsApp and Messenger', 'Answered in the same inbox as the website chat.']]) +
      P.ask([['media-real', 'What is real here?'], ['media-connect', 'What each connection brings into HubSpot'], ['media-words', 'A few terms']])
  };
  D.info['media-real'] = ['What is real here?', P.p('The demo website that opens after a click is real. The ads, posts and messages are simulations, because the demo firm is invented and has no running ads, pages or WhatsApp number. We built them from HubSpot\'s and the platforms\' own documentation, as it stood in December 2026.', 'In your project, we connect your accounts and test each path with a real ad and a real message before you rely on it.')];
  D.info['media-connect'] = ['What each connection brings', [['Google Ads', 'Campaigns, costs, clicks, and leads from Google\'s own forms.', 'Inquiries, qualified leads and clients.'], ['Facebook and Instagram ads', 'Campaigns, costs, clicks, and leads from instant forms.', 'Forms, and for instant forms also the later stages.'], ['LinkedIn ads', 'Campaigns, costs, clicks, and leads from lead gen forms.', 'Stage changes, such as "Client".'], ['Facebook, Instagram and LinkedIn pages ' + PRO, 'Posts, comments, mentions and results.', 'Posts and replies.'], ['WhatsApp <span class="xl-badge">Professional</span>', 'Messages, matched by phone number.', 'Replies and approved templates.'], ['Facebook Messenger', 'Messages to your page.', 'Replies.']].map(function (r) { return '<h3>' + r[0] + '</h3><p>Comes in: ' + r[1] + '<br>Can go back: ' + r[2] + '</p>'; }).join('')];
  D.info['media-words'] = ['A few terms', P.ul(['<b>Regular ad:</b> a click opens your website.', '<b>Native form:</b> a form that opens inside Google, Facebook or LinkedIn, with the contact details already filled in.', '<b>Organic:</b> posts you do not pay for.', '<b>Template:</b> a message WhatsApp has approved in advance.'])];
})();
