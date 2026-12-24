/* Words for the working prototypes (proto.js), in plain language for people outside marketing. House rules: data/content.js.
 * `about` is what "How this works" opens in the drawer. The chat scripts are the demo account's own: never reword them here.
 * The person is invented. */
(function () {
  var D = window.HUB_DATA = window.HUB_DATA || {};
  D.tryit = {
    sample: '/debt-lawsuit-respond-on-time',

    ui: {
      screen: 'Screen size', desktop: 'Computer', phone: 'Phone', office: 'Office hours', open: 'Office open', closed: 'Office closed', reset: 'Start over',
      frame: 'Demo website', live: 'Open this page on the demo website', liveNote: 'That copy is connected to HubSpot, so please use made-up details if you send its form.',
      safe: 'A working copy of the website. Nothing you enter leaves your browser.',
      called: 'This tap would call {n}. The firm would know that the caller came from: {s}.'
    },

    /* the invented visitor the prototype plays */
    person: {
      firstname: 'Jordan', lastname: 'Ellis', phone: '(212) 555-0147', email: 'jordan.ellis@example.com', zip: '10001', residence_state: 'new_york',
      debt: 17000, debt_count: '2_3', debt_types: ['credit_card'], debt_stage: 'being_sued_served_papers', debt_security: 'unsecured', situation_notes: 'I was handed court papers on Friday.',
      words: { debt_count: '2–3 debts', debt_types: 'Credit card', debt_stage: 'Being Sued/Served Papers', debt_security: 'Unsecured (no collateral)', residence_state: 'New York' },
      chat: {
        landing: { stage: 'Sued or summoned', range: '$15,000+', firstname: 'Jordan', phone: '(212) 555-0147', email: 'jordan.ellis@example.com' },
        thanks: { check: 'Show my answers', recap: 'Update my answers', stage: 'Judgment Entered', count: '4–5 debts', types: 'Credit card, Medical bills', security: 'Unsecured (no collateral)', range: '$15,000+', notes: 'Please call after 5 PM, I work days.' }
      }
    },

    sources: {
      google: { name: 'Google ad', why: 'Calls to this number came from a Google ad.' },
      adwords: { name: 'Google ad' },   /* HubSpot's own label for Google Ads */
      facebook: { name: 'Facebook ad', why: 'Facebook and Instagram share this number, so their calls are counted apart from Google\'s.' },
      meta: { name: 'Facebook or Instagram ad' },
      bing: { name: 'Bing ad', why: 'Bing has a number of its own. Few visitors come from there, and their calls are easy to overlook.' },
      none: { name: 'No ad', why: 'This is the page\'s standard number, for people who typed the address or found the page themselves.' }
    },

    /* the form's own questions, as the website sends them in its recap */
    questions: { total_debt: 'Total debt', debt_count: 'How many debts do you have?', debt_types: 'What types of debt do you have?', debt_stage: 'What stage is your debt at?', debt_security: 'Is your debt secured or unsecured?', state: 'State' },
    labels: { name: 'Name', phone: 'Phone', email: 'Email', total: 'Total debt', range: 'Debt range', count: 'Debts', types: 'Type', stage: 'Situation', security: 'Secured', state: 'State', note: 'Their note', source: 'Came from', page: 'Page', dialed: 'Number shown' },
    record: {
            saved: 'Now in HubSpot',
      afterForm: ['A lead was created in Intake, stage "New lead"', 'A task was created: call this person now, due in 5 minutes'],
      afterChat: ['The chat answers were saved on the contact', 'A lead was created in Intake, stage "New lead"', 'A task was created: call this person now, due in 5 minutes']
    },

    rules: {
      title: 'What the page is watching', asked: 'On the page for 5 seconds, or scrolled down a little', touched: 'Started the form or tapped the phone number', small: 'On a phone',
      waiting: 'Chat: waiting.', opened: 'Chat: opened by itself, once for this visit.', byVisitor: 'Chat: opened by the visitor.',
      stayTouched: 'Chat: stays closed, because the visitor is already getting in touch.', staySmall: 'Chat: stays closed, because it would cover a small screen. The visitor can still tap the icon.'
    },

    /* the two chat scripts of the demo account, word for word (website/chat.md) */
    chat: {
      title: 'Merrowfield Legal', close: 'Close chat', openIt: 'Open chat', answer: 'Your answer', send: 'Send', done: 'Done', badEmail: 'Please enter a valid email address.',
      landing: {
        first: 'stage',
        steps: {
          stage: { say: 'Which of these best describes your situation?', options: [['Sued or summoned', 'range'], ['Judgment entered', 'range'], ['Wages garnished', 'range'], ['Collectors harassing me', 'range'], ['Something else', 'tell'], ['Already a client', 'client']] },
          tell: { say: 'Tell me briefly what\'s happening.', input: 'text', next: 'range' },
          client: { say: 'Your team can help you right away at (212) 555-0100.', end: true },
          range: { say: 'Roughly how much debt is involved?', options: [['Under $8,000'], ['$8,000 - $15,000'], ['$15,000+']], next: 'firstname' },
          firstname: { say: 'What\'s your first name?', input: 'text', hint: 'First name', next: 'phone' },
          phone: { say: 'What\'s the best phone number to reach you?', input: 'tel', hint: '(212) 555-0147', next: 'email' },
          email: { say: 'And your email?', input: 'email', hint: 'name@example.com', next: 'end' },
          end: { whenOpen: 'Thanks. One of our team is joining the chat now.', whenClosed: 'Thanks. Our team is offline right now. We\'ll call you first thing the next business morning. Or call us now at (212) 555-0100.', end: true }
        }
      },
      thanks: {
        first: 'check',
        steps: {
          check: { say: 'Would you like to check what you sent us?', options: [['Show my answers']], next: 'recap' },
          recap: { say: 'Here\'s what you told us in the form:\n{recap}\nIs that right?', options: [['Yes, that\'s right', 'notes'], ['Update my answers', 'stage']] },
          stage: { say: 'What stage is your debt at?', saves: 'debt_stage', options: [['Behind On Payments'], ['In Collections'], ['Being Sued/Served Papers'], ['Judgment Entered'], ['Wage Garnishment']], next: 'count' },
          count: { say: 'How many debts do you have?', saves: 'debt_count', options: [['1 debt'], ['2–3 debts'], ['4–5 debts'], ['6 or more']], next: 'types' },
          types: { say: 'What types of debt do you have?', saves: 'debt_types', several: ['Credit card', 'Medical bills', 'Personal or payday loan', 'Auto loan', 'Student loan', 'Other'], next: 'security' },
          security: { say: 'Is your debt secured or unsecured?', saves: 'debt_security', options: [['Unsecured (no collateral)'], ['Secured (collateral)'], ['Not sure']], next: 'range' },
          range: { say: 'Roughly how much debt is involved?', saves: 'chat_debt_range', options: [['Under $8,000'], ['$8,000 - $15,000'], ['$15,000+']], next: 'notes' },
          notes: { say: 'Anything else we should know before we call?', saves: 'chat_notes', input: 'text', next: 'end' },
          end: { whenOpen: 'Timing matters with a case like this. It might take a minute or two. Or call us now at (212) 555-0100.', whenClosed: 'Thanks, {first}. Our team is offline right now. We\'ll call you at {phone} first thing the next business morning. If you\'d like to talk sooner, call us at (212) 555-0100, Monday to Friday, 9 AM to 9 PM ET.', end: true }
        }
      }
    },

    visit: {
      route: '/try/visit', live: '/debt-lawsuit-respond-on-time?utm_source=google', title: 'One whole visit',
      lede: 'Jordan was handed court papers on Friday and has just clicked an ad. Use the page the way Jordan would, or let it play by itself.',
      pickTitle: 'The ad was on', pick: [['src:google', 'Google'], ['src:meta', 'Facebook'], ['src:bing', 'Bing']],
      start: '/debt-lawsuit-respond-on-time?utm_source=google&utm_medium=cpc&utm_campaign=sued', playing: 'Playing. Watch the page.',
      steps: [
        { name: 'Ad', title: '', text: '' },
        { name: 'Page', title: 'The page the ad opened', text: 'It is about debt lawsuits, like the ad, and the phone number belongs to this ad. A chat opens after a few seconds.', buttons: [['fill', 'Fill in the form for me'], ['chat', 'Use the chat for me']] },
        { name: 'Form or chat', title: 'The form or the chat', text: 'Both start with the debt and ask for contact details at the end.', buttons: [['fill', 'Finish the form for me'], ['chat', 'Finish the chat for me']] },
        { name: 'Thank you', title: 'After the form', text: 'The page shows Jordan the answers. In a few seconds a chat asks whether they are right.', buttons: [['chat', 'Answer the chat for me']] },
        { name: 'Call', title: 'Time to call Jordan', text: 'The record below arrived with the inquiry, including the ad. Whoever calls can read it before dialing.', buttons: [['reset', 'Play it again']] }
      ],
      about: ['Each ad opens a page about the problem it mentions, because people are more likely to stay on a page that describes their own situation.', 'Whatever the visitor sends, through the form or the chat, is saved on one HubSpot record together with the ad and the page. HubSpot then creates a lead and a call task that is due in five minutes.', 'People with court papers often contact more than one firm. You have a better chance if you call first and already know the story.'],
      shot: 'leads-now', shotText: 'The list your intake team would work from.'
    },

    phone: {
      route: '/try/phone', live: '/debt-lawsuit-respond-on-time?utm_source=bing', title: 'Phone number by ad',
      lede: 'Choose where the visitor came from and look at the number at the top of the page.',
      pickTitle: 'The visitor came from', pick: [['src:google', 'Google'], ['src:meta', 'Facebook or Instagram'], ['src:bing', 'Bing'], ['src:none', 'No ad']],
      start: '/debt-lawsuit-respond-on-time?utm_source=google&utm_medium=cpc&utm_campaign=sued',
      came: 'Came from: {s}', kept: 'Still the same number', keptText: 'The page remembers it for 24 hours, so a call made after the form is counted for the right ad too.', back: 'Back to the page', toThanks: 'Go to the thank-you page',
      about: ['Many people call instead of filling in the form, and a phone call doesn\'t say which ad it came from. That is why each ad source has a number of its own here.', 'When someone clicks an ad, the web address carries a label such as "google". The page reads it and shows the matching number in the header, the form and every call button. The number is saved with the form as well.', 'Without this, your calls look as if they came from nowhere, and the budget drifts toward whichever ad gets the most clicks.'],
      note: 'These are 555 sample numbers and they don\'t ring. In your setup each one is a real line that forwards to your team. On this page the standard number is the one Google visitors see. You can give it a number of its own to count those callers separately.',
      shot: 'dash-intake', shotText: 'Inquiries by ad source in HubSpot, with sample data.'
    },

    formchat: {
      route: '/try/form-chat', live: '/debt-lawsuit-respond-on-time', title: 'Form and chat together',
      lede: 'The chat offers help to people who are only reading. Choose a visitor and see what it does.',
      pickTitle: 'This visitor', pick: [['scene:read', 'Is only reading'], ['scene:form', 'Starts the form'], ['scene:call', 'Taps the phone number'], ['scene:small', 'Is on a phone']],
      doit: 'Or go on from here:', fill: 'Fill in and send the form', chat: 'Use the chat', sent: 'The form was sent. A different chat takes over on this page, and you can try it in the next prototype.',
      about: ['The chat opens after 5 seconds, or sooner if the visitor scrolls down a little. It does this once per visit.', 'If the visitor has started the form or tapped the phone number, the chat stays closed. We don\'t want it to interrupt someone who is already getting in touch. On a phone it never opens by itself, and during office hours a call button sits at the bottom of the screen.', 'The chat asks the same questions as the form and also starts with the situation. HubSpot keeps the answers once the visitor gives an email address.']
    },

    thanks: {
      route: '/try/thank-you', live: '/debt-lawsuit-respond-on-time', title: 'Thank-you chat',
      lede: 'Jordan has just sent the form. Five seconds later, a chat asks whether the answers are right.',
      waiting: ['The chat is about to open', 'It waits 5 seconds. If Jordan taps the phone number first, it stays closed.'],
      talking: ['Jordan checks the answers', 'Choose "Update my answers" to correct one. The new answer goes to HubSpot.'],
      done: ['The record is up to date', 'Old answers are crossed out, and Jordan\'s note is saved with them.'],
      play: 'Answer the chat for me', again: 'Play it again',
      about: ['People mistype an amount or pick the wrong stage. Here they see what they sent and can fix it with a few taps before anyone calls. The new answer replaces the old one in HubSpot.', 'During office hours the chat hands over to a person. After hours it says when the call will come. The switch above the page shows you both versions.', 'The demo account runs this chat with exactly these words. Handing over to a person needs your team connected to the inbox, which we set up at launch.']
    },

    campaigns: {
      route: '/try/campaigns', live: '/respond', title: 'Campaign pages',
      lede: 'There are seven campaigns. Each has its own message, and pages for the different kinds of debt.',
      pickTitle: 'Campaign', start: '/respond', corner: 'Campaign', home: 'Home', menu: 'Pages in this menu', map: 'All pages',
      key: 'Choose any page and it opens beside this list. The ordinary website is for people who arrive without an ad. A dashed button opens the ordinary page, because that campaign has none of its own there.',
      shared: 'Ordinary page',
      order: ['/', '/respond', '/fight-back', '/demand-proof', '/stop', '/make-them-pay', '/rights', '/reduce'],
      names: { '/': 'Ordinary website', '/respond': 'Respond in time', '/fight-back': 'Fight back', '/demand-proof': 'Make them prove it', '/stop': 'Stop the calls', '/make-them-pay': 'They broke the rules', '/rights': 'Know your rights', '/reduce': 'You may owe less' },
      about: ['An ad usually leads to a single page with no way to look around. Here, someone who clicked "Respond in time" can open the menu and read about medical debt or garnishment without leaving that campaign.', 'Many people have more than one kind of debt, and the first page they see may not be the best match. The label from the ad goes with them from page to page, so the phone number stays right.']
    },

    originals: {
      route: '/try/originals', live: '/debt-lawsuit-respond-on-time', title: 'One original for Google',
      lede: 'Several ad pages cover the same problem. A line in their code tells Google which one to list.',
      pickTitle: 'Pages about', start: '/debt-lawsuit-respond-on-time', original: 'The original', versions: 'Pages on this subject', homeName: 'Home page', homePick: 'Home',
      google: 'What Google reads here', googleVariant: 'This page is a version of "{o}". Please list that one.', googleOriginal: 'This page is the original.',
      about: ['Five pages about debt lawsuits are useful for ads, but they would compete with each other in search results. So each campaign page names its original, which is the ordinary page on that subject. Visitors don\'t see the note.', 'In the demo, 39 pages do this: 32 landing pages and 7 campaign home pages. You can add a page for a test and take it down later without affecting the one people find through a search.', 'Google treats the note as a strong hint and can decide otherwise, though it rarely does when the pages are this similar. The demo website itself is hidden from search engines, because the firm is invented.']
    }
  };
})();
