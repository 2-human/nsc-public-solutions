/* House rules: data/content.js. `about`, `needs`, `rules`, `compare` and `proof` open in the drawer.
 * Every word of "AI apps and agents": five conversations with an AI app beside a HubSpot screen, and four jobs for HubSpot's own
 * agents. Layout and logic are in media.js (kind "ai"). The work is modeled on real client work, told without names.
 * People, firms and numbers in the simulations are invented. What the pages claim about HubSpot and AI apps was checked in HubSpot's
 * help pages on 23 December 2026 (sources in tools/proposal/README.md).
 * A step: name, title, text, go (button), say [[who, words]], ask (a list to approve), view (blocks of the HubSpot screen).
 * {n} is the number of approved items, {m} the number left out, taken from the latest list. A third entry in a say line shows it
 * only when that item was approved. from: 1 means only items approved in step 1 (counted from 0) are listed. */
(function () {
  var D = window.HUB_DATA = window.HUB_DATA || {}, M = D.media;
  var UI = { safe: 'A simulation with invented people and numbers. No AI is running here, and nothing you press is sent.' };
  M.ai = {
    mark: 'Attorney to confirm', you: 'You', tool: 'Looked up', empty: 'The conversation starts when you press the button.', approve: 'Approve {n}', none: 'Approve nothing', choice: 'Your decision', choiceHint: 'Nothing happens without it',
    end: 'That is the whole job.', app: ['Your AI app', 'Simulated conversation'], hub: ['HubSpot', 'Simulated HubSpot screen']
  };
  var OLD = ['Your current system', 'Simulated screen'], BOTH = ['Side by side', 'Simulated screen'];
  var OUT = 'Left out';

  M.review = {
    route: '/ai/review', ui: UI,
    title: 'Review the whole account',
    lede: 'An AI app reads your HubSpot account, counts what is missing and suggests what to fix. You decide.',
    steps: [
      { name: 'Connect', title: 'What the AI app may see', text: 'It signs in as one of your users and sees only what that user can see. For this job, changes are set to "ask first".', go: 'Ask for a review',
        view: [{ h: 'What this connection allows' }, { table: [['Read leads, deals, debts and requests', 'Yes'], ['Change records', 'Only after you approve'], ['Fields marked as sensitive', 'Closed'], ['Delete anything', 'Not possible']] }] },
      { name: 'Read', title: 'One question about everything', text: 'The AI app reads each part of the account and counts. You asked for no names, so there are none in the answer.', go: 'See the findings',
        say: [['you', 'Review our HubSpot account. Use counts only, no names. What is missing, and what should we fix first?'], ['tool', 'Leads, deals, debts, client requests'], ['tool', 'Fields, stages and lists'], ['ai', 'I read 73 leads, 35 deals, 58 debts and 15 open requests. Most of it is in good order. Four things need attention.']],
        view: [{ h: 'What was read' }, { tiles: [['Leads', '73'], ['Deals', '35'], ['Debts', '58'], ['Open requests', '15']] }, { note: 'By hand, you would have to open every list to count this.' }] },
      { name: 'Decide', title: 'You choose what gets fixed', text: 'Untick anything you don\'t want and approve the rest.',
        say: [['ai', 'The most urgent one is the second. A debt in a lawsuit without an answer deadline is a risk today. Shall I create these?']],
        ask: [['src', 'A task to ask 11 people how they found you', 'Their leads have no ad source.', 1], ['dl', 'An urgent task for the legal team', 'Two debts in a lawsuit have no answer deadline.', 1], ['list', 'A list of 7 leads without a call for two days', 'Intake can work through it today.', 1], ['dup', 'A task to tidy up 6 fields that ask the same thing', 'Useful, but not urgent. It can wait.', 0]] },
      { name: 'Done', title: 'Created in HubSpot', text: 'The audit log keeps each change with the user\'s name. We check that this works with the app you choose.',
        say: [['ai', 'Created: {n}. Left out: {m}. Ask me the same question next month and I will compare the two reviews.']],
        view: [{ h: 'Created in HubSpot' }, { table: [{ id: 'dl', c: ['Add the answer deadline to two debts', 'Legal team'], on: 'Task, today' }, { id: 'src', c: ['Ask 11 people how they found you', 'Intake'], on: 'Task, this week' }, { id: 'list', c: ['Leads without a call for two days', 'Intake'], on: 'List, 7 leads' }, { id: 'dup', c: ['Tidy up 6 fields that repeat a question', 'Administrator'], on: 'Task, next month' }], off: OUT }] }],
    about: ['You ask in plain words, without building a report first. Each finding says how many records it concerns, and nothing is created until you approve it.', 'Accounts get untidy slowly. A review once a month can catch a missing deadline or a forgotten lead while there is still time to put it right.'],
    proof: 'For a US trade association and media company, we used an AI app to review a HubSpot account with more than 200,000 contacts, in counts only. It covered contacts, email subscriptions, social posts and marketing emails, and the result was a dated report. One finding: 24 kinds of email subscription, several of them duplicates, and none based on what people want to read about.',
    needs: ['An AI app that HubSpot can connect to, on a plan that allows it. For this job it also has to be able to make changes. We help you choose.', 'A HubSpot super admin who approves the connection and chooses what it may see.'],
    rules: 'A person decides what is urgent and who does the work. Dates in a lawsuit are always entered or confirmed by your legal team.'
  };

  M.move = {
    route: '/ai/move', ui: UI,
    title: 'Move from your current system',
    lede: 'An AI app matches your old statuses to HubSpot stages and asks about the ones it can\'t place.',
    steps: [
      { name: 'Read', title: 'Reading the old system', text: 'The AI app needs the list of statuses and your reports. It doesn\'t need client files.', go: 'Ask for the match',
        say: [['you', 'Here are the statuses and reports from our current system. List every step a client passes through.'], ['tool', '41 statuses, 12 reports'], ['ai', 'A client passes through 23 steps. The other 18 statuses are old names or duplicates, and no current client has them.']],
        bar: OLD, view: [{ h: 'Statuses and how many people have them' }, { table: [['AGMT OUT', '9 people'], ['DOCS BACK', '6 people'], ['PMT1 OK', '31 people'], ['NSF', '12 people'], ['LIT SERVED', '8 people'], ['HOLD 2', '14 people']] }, { note: 'Six of the 41 statuses.' }] },
      { name: 'Match', title: 'Approve the match', text: 'Each status has a suggested HubSpot stage. One of them isn\'t clear, so it is left for someone who knows.',
        say: [['ai', 'Five of these six are clear. "HOLD 2" is used in two ways: for paused payments and for missing papers. Someone who works with these clients should decide.']],
        ask: [['a', 'AGMT OUT becomes "Agreement sent"', '9 people', 1], ['b', 'DOCS BACK becomes "Agreement signed"', '6 people', 1], ['c', 'PMT1 OK becomes "First payment cleared"', '31 people', 1], ['d', 'NSF becomes "Payment"', '12 people whose payment came back', 1], ['e', 'LIT SERVED becomes "Legal"', '8 people with a lawsuit', 1], ['f', 'HOLD 2 becomes "Paused"', '14 people. Not clear, ask the team first.', 0]] },
      { name: 'Test', title: 'Ten records first', text: 'Both systems are compared while mistakes are still easy to fix.', go: 'Move the rest',
        say: [['ai', 'Lines approved: {n}. I moved ten test records and compared them. Everything matches except one phone number, which has a digit missing in the old system too.']],
        bar: BOTH, view: [{ h: 'Ten test records' }, { table: [['', 'Old system', 'HubSpot'], ['Clients', '10', '10'], ['Debts', '27', '27'], ['Total debt', '$187,400', '$187,400'], ['Phone numbers', '10', '9, one to check']], head: 1 }] },
      { name: 'Compare', title: 'Then everyone', text: 'HubSpot\'s import tool brings in the full set. The AI app counts both sides again and lists the exceptions.',
        say: [['tool', 'Clients, debts and payments in both systems'], ['ai', 'All 412 clients and 1,036 debts arrived. Five need a person, and I made a list with the reason for each.']],
        view: [{ h: 'After the import' }, { tiles: [['Clients', '412 of 412'], ['Debts', '1,036 of 1,036'], ['To check', '5']] }, { table: [{ id: 'a', c: ['AGMT OUT', '9 people'], on: 'Agreement sent' }, { id: 'b', c: ['DOCS BACK', '6 people'], on: 'Agreement signed' }, { id: 'c', c: ['PMT1 OK', '31 people'], on: 'First payment cleared' }, { id: 'd', c: ['NSF', '12 people'], on: 'Payment' }, { id: 'e', c: ['LIT SERVED', '8 people'], on: 'Legal' }, { id: 'f', c: ['HOLD 2', '14 people'], on: 'Paused' }], off: 'Waiting for your team' }] }],
    about: ['The usual worry about changing systems is losing something. That is why the totals are counted in both systems twice, once after ten test records and once after the full import. Every difference goes on a list for your team.', 'Statuses with two meanings become a question for the people who use them.'],
    proof: 'For a US consumer debt-defense law firm, an AI app read the reporting dashboards the firm works with, listed every stage a person passes through, and rebuilt them as lead, deal and service stages in a HubSpot test account. It read the structure and the totals. No client files were opened.',
    needs: ['An export or a read-only login to your current system.', 'One person from each team who knows what the statuses mean in practice.'],
    rules: 'Your team decides what each status means. After the move, your attorneys confirm every client with a lawsuit, one by one, before the old system is switched off.'
  };

  M.morning = {
    route: '/ai/morning', ui: UI,
    title: 'The Monday report',
    lede: 'An AI app reads last week\'s ad costs and agreements together and suggests what to change.',
    steps: [
      { name: 'Ask', title: 'One question about last week', text: 'The AI app is connected to HubSpot and to your ad account.', go: 'Ask about last week',
        bar: BOTH, view: [{ h: 'Connected to this conversation' }, { table: [['HubSpot', 'Inquiries, agreements, first payments'], ['Google Ads', 'Campaigns, costs, search words']] }] },
      { name: 'Compare', title: 'Which campaign brought agreements', text: 'Inquiries from "Respond in time" cost more, but its agreements cost less. You need both systems to see that.', go: 'Look at the search words',
        say: [['you', 'What happened last week, and what should we change?'], ['tool', 'Google Ads: costs and search words'], ['tool', 'HubSpot: inquiries and agreements'], ['ai', '"Respond in time" costs more for each inquiry, $99 against $76. It costs less for each signed agreement, $493 against $760. I would not cut it.']],
        bar: BOTH, view: [{ h: 'Last week' }, { table: [['Campaign', 'Spent', 'Inquiries', 'Agreements'], ['Respond in time', '$1,480', '15', '3'], ['Stop the calls', '$760', '10', '1']], head: 1 }, { note: 'One week is a small sample, so the AI app also compares it with the weeks before.' }] },
      { name: 'Decide', title: 'What people typed before they clicked', text: 'The AI app has grouped the searches. You decide which ones to block.',
        say: [['ai', 'People used 412 different searches. Two groups do not fit your firm, one is a question for you, and one deserves a page of its own.']],
        ask: [['loan', 'Block searches for consolidation loans', '14 clicks, $96, no inquiries', 1], ['card', 'Block searches for card customer service', '11 clicks, $58, no inquiries', 1], ['free', 'Block searches for free legal aid', '9 clicks, $71. Some of these people may be yours to help.', 0], ['page', 'Plan a page about answering a summons', '6 clicks, two inquiries, and no page about it yet', 1]] },
      { name: 'Hand over', title: 'Tasks for whoever runs the ads', text: 'Each task has its reason beside it. Nothing in the ad account changes by itself.',
        say: [['ai', 'Tasks created: {n}. Left out: {m}. Next Monday I can show you what these changes did.']],
        view: [{ h: 'Tasks for marketing' }, { table: [{ id: 'loan', c: ['Block searches for consolidation loans', '$96 last week'], on: 'Task' }, { id: 'card', c: ['Block searches for card customer service', '$58 last week'], on: 'Task' }, { id: 'free', c: ['Block searches for free legal aid', '$71 last week'], on: 'Task' }, { id: 'page', c: ['Plan a page about answering a summons', 'Two inquiries'], on: 'Task' }], off: OUT }] }],
    about: ['Costs come from the ad account and clients from HubSpot. The AI app only reads the ad account, and a person makes the changes.', 'Checking search words every week saves money in paid search, and it is easy to skip when things get busy. It helps when the reading has already been done.'],
    proof: 'For the same debt-defense law firm, an AI app went through 3,668 searches from its Google Ads account and sorted them by what the person wanted. It suggested new pages and ads for the groups that had none. It also drafted a daily report that puts ads, landing pages and social posts on one page, with "Needs action" at the top.',
    needs: ['The HubSpot connection, and a second connection to your ad account.', 'Ad sources saved on every inquiry, which the website in this proposal already does.'],
    rules: 'Your marketing lead decides on budgets and blocked searches. An attorney approves the words of every new ad and page.'
  };

  M.content = {
    route: '/ai/content', ui: UI,
    title: 'From a question to a page',
    lede: 'An AI app finds what people ask, writes the pages and leaves them in HubSpot as drafts for your attorney.',
    steps: [
      { name: 'Find', title: 'Questions without an answer', text: 'The AI app compares what people search for with the pages you have.', go: 'Choose what to write',
        say: [['you', 'What do people ask about court papers, and which of our pages answers it?'], ['tool', 'Search questions about debt lawsuits'], ['tool', 'All 57 pages of the website'], ['ai', 'Your lawsuit page answers the first question well. The other four have no page yet.']],
        bar: BOTH, view: [{ h: 'Questions and pages' }, { table: [['What people ask', 'Your page'], ['I was sued over a debt. What now?', 'Debt lawsuits'], ['How do I answer a summons?', 'None'], ['What if I miss the deadline?', 'None'], ['Who is the company suing me?', 'None'], ['Can I still settle after I am sued?', 'None']], head: 1 }] },
      { name: 'Choose', title: 'Choose the subjects', text: 'It suggests one page for ads and three articles that lead to it. Untick what you don\'t need.',
        say: [['ai', 'I suggest one landing page and three articles. Each article answers one question and links to the page.']],
        ask: [['lp', 'Landing page: How to answer a summons', 'For the ads, with your usual form', 1], ['a1', 'Article: What happens if you miss the deadline', '', 1], ['a2', 'Article: Who is the company suing you', '', 1], ['a3', 'Article: Settling after a lawsuit starts', 'Close to legal advice. It needs the most care.', 1]], min: 1 },
      { name: 'Draft', title: 'Drafts with open questions marked', text: 'We tell the AI app not to guess the law. Where a fact depends on the state, it leaves a note for the attorney.', go: 'Send to the attorney',
        say: [['tool', 'Your page design, tone and disclosures'], ['ai', 'Drafts in HubSpot: {n}. Nothing is public. I marked every sentence an attorney should confirm.']],
        view: [{ h: 'A draft in HubSpot' }, { doc: ['Draft', 'What the deadline on your court papers means', 'Court papers usually come with a date. By that date, the court expects a written answer.', 'Attorney to confirm: how many days a person has in each state we serve.', 'The answer can be short. It tells the court that you want to be heard.'] }] },
      { name: 'Review', title: 'Now you are the attorney', text: 'Tick the drafts that are ready. The others stay drafts.',
        say: [['ai', 'The marked notes are answered.'], ['ai', 'One exception: the article about settling still has an open question.', 'a3']],
        ask: [['lp', 'Landing page: How to answer a summons', 'All notes answered', 1], ['a1', 'Article: What happens if you miss the deadline', 'All notes answered', 1], ['a2', 'Article: Who is the company suing you', 'All notes answered', 1], ['a3', 'Article: Settling after a lawsuit starts', 'One note is still open', 0]], from: 1 },
      { name: 'Publish', title: 'Marketing publishes', text: 'They check the approved pages on a phone and press publish.',
        say: [['ai', 'Approved: {n}. The rest wait for you.']],
        view: [{ h: 'Pages about court papers' }, { table: [{ id: 'lp', c: ['How to answer a summons', 'Landing page'], on: 'Approved' }, { id: 'a1', c: ['What happens if you miss the deadline', 'Article'], on: 'Approved' }, { id: 'a2', c: ['Who is the company suing you', 'Article'], on: 'Approved' }, { id: 'a3', c: ['Settling after a lawsuit starts', 'Article'], on: 'Approved' }], off: 'Still a draft', from: 1 }] }],
    about: ['The drafts use your tone, your disclosures and your page design. They stop in HubSpot, where a person decides whether to publish.', 'Pages tend to wait for a free afternoon. An attorney who starts from a finished draft with a few marked questions needs much less time.'],
    proof: 'For the trade association, an AI app wrote a landing page and six articles around one of its courses, and placed all seven in HubSpot as drafts, with topics and a sign-up form in place. For the law firm, we use the same routine for landing pages and ad copy, and the firm approves each piece before it is used.',
    needs: ['The website on HubSpot, as in this proposal.', 'A page of rules for your copy: disclosures, words you avoid and claims you never make. We write it with you.', 'An attorney who reviews. This step cannot be left out.'],
    rules: 'An attorney reads every page before it is public. AI can sound certain and still be wrong, especially about dates and state law.'
  };

  M.cleanup = {
    route: '/ai/cleanup', ui: UI,
    title: 'A clean contact list',
    lede: 'An AI app sorts old contacts, duplicates and vendors. Nothing changes until a person agrees.',
    steps: [
      { name: 'Sort', title: 'Five groups', text: 'The AI app looks at each contact\'s history and puts it in one of them.', go: 'See the suggestions',
        say: [['you', 'Sort our contacts. Who is a client, who asked for help, and who should not be here?'], ['tool', 'Contacts, calls, forms and debts'], ['ai', 'I sorted 1,240 contacts into five groups.']],
        view: [{ h: 'All contacts' }, { tiles: [['Clients', '318'], ['Asked for help', '702'], ['Creditors and vendors', '96'], ['Likely duplicates', '64'], ['No way to reach them', '60']] }] },
      { name: 'Decide', title: 'Four suggestions', text: 'Approve or untick. The last one is off, because some of those people asked you to call later.',
        say: [['ai', 'I kept 12 old contacts out of the removal list, because each has an open court case. Please look at the last suggestion before you approve it.']],
        ask: [['v', 'Mark 96 creditors and vendors as "Not a client"', 'They stop counting as leads in your reports.', 1], ['d', 'List 64 likely duplicates', 'With the reason why each pair looks the same.', 1], ['r', 'List 60 contacts to remove', 'No phone, no email, no debt and no case.', 1], ['o', 'Close 140 leads older than a year', 'Some asked you to call again later. Check first.', 0]] },
      { name: 'Prepare', title: 'A person removes', text: 'Through HubSpot\'s official connections, an AI app can\'t delete anything. It makes the lists, and someone on your team opens them and decides.',
        say: [['ai', 'Done: {n}. Left out: {m}. Everything is ready for you to check.']],
        view: [{ h: 'Ready in HubSpot' }, { table: [{ id: 'v', c: ['Creditors and vendors', '96'], on: 'Marked' }, { id: 'd', c: ['Likely duplicates', '64'], on: 'List to merge' }, { id: 'r', c: ['Contacts to remove', '60'], on: 'List to review' }, { id: 'o', c: ['Leads older than a year', '140'], on: 'Closed' }], off: 'Unchanged' }, { note: 'HubSpot keeps deleted contacts for 90 days, so a mistake can be undone.' }] }],
    about: ['Every suggestion comes with a reason, so you can check it without opening the contact. Anyone with a debt, a case or a payment is left off the removal list.', 'Old contacts and vendors make your reports a little wrong. After a cleanup, you can trust the number of people who asked you for help.'],
    proof: 'We did this in our own HubSpot account in December 2026. An AI app read through the contacts and wrote down who to keep and why. We approved the list, some were removed, and the ones we were unsure about stayed.',
    needs: ['The HubSpot connection, with changes set to "ask first".', 'A rule from your firm about how long you keep contact details. Client files have their own rules, which your attorneys know.'],
    rules: 'A person does the merging and deleting. An attorney decides about anything that belongs to a client file.'
  };

  M.agents = {
    route: '/ai/agents', ui: UI,
    title: 'HubSpot\'s own agents',
    lede: 'Each of these does one small job inside HubSpot. Choose one and watch.',
    pickTitle: 'Job',
    pick: [['customer', 'Answer at 11 PM', 'Customer agent'], ['assistant', 'Prepare for a call', 'Breeze Assistant'], ['data', 'Fill in a field', 'Data agent'], ['custom', 'Follow up on a returned payment', 'An agent made for your firm']],
    paths: {
      customer: { win: ['Website chat', 'Customer agent · 11:04 PM'], who: 'Visitor', steps: [
        { name: 'Prepare', title: 'You choose the pages it may use', text: 'You also decide when it has to stop and pass the person on.', go: 'A visitor writes',
          view: [{ h: 'What you set' }, { table: [['Answers from', 'Your service pages and questions page'], ['Never does', 'Say what someone should do in their case'], ['Hands over', 'When asked, when unsure, and for anything about a deadline'], ['Before launch', 'Your team tests it with real questions']] }] },
        { name: 'Answer', title: 'It explains and offers a call', text: 'The agent repeats what your page says and tells the visitor that it is an automated assistant.', go: 'The visitor replies',
          say: [['you', 'I got court papers today. Do I have to go to court?'], ['tool', 'Page: Debt lawsuits'], ['ai', 'Court papers usually come with a deadline to answer, so keep them safe and note the date. What you should do is a question for an attorney. I am an automated assistant. Shall I arrange a call for tomorrow morning?']],
          view: [{ h: 'Seen by your team' }, { table: [['Answer based on', 'Debt lawsuits'], ['Topic', 'Court papers'], ['Status', 'Open']] }] },
        { name: 'Hand over', title: 'A deadline goes to a person', text: 'Jordan mentioned a date, so intake gets the conversation and calls in the morning.',
          say: [['you', 'Yes please. Jordan Ellis, (212) 555-0147. The paper says January 10.'], ['ai', 'Thank you, Jordan. An intake specialist will call you after 9 AM. Please keep the papers near the phone.']],
          view: [{ h: 'Jordan Ellis' }, { task: 'Call Jordan Ellis at 9 AM. Sued. Confirm the answer date: January 10.' }, { table: [['Phone', '(212) 555-0147'], ['Conversation', 'On the record'], ['Assigned to', 'Intake']] }, { note: 'HubSpot charges credits for a question the agent resolves. This one went to a person.' }] }] },
      assistant: { win: ['Breeze Assistant', 'Inside HubSpot'], who: 'You', steps: [
        { name: 'Ask', title: 'Two minutes before a call', text: 'You are about to call Taylor Dawson, a client you have never spoken to.', go: 'Ask for a summary',
          view: [{ h: 'Taylor Dawson (invented)' }, { table: [['Program', '10 of 24 payments cleared'], ['Debts', '2, about $17,000'], ['Stage', 'Court']] }] },
        { name: 'Summary', title: 'Ten months in four sentences', text: 'The assistant has read the record and the conversations. The dates are beside it so you can check.', go: 'After the call',
          say: [['you', 'Summarize Taylor Dawson before I call.'], ['tool', 'The record, debts and activities'], ['ai', 'Taylor has paid $300 a month for ten months. Of two debts, one is being disputed and the other is in a lawsuit. The papers were served on December 11, and the answer is due on January 10. The court date is March 2.']],
          view: [{ h: 'Check it here' }, { table: [['Served', 'December 11, 2026'], ['Answer due', 'January 10, 2027'], ['Court date', 'March 2, 2027']] }] },
        { name: 'Note', title: 'The note after the call', text: 'You say what happened and the assistant writes the note. You read it and save it.',
          say: [['you', 'Write a note: Taylor will email the court papers today and wants a call the week before the court date.'], ['ai', 'Here is the note, with a follow-up on February 23. Save it to the record?']],
          view: [{ h: 'Draft note' }, { doc: ['Not saved yet', 'Call with Taylor Dawson', 'Taylor will email the court papers today. Asked for a call the week before the court date.'] }, { task: 'Call Taylor on February 23' }, { note: 'The assistant is part of every HubSpot edition and uses no credits for this.' }] }] },
      data: { win: ['Data agent', 'Setting up a field'], who: 'You', steps: [
        { name: 'Describe', title: 'A question for every new lead', text: 'People name a collector on the phone, and it stays in the recording. You ask the agent to listen for it.', go: 'Try it on four leads',
          say: [['you', 'From the call transcript, which creditor or collector did the person name? If none, write "Not named".']],
          view: [{ h: 'New field: Collector named' }, { table: [['Reads', 'Call transcripts'], ['Fills', 'One field on the lead'], ['Costs', '10 credits for each answer']] }] },
        { name: 'Check', title: 'Check a few first', text: 'Compare the agent\'s answers with calls you know before it runs on the rest.', go: 'Use it',
          say: [['tool', '4 call transcripts'], ['ai', 'Three people named a collector. One did not.']],
          view: [{ h: 'Preview' }, { table: [['Lead', 'Collector named'], ['Lead 1', 'Cedar Recovery Group'], ['Lead 2', 'Not named'], ['Lead 3', 'Harbor Credit Services'], ['Lead 4', 'Cedar Recovery Group']], head: 1 }, { note: 'Invented collectors.' }] },
        { name: 'Use', title: 'Which collectors come up most', text: 'Now that the field is filled in, you can count them.',
          say: [['ai', 'The field is filled for 40 leads.']],
          view: [{ h: 'After 40 leads' }, { tiles: [['Named a collector', '29'], ['Not named', '11'], ['Credits used', '400']] }, { note: 'Negotiators see the collector before the first call to them.' }] }] },
      custom: { win: ['Returned payment helper', 'An agent made for your firm'], who: 'HubSpot', steps: [
        { name: 'Build', title: 'Describe the job', text: 'In HubSpot\'s agent builder you write what the agent should do and choose what it may read and change.', go: 'Test it',
          view: [{ h: 'The instructions' }, { table: [['When', 'A client\'s payment comes back'], ['Read', 'The reason, earlier payments, the last conversation'], ['Write', 'A short brief for the caller and a draft message'], ['Never', 'Send anything, change a payment or mention fees']] }] },
        { name: 'Test', title: 'A trial run', text: 'HubSpot shows you the result without changing a record or using credits.', go: 'Switch it on',
          say: [['you', 'Payment returned: Felix Ibarra, December 6, insufficient funds.'], ['tool', 'Payments, conversations, program'], ['ai', 'Nine payments cleared before this one, and the bank tries again on December 11. Felix has asked before about a later payment date. Offer that first.']],
          view: [{ h: 'Draft message, not sent' }, { doc: ['Draft', 'About your December payment', 'Hi Felix, your December payment did not go through. This happens, and your program continues. Would a different payment date help? Call us, or reply with a good time.'] }] },
        { name: 'Work', title: 'The brief is ready', text: 'Client service makes the call and decides what to offer.',
          say: [['ai', 'Brief ready. Assigned to client service.']],
          view: [{ h: 'Felix Ibarra (invented)' }, { task: 'Call Felix today. Offer a later payment date.' }, { table: [['Prepared by', 'Returned payment helper'], ['Monthly limit', '100 runs, set by you']] }, { note: 'Agents you build yourself need HubSpot Professional or Enterprise, and each run uses credits.' }] }] }
    },
    compare: [['', 'What it does for you', 'What a person does', 'Cost in HubSpot'], ['Customer agent', 'Answers questions from your own pages, on the website, email, WhatsApp or Facebook', 'Chooses the pages, reads conversations, takes over', 'Credits for each question it resolves'], ['Breeze Assistant', 'Summaries, notes and drafts while you work', 'Checks and saves', 'No credits. Every edition'], ['Data agent', 'Fills a field from calls, records or the web', 'Checks a sample', '10 credits for each answer'], ['Agents made for your firm', 'One job you describe, started by an event', 'Approves what goes to a client', 'Credits for each run. Professional or Enterprise'], ['Prospecting agent', 'Writes first emails to companies', 'Approves each email', '100 credits for each person']],
    about: ['We give each agent one narrow job, because that is easier to describe and to check. Your team tries it with real questions before launch.', 'You set a monthly limit and read a sample of its work, and you can switch it off at any time.', 'An AI app suits large jobs that you ask for now and then. These agents suit small ones that come up every day.'],
    needs: ['HubSpot credits. Your edition includes some each month, unused ones expire, and you can buy more. We estimate the use before anything is switched on.', 'A super admin who sets which data AI may use. HubSpot also has a switch for training its models on account data. It is on at first, and we go through it with you.'],
    rules: 'We would not use the prospecting agent to write to people who have been sued, because rules on attorney solicitation apply. It can help you reach partners, such as HR teams. The chat in the demo website uses fixed questions and no AI. The customer agent would be a later step, after your attorneys have approved its sources.'
  };

  /* "How AI is connected": a second map, drawn by data.js. The five platforms, the states and the drawer words come from data/data.js.
   * What works was tried on 24 December 2026 with Claude (tools/proposal/README.md). `on`: the lines a job uses. */
  M.aimap = {
    route: '/ai/connected', ui: { safe: 'Click a box or a line to read about it.' }, badge: '',
    title: 'How AI is connected',
    lede: 'You ask, the AI app reads your platforms, and it writes only what you approve.',
    map: 'Map of the AI app, your platforms and your approval', watch: 'Watch this job',
    pickTitle: 'Job', pick: [['all', 'All lines'], ['review', 'Account review'], ['morning', 'Monday report'], ['content', 'New pages'], ['cleanup', 'Contact cleanup']],
    jobs: {
      all: { text: 'Choose a job to see which lines it uses.' },
      review: { text: 'It reads the account, counts what is missing, and turns the fixes you approve into tasks and lists.', go: '/ai/review', on: ['ask', 'answer', 'readHub', 'plan', 'tasks'] },
      morning: { text: 'It compares last week\'s ad costs with signed agreements. The changes you approve become tasks for whoever runs the ads.', go: '/ai/morning', on: ['ask', 'answer', 'readAds', 'readHub', 'plan', 'tasks'] },
      content: { text: 'It compares what people search for with the pages you have. The pages you choose are written as drafts.', go: '/ai/content', on: ['ask', 'answer', 'readGsc', 'readHub', 'plan', 'drafts'] },
      cleanup: { text: 'It sorts every contact and gives a reason. After your approval it marks them and prepares the lists.', go: '/ai/cleanup', on: ['ask', 'answer', 'readHub', 'plan', 'tasks'] }
    },
    platforms: {
      you: { name: 'You', owner: 'Someone at your firm', text: 'Every job starts with a question from a person who has a HubSpot user of their own. The AI app sees only what that person may see.', go: [['/ai/review', 'Watch a review']] },
      app: { name: 'Your AI app', by: ['claude', 'openai'], owner: 'Claude, ChatGPT or another app you choose', text: 'It takes your question, looks up the answer in the platforms you connected, and suggests what to do. HubSpot has an official connection for both Claude and ChatGPT. What each can do differs and changes often, so we check it before you choose.', go: [['/ai/review', 'Watch a review'], ['/ai/morning', 'The Monday report']] },
      ok: { name: 'You approve', owner: 'A person at your firm', text: 'We set the connection to ask first. The app shows each change, and nothing is written until you say yes. That setting belongs to the AI app, so we also limit what its HubSpot user may change.', go: [['/ai/content', 'Approve a page yourself']] }
    },
    links: {
      ask: ['you', 'app', 'Question', 'works', 'What you want to know or have done, in plain words.', 'Whenever you ask. The app doesn\'t start by itself.', 'We used Claude to build much of the demo, one request at a time.'],
      answer: ['app', 'you', 'Answer', 'works', 'The answer, the places it was found, and suggestions for what to do.', 'Usually within minutes.', 'Claude answered from the demo\'s own accounts. Someone still has to check the answers, because AI can sound certain and be wrong.'],
      plan: ['app', 'ok', 'Plan', 'works', 'The list of changes it would like to make, with a reason for each.', 'Before anything is written.', 'North Star approved the changes before they were made in the demo account.'],
      readAds: ['ads', 'app', 'Costs', 'works', 'Campaigns, costs, clicks and the words people searched for.', 'When a question needs it.', 'Claude read the seven campaigns in the demo account. All are paused, so there are no costs in it.'],
      readGa: ['ga', 'app', 'Visits', 'ready', 'Visits, where they came from, and the events on your website. No names.', 'When a question needs it.', 'Claude can open the demo\'s Analytics. The report it asked for was still empty.'],
      readGsc: ['gsc', 'app', 'Search words', 'yours', 'What people typed before one of your pages appeared in Google\'s unpaid results.', 'When a question needs it.', 'Not connected to an AI app in the demo, because the demo website is kept out of Google.'],
      readHub: ['hub', 'app', 'Records', 'works', 'Leads, deals, debts, tasks, saved reports and the pages of your website, as far as your user may see them. Fields marked as sensitive stay closed unless a super admin opens them.', 'When a question needs it.', 'Claude reads the demo account through a key with limited rights. In your project you sign in with your own HubSpot user.'],
      tasks: ['ok', 'hub', 'Tasks', 'works', 'Tasks, notes, lists and changes to records. The official connections can\'t delete anything.', 'After your yes.', 'Claude created the demo\'s fields, stages and invented clients after we approved them.'],
      drafts: ['ok', 'web', 'Drafts', 'works', 'New pages and articles, as drafts. An attorney reads them and marketing publishes.', 'After you choose the subjects.', 'Claude prepared the demo\'s 57 pages as drafts. They went public after our approval.']
    },
    about: ['The other map shows data that moves by itself, day and night. An AI app moves nothing until someone asks, which is why it has a map of its own.', 'It reads from several platforms and writes to one place. Tasks, lists and drafts all end up in HubSpot, where your team already works. Your Google accounts are only read.'],
    note: 'HubSpot\'s own agents aren\'t on this map. They work inside HubSpot and need no connection.',
    needs: ['An AI app on a plan that allows these connections. Claude needs a paid plan.', 'A HubSpot super admin who approves the connection.', 'A separate connection for each Google platform. We set these up to read only.'],
    rules: 'Your attorneys decide what an AI app may read before anyone connects it. We write that down first.'
  };

  /* the introduction page, drawn by views.js like the other pages */
  var P = D.parts;
  D.pages['/ai'] = {
    title: 'AI apps and agents',
    lede: 'A map and six jobs to try. You approve or decline along the way, as you would in real life. The conversations are simulations.',
    body: P.go([['/ai/connected', 'How AI is connected', 'What an AI app reads, and what waits for your yes.'], ['/ai/review', 'Review the whole account', 'Find a missing deadline or a forgotten lead.'], ['/ai/move', 'Move from your current system', 'Match old statuses to new stages.'], ['/ai/morning', 'The Monday report', 'Last week\'s ad costs beside signed agreements.'],
        ['/ai/content', 'From a question to a page', 'Drafts in HubSpot, with notes for your attorney.'], ['/ai/cleanup', 'A clean contact list', 'Every contact sorted, with a reason.'], ['/ai/agents', 'HubSpot\'s own agents', 'A late chat, a client call, a field and a returned payment.']]) +
      P.ask([['ai-kinds', 'Automation, an agent or an AI app?'], ['ai-connect', 'How your AI app reaches HubSpot'], ['ai-before', 'What we set up before anyone connects'], ['ai-cost', 'What it costs'], ['ai-real', 'What is real here?'], ['ai-words', 'A few terms']])
  };
  D.info['ai-kinds'] = ['Automation, an agent or an AI app?', '<h3>Automation</h3>' + P.p('For steps that are always the same. A new form becomes a lead and a call task, by a fixed rule in HubSpot.') + '<h3>HubSpot\'s agents</h3>' + P.p('For small jobs that need some reading or writing, such as a short brief before a client is called. An event in HubSpot or a person starts them.') + '<h3>The AI app of your choice</h3>' + P.p('For large or unusual jobs across several systems. A person asks it, for example, to compare last week\'s ads with signed agreements.') + P.p('We start with automation, because it is predictable, and add AI where reading and writing take up your team\'s day.')];
  D.info['ai-connect'] = ['How your AI app reaches HubSpot', P.p('HubSpot offers official connections for the best-known AI apps. Other apps can connect through MCP, a common standard that lets an AI assistant work with other software. You sign in with your own HubSpot user, and the app sees only what that user can see.', 'A full connection can read contacts, leads, deals, debts, requests, campaigns, pages and reports. It can create and update records, tasks, notes, lists and stages, and prepare pages, articles and emails for you to approve.', 'It can\'t delete anything through HubSpot\'s official connections, and it can\'t read fields marked as sensitive unless a super admin opens them.', 'Some apps can only read, and some can change records but not pages. If you already use one, we check what it can do. If you don\'t, we help you choose.')];
  D.info['ai-before'] = ['What we set up before anyone connects', P.p('We write your rules down with your attorneys first, because they decide what AI may read. The American Bar Association covers this in Formal Opinion 512, which asks for informed consent before confidential client information goes into an AI tool, a firm policy, and a lawyer who checks the result.', 'Then we mark the sensitive fields in HubSpot and set the app to show each change and wait for a yes. HubSpot\'s audit log keeps the user\'s name with every change, and we check that this works with the app you choose.', 'Terms about training differ by app and by plan. We read them with you and choose a plan and settings that keep your data out of training.')];
  D.info['ai-cost'] = ['What it costs', P.p('Most AI apps need a paid plan for each person who uses the connection, and the price depends on the app. HubSpot\'s agents use HubSpot credits. Breeze Assistant, its built-in helper, does not.', 'We estimate both before you decide. You can start with one person and one job.')];
  D.info['ai-real'] = ['What is real here?', P.p('The first five jobs follow work we have done for clients and for ourselves, with other names and numbers. The sixth shows HubSpot\'s own agents. The conversations are simulations, because the demo firm has no real data.', 'We built the demo website, much of the HubSpot account behind it and this proposal with the help of AI.')];
  D.info['ai-words'] = ['A few terms', P.ul(['<b>AI app:</b> an AI assistant your team opens on a computer or phone. You write to it in plain words.', '<b>MCP:</b> the standard that connects an AI assistant to HubSpot, an ad account or another system.', '<b>Agent:</b> AI that carries out a job in several steps, inside limits you set.', '<b>Credits:</b> how HubSpot charges for the work of its agents.'])];
})();
