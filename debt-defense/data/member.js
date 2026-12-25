/* House rules: data/content.js. Every word of "Member area and app". Layout and logic are in member.js, one folder up. The words on the
 * client's own screens are not here: they come from the demo's member area (website/theme/.../js/member-*.js), through src/app.
 *
 * What is real, checked on 25 December 2026 (hubspot/docs/member-sign-in.md, hubspot/docs/referral-credit.md): the member area and the
 * invitation page on the demo website, and the referral workflows. The phone app is a prototype. Correct the states here when that changes. */
(function () {
  var D = window.HUB_DATA, P = D.parts;

  D.media.client = {
    route: '/member/client', ui: { safe: 'Invented people. What you do here stays on this page and is gone when you reload it.' }, badge: '',
    title: 'Use it as a client',
    lede: 'Sign-in is already done. Open anything, write a message, send a photo or a PDF, and see what reaches the firm.',
    pickTitle: 'Client',
    pick: [['court', 'Taylor, in court'], ['returned', 'Felix, payment came back'], ['started', 'Owen, just started'], ['invited', 'Elena, invited someone'], ['friend', 'Riley, got a link']],
    placeTitle: 'Seen on', places: [['phone', 'The phone'], ['web', 'The website']],
    people: {
      court: { key: 'p014', title: 'Taylor\'s case', text: 'Taylor was sued and has to send in the court papers.' },
      returned: { key: 'p031', title: 'Felix\'s case', text: 'It is January, and Felix\'s payment came back because the card has expired.' },
      started: { key: 'p006', title: 'Owen\'s case', text: 'Owen joined this month and is waiting for the first payment to clear.' },
      invited: { key: 'p059', title: 'Elena\'s case', text: 'Elena invited a friend who is now a client too. Look under Payments.' },
      friend: { key: 'p059', who: 'friend', title: 'Riley\'s invitation', text: 'Riley isn\'t a client. Elena sent a link, and it opens the same questions the website asks.' }
    },
    say: { phone: 'Under "Make something happen" you can play the firm.', website: 'These are the same records. A message you sent on the phone is here as well.', invitation: 'This is the page the link opens in a browser. Nobody has to install an app.' },
    urls: { website: 'merrowfield.2-human.com/my-case', invitation: 'merrowfield.2-human.com/invite' },
    about: ['The phone and the website show the same screens and the same records. If a client asks for a new payment day on the phone, the website knows it a moment later, and so does your team.', 'Everything a client reads comes from fields your team already keeps in HubSpot: the court date, the next payment, the status of a debt. The status is put into plain words. "Awaiting Validation Response", for example, reads "We asked them to prove the debt".', 'An alert on a locked phone says only that there is an update. Nobody who picks up the phone learns that the owner has a debt.'],
    note: 'The member area works on the demo website. The phone app is a prototype with the same screens, and it isn\'t in an app store.',
    needs: ['The Enterprise edition of HubSpot\'s Content Hub, for private pages with sign-in and for the part that saves what clients send.', 'Your word on who gets access first. We would start with a small group of clients.', 'For the phone app, a developer account of your own with Apple and with Google.'],
    rules: 'We never ask for card or account numbers in the member area. A client who needs to change them is asked to call. Before launch, your attorneys read every sentence a client can see.'
  };

  D.media.both = {
    route: '/member/both', ui: { safe: 'Taylor is invented, and so is the lawsuit. Nothing is sent.' }, badge: '',
    title: 'One case, seen from both sides',
    lede: 'You see Taylor\'s phone, and with every step what your team would find in HubSpot.',
    frame: 'Taylor\'s phone, with what the firm sees',
    steps: [
      { name: 'Open', play: 'home', title: 'Taylor opens the app', text: 'The two court dates are at the top. The firm has asked for photos of the papers Taylor was served.', go: 'Send the papers' },
      { name: 'Papers', play: 'papers', title: 'Four photos reach the attorney', text: 'HubSpot files them under the right debt and opens a ticket for Nora, the attorney on this case.', go: 'Nora answers' },
      { name: 'Answer', play: 'answer', title: 'Nora writes back in HubSpot', text: 'Taylor\'s phone shows an alert. It doesn\'t say what the message is about, because the phone may be lying on a table at work.', go: 'The court moves the date' },
      { name: 'Court date', play: 'date', title: 'The new date is on the phone', text: 'Someone at the firm changed one field on the debt. Taylor sees the new date and a short note from Nora.', go: 'Ask for another payment day' },
      { name: 'Payment', play: 'payment', title: 'Taylor asks to move a payment', text: 'Client service gets the request with both dates. The payment stays where it is until someone confirms.' }],
    about: ['Your team works in HubSpot and nowhere else. An attorney answers on the ticket, a paralegal changes the court date on the debt, and the client\'s screen follows.', 'A client\'s request always lands with a person. The ticket goes to whoever looks after that part of the case.', 'Some things a client can\'t do alone. Accepting an offer takes a typed name and then a call from the negotiator, who confirms it in writing.'],
    note: 'On the demo website, messages, photos, PDFs, payment requests and alert choices are saved in HubSpot exactly like this. Alerts on a phone need the app.',
    needs: ['A name for each role in a case, so that every request has someone to go to.', 'An agreed time to answer. Clients who write expect a reply the same day or the next.']
  };

  D.media.invite = {
    route: '/member/invite', ui: { safe: 'Elena and Jordan are invented, and so are the amounts.' }, badge: '',
    title: 'When a client invites someone',
    lede: 'Elena shares a link. Follow it to the first payment, and to the credit on Elena\'s own.',
    pickTitle: 'Credit', pick: [['five', '5% of each payment'], ['ten', '10%'], ['off', 'No credit']], percent: { five: 5, ten: 10, off: 0 },
    payment: 300, none: 'Nothing yet', fresh: 'New',
    cards: [['elena', 'Elena\'s phone'], ['jordan', 'Jordan\'s browser'], ['hub', 'HubSpot', 'hub'], ['ga', 'Analytics', 'ga']],
    steps: [
      { name: 'Link', title: 'Elena shares a link', text: 'It goes out in Elena\'s own text message. The firm doesn\'t write to anyone and doesn\'t learn who received it.', go: 'Open the link',
        adds: [['elena', 'Link shared', 'In a text message']] },
      { name: 'Questions', title: 'Jordan answers the questions', text: ['They are the ones on your website form. A box that starts empty asks whether Elena may get a credit.', 'They are the ones on your website form. Nothing is said about a credit.'], go: 'Call Jordan',
        adds: [['jordan', 'Questions sent', 'Three short steps'], ['hub', 'Contact and lead: Jordan Pike', 'Source: Client invitation, from Elena'], ['hub', 'Task to call', 'With the answers beside it'], ['ga', 'New inquiry', 'Form: client invitation. No name goes along']] },
      { name: 'Agreement', title: 'Jordan becomes a client', text: 'Intake calls, checks for a conflict of interest and sends the agreement. An invited person gets the same review as anyone else.', go: 'Jordan\'s first payment',
        adds: [['hub', 'Deal: Agreement signed', 'Same board as every other client'], ['ga', 'Agreement sent', 'send_contract']] },
      { name: 'Payment', title: 'Jordan\'s payment clears', text: ['{percent}% of {payment} is {credit}. Elena sees the amount and the date, and nothing about Jordan.', 'Jordan pays {payment}. Elena hears nothing about it.'], go: 'Elena\'s next payment',
        adds: [['jordan', '{payment} paid', 'First payment'], ['hub', 'Program payment: Cleared', '{payment} from Jordan'], ['hub', 'Referral credit: {credit}', '{percent}%, ready to use', 1], ['elena', 'You have a credit of {credit}', 'It comes off the next payment', 1], ['ga', 'New client', 'close_convert_lead']] },
      { name: 'Credit', title: ['Elena pays {pays}', 'Elena pays the usual {payment}'], text: ['The credit is taken off before the payment is collected. The person who runs payments gets the lower amount as a task, until your processor is connected.', 'Without a credit an invitation is simply a way to pass on a name. Many firms will want it that way.'],
        adds: [['elena', ['{pays} paid', '{payment} paid'], ['After {credit} of credit', 'As every month']], ['hub', 'Task: collect {pays}', 'Five days before the payment', 1], ['hub', 'Referral credit: Used', 'With the payment it was used on', 1]] }],
    about: ['The percent is one field on one record in HubSpot, and you can change it at any time. A new percent counts for payments that clear afterward. You can also set a different one for a single client, or limit the credit to a number of payments.', 'A credit never takes off more than your own fee in that payment, so the money Elena saves for settlements stays whole. If Jordan\'s payment comes back, a credit that hasn\'t been used is cancelled.', 'Elena lives in Arizona in this example. The credit works only between people in the states on your list.'],
    note: 'The invitation page and the five workflows run in the demo account, tried with invented records.',
    needs: ['Your attorneys\' decision on whether to offer a credit at all, and in which states.', 'HubSpot\'s Data Hub, Professional edition or higher, for the automation that works out the credit.', 'A payment processor that can collect a different amount for one payment.'],
    rules: 'Many states don\'t let a lawyer give anything of value for a recommendation. The credit therefore stays off until your attorneys choose the states. The invitation works without it.'
  };

  D.media.membermap = {
    route: '/member/connected', ui: { safe: 'Click a box or a line to read about it.' }, badge: '',
    title: 'How it is connected',
    lede: 'Clients, invited people and your team all meet in HubSpot.',
    map: 'Map of the member area, the app and HubSpot',
    also: ['/data/connected', 'See how clients find you in the first place'],
    platforms: {
      member: { name: 'Member area', by: 'hubspot', owner: 'Hosted on HubSpot', text: 'Private pages on your website. A client signs in with an email address and a password and sees one case, their own.', go: [['/member/client', 'Use it as a client']] },
      phoneapp: { name: 'Phone app', owner: 'A prototype', text: 'The same screens and the same records in an app. What it adds is an alert on the phone when something happens.', go: [['/member/both', 'Follow one case on the phone']] },
      invited: { name: 'Invitation page', by: 'hubspot', owner: 'Hosted on HubSpot', text: 'A public page with the questions from your website form. Someone gets there with a client\'s link and needs no account.', go: [['/member/invite', 'Follow an invitation']] },
      team: { name: 'Your team', owner: 'Attorneys, negotiators, client service and payments', text: 'They work on tickets, tasks and records in HubSpot. Nobody needs a second system to answer a client.', go: [['/journey/service', 'A day in client service'], ['/journey/legal', 'Follow the legal team']] },
      payer: { name: 'Payment processor', owner: 'The company that collects the payments', text: 'It moves the money and reports what cleared and what came back. No card or account number is kept in HubSpot or shown in the member area.', go: [['/journey/payment', 'A payment that comes back']] }
    },
    links: {
      mSee: ['hub', 'member', 'The case', 'works', 'Debts, court dates, payments, messages, and the documents your team marked to be shown.', 'Every time a page opens. There is no copy that could be out of date.', 'We signed in as the invented client Taylor, and every screen showed Taylor\'s records.'],
      mAsk: ['member', 'hub', 'Requests', 'works', 'Messages, photos or PDFs with their type, questions about an offer, a new payment day and the alerts a client wants.', 'At once. Each request is checked first: is this person signed in, and is this record theirs?', 'We sent a message, a photo and a payment request and found them in HubSpot. Asking for another client\'s record was refused.'],
      mSame: ['phoneapp', 'hub', 'Same records', 'yours', 'What the member area sends and shows, plus the alerts.', 'At once.', 'The app is a prototype and isn\'t connected. We would build it once clients use the member area.'],
      mShare: ['member', 'invited', 'Link', 'works', 'A code that says who invited, and the client\'s first name for the greeting. Both are taken out of the address when the page opens.', 'When a client shares it.', 'Each new client gets a code by itself.'],
      mForm: ['invited', 'hub', 'Answers', 'works', 'The answers, who invited, and whether that client may get a credit.', 'As soon as the questions are sent.', 'An invented person came through the page. The lead, the stage and the call task appeared by themselves.'],
      mVisit: ['invited', 'ga', 'Visits', 'ready', 'That the questions were started and sent. No name, no answer and no code.', 'During the visit, once the person has allowed cookies.', 'The measuring is in place. Nobody outside our tests has used a link yet.'],
      mUse: ['hub', 'ga', 'Use', 'works', 'Which screens and buttons a client uses, under a random code. No name, no amount and nothing about the case.', 'Only after that client has said yes in the member area. A no stops it at once.', 'We signed in as the invented client Taylor and said yes. The opened screen appeared in the live view of Analytics, without a name, a country or a city.'],
      mTasks: ['hub', 'team', 'Tasks', 'works', 'A ticket or a task with the client\'s words, for the person who looks after that part of the case. The answer goes back the same way.', 'As soon as a client writes.', 'The demo has invented team members, and each record belongs to one of them.'],
      mCount: ['hub', 'reports', 'Counts', 'ready', 'Who signed in, what clients ask for, payments with a new day, and invited people who became clients.', 'Whenever a report is opened.', 'The demo account has a dashboard with nine reports for this. Only one invented client can sign in, so most of them are close to empty.'],
      mPaid: ['payer', 'hub', 'Payments', 'yours', 'Which payments cleared, which came back and why. In return it gets the amount to collect.', 'As often as your processor reports, usually daily.', 'The demo\'s payments are invented, and no processor is connected.']
    },
    about: ['The member area has no line of its own to Analytics, because nothing of Google\'s runs on a page that shows a case. If a client agrees to statistics, HubSpot passes on which screens were opened, in words as general as "case" and "payments". A random code on the contact lets your team, and nobody else, see whose visits they were.', 'None of it can be used for ads. Google doesn\'t let firms that help with debt advertise to people based on what they did on a page, and a list of clients is the last thing to hand over.', 'The invitation page is different. The people there aren\'t clients yet, so it is measured like the rest of your website, and only after they allow cookies.'],
    note: 'We also keep HubSpot\'s own visitor tracking and the chat out of the member area.',
    needs: ['Your attorney\'s word on whether clients should be asked about statistics at all. The member area works the same without them.', 'The list of people at the firm who answer clients.', 'A word with your payment processor about what it can report.']
  };

  D.media.memberreports = {
    route: '/member/reports', ui: { safe: 'Invented numbers for a firm with 214 clients. They show what can be counted, not what to expect.' }, badge: '',
    title: 'What you can measure',
    lede: 'Four questions the member area can answer, and the field in HubSpot behind each number.',
    pickTitle: 'About', pick: [['use', 'Who uses it'], ['ask', 'What clients ask for'], ['pay', 'Returned payments'], ['invites', 'Invitations']],
    invented: 'Invented numbers', head: ['', 'Clients', 'Counted from'],
    views: {
      use: { name: 'Who uses the member area', text: 'The last line is a list to work through. Those clients may not know that the member area exists.', rows: [['Have access', 214, 'The access group in HubSpot'], ['Signed in at least once', 163, 'Contact field "Registered member"'], ['Opened it in the last 30 days', 118, 'Contact field with the last visit to a private page'], ['Never signed in', 51, 'Have access, and not a registered member']] },
      ask: { name: 'Requests in the last 30 days', head: 'Requests', text: 'If one kind of question keeps coming up, a sentence on the right screen may answer it for everyone.', rows: [['Messages', 84, 'Ticket field "Request type"'], ['Letters and court papers', 27, 'Ticket field "Request type"'], ['Questions about an offer', 19, 'Ticket field "Request type"'], ['Another payment day', 16, 'Ticket field "Request type"']], go: ['/journey/service', 'See how client service handles them'] },
      pay: { name: 'Payments that came back in the last 30 days', head: 'Payments', text: 'Fourteen of these have a new day, so client service has eight calls to make.', rows: [['Came back', 22, 'Program payments with the status "Returned"'], ['Have a new day', 14, 'Payment field "Re-try on"'], ['Still need a call', 8, 'Returned, with no new day']], go: ['/journey/payment', 'Follow a payment that comes back'] },
      invites: { name: 'Invited people in 13 weeks', head: 'People', text: 'The eight new clients have made 18 payments of $300. At 5% their friends were given $270 in credit, and that is all these clients cost to find.', rows: [['Sent the questions', 26, 'Contacts with the source "Client invitation"'], ['Qualified by intake', 17, 'Leads that reached "Qualified"'], ['Became clients', 8, 'Deals with the first payment cleared']], go: ['/data/clients', 'Compare with people who came from ads'] }
    },
    about: ['All of this is counted from records your team needs anyway. Nobody fills in a report, and it works for every client, also for those who said no to statistics.', 'Clients who say yes add one thing HubSpot can\'t count, which is the screens they open. That goes to Analytics under a random code, and it can show you a screen that nobody finds.', 'The counts have a dashboard of their own in HubSpot, next to the ones for intake and for clients. The question worth following over a year is whether clients who use the member area stay in the program longer.'],
    note: 'The dashboard is in the demo account. It counts a single invented client so far, so we show a larger invented firm here.',
    needs: ['A few months of use before you compare anything. In the first weeks the numbers mostly tell you who got the invitation.'],
    rules: 'The privacy policy has to say that you keep a record of sign-ins and requests. Ours for the demo does, and it describes the statistics a client can agree to.'
  };

  D.pages['/member'] = {
    title: 'Member area and app',
    lede: 'A place where your clients follow their case, write to your team and send in papers. It runs on your website, and an app for phones would show the same records.',
    body: P.go([['/member/client', 'Use it as a client', 'Four clients, on the phone or on the website.'], ['/member/both', 'One case, seen from both sides', 'Court papers go in, an answer comes back.'], ['/member/invite', 'When a client invites someone', 'From a shared link to a credit on a payment.'],
      ['/member/connected', 'How it is connected', 'A map with HubSpot in the middle.'], ['/member/reports', 'What you can measure', 'Use, requests, payments and invitations.']]) + P.ask([['member-real', 'What is real here?'], ['member-private', 'Who can see a client\'s case?']])
  };
  D.info['member-real'] = ['What is real here?', P.p('The member area is live on the demo website, and one invented client can sign in. Messages, photos, PDFs, payment requests and alert choices are saved in HubSpot. The invitation page is live too, with the automation behind the credit.', 'The phone app is a prototype. It has the same screens, but it isn\'t connected and you can\'t download it.', 'On these pages you work with a copy. The people and their cases are invented, nothing you type leaves the page, and it is gone when you reload.') + P.to('/member/connected', 'See what is connected')];
  D.info['member-private'] = ['Who can see a client\'s case?', P.p('The client, after signing in, and the people at your firm who may open the record in HubSpot. A page is filled only with records that belong to the person who is signed in. We tested this by asking for another client\'s debt, payment and document, and each request was refused.', 'A document appears only after someone on your team marks it "Show to client". Photos a client sends are stored as private files. A link to one works for two minutes.', 'No code from Google runs on these pages. If a client agrees to statistics, Analytics learns which kinds of screens were opened, under a random code and without anything about the case.') + P.to('/member/reports', 'What you can still measure')];
})();
