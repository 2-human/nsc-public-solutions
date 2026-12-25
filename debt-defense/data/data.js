/* House rules: data/content.js. Every word of "Data and reporting": the map of the connections, one person across the platforms and
 * the platforms' own screens. Layout and logic are in data.js, one folder up. "What each ad cost" and "From click to client" are in
 * data/media.js.
 *
 * What is real: the pictures come from the demo accounts, with account numbers and logins cropped out. A number screen is our own
 * drawing with invented results and says so. Never change a number inside a real picture.
 * The state of each connection was checked on 24 December 2026 (tools/proposal/README.md). Correct it here when it changes. */
(function () {
  var D = window.HUB_DATA, G = D.adResults, all = G.all, c = D.media.clients;
  function n(v) { return v.toLocaleString('en-US'); }
  function usd(v) { return '$' + Math.round(v).toLocaleString('en-US'); }
  var SAFE = { safe: 'The pictures come from the demo accounts. Results are invented, and no ad has been shown.' };
  var click = '$' + (G.campaigns[0].spend / G.campaigns[0].clicks).toFixed(2);

  D.media.connected = {
    route: '/data/connected', ui: { safe: 'Click a platform or a line to read about it.' }, badge: '',
    also: [['/member/connected', 'See where the member area fits in'], ['/ai/connected', 'See where an AI app fits in']],
    title: 'How it is connected',
    lede: 'Five platforms, the website and the reports, with what passes between them.',
    states: { works: 'Works in the demo', ready: 'Connected, no data yet', yours: 'Set up in your project' },
    words: { passes: 'What passes', when: 'When', state: 'In the demo', lines: 'Connected to', inside: 'See its screens', map: 'Map of the connections' },
    /* whose platform it is. A new one needs a line here and `by` on the platform; the icon then shows wherever the platform is named.
     * icon: the inside of a 24 by 24 picture, in the company's own colors */
    owners: {
      google: { name: 'Google', icon: '<path fill="#4285F4" d="M23.490 12.270c0-.790-.070-1.540-.190-2.270H12v4.510h6.470c-.290 1.480-1.140 2.730-2.400 3.580v3h3.860c2.260-2.090 3.560-5.170 3.560-8.820z"/><path fill="#34A853" d="M12 24c3.240 0 5.950-1.080 7.930-2.910l-3.860-3c-1.080.720-2.450 1.160-4.070 1.160-3.130 0-5.780-2.110-6.730-4.960H1.290v3.090C3.260 21.300 7.310 24 12 24z"/><path fill="#FBBC05" d="M5.270 14.290c-.250-.720-.380-1.490-.380-2.290s.140-1.570.380-2.290V6.620H1.290C.470 8.240 0 10.060 0 12s.470 3.760 1.290 5.380l3.980-3.090z"/><path fill="#EA4335" d="M12 4.750c1.770 0 3.350.610 4.600 1.800l3.420-3.420C17.950 1.190 15.240 0 12 0 7.310 0 3.260 2.700 1.290 6.620l3.980 3.090c.950-2.850 3.600-4.960 6.730-4.960z"/>' },
      claude: { name: 'Claude', icon: '<path fill="#D97757" d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/>' },
      openai: { name: 'OpenAI', icon: '<path fill="currentColor" d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/>' },
      hubspot: { name: 'HubSpot', icon: '<path fill="#FF7A59" d="M18.164 7.930V5.084a2.198 2.198 0 0 0 1.267-1.978v-.067A2.200 2.200 0 0 0 17.238.845h-.067a2.200 2.200 0 0 0-2.193 2.193v.067a2.196 2.196 0 0 0 1.252 1.973l.013.006v2.852a6.220 6.220 0 0 0-2.969 1.310l.012-.010-7.828-6.095A2.497 2.497 0 1 0 4.300 4.656l-.012.006 7.697 5.991a6.176 6.176 0 0 0-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.020-2.342 2.343a1.968 1.968 0 0 0-.580-.095h-.002a2.033 2.033 0 1 0 2.033 2.033 1.978 1.978 0 0 0-.100-.595l.005.014 2.317-2.317a6.247 6.247 0 1 0 4.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 1 1 3.215-3.207v.002a3.206 3.206 0 0 1-3.207 3.207z"/>' }
    },
    platforms: {
      ads: { name: 'Google Ads', by: 'google', owner: 'Belongs to Google', text: 'Shows your ads beside Google searches and charges for each click. The demo account has seven campaigns, all paused.', inside: 'ads' },
      web: { name: 'Website', by: 'hubspot', owner: 'Hosted on HubSpot', text: 'The 57 pages, the form and the chat. When a visitor arrives from an ad, the website keeps the campaign and the search words until the form is sent.', go: [['/try', 'Try the website']] },
      hub: { name: 'HubSpot', by: 'hubspot', owner: 'Belongs to HubSpot', text: 'Holds the person: the answers, the calls, the agreement and the payments. The website runs on HubSpot too, so its form and chat need no extra connection.', inside: 'hub' },
      gtm: { name: 'Tag Manager', by: 'google', owner: 'Belongs to Google', text: 'Decides which measuring code runs on the website. New measuring can be added here without changing the pages.', inside: 'gtm' },
      gsc: { name: 'Search Console', by: 'google', owner: 'Belongs to Google', text: 'Google\'s own report about your pages in its unpaid results: what people searched for, how often you appeared and how often they clicked.', inside: 'gsc' },
      ga: { name: 'Analytics', by: 'google', owner: 'Belongs to Google', text: 'Counts what visitors do on the website and where they came from. It also receives the stages from HubSpot, so one report covers the visit and what came of it.', inside: 'ga' },
      reports: { name: 'Reports', by: 'hubspot', owner: 'Hosted on HubSpot', text: 'Dashboards in HubSpot, drawn from the same records your team works in. They show where inquiries come from, how many calls it takes to reach people, and how many agreements lead to a first payment. With your ad costs connected, they also show what a client costs.', go: [['/data/platforms?show=hub', 'See a dashboard'], ['/data/results', 'What each ad cost']] }
    },
    /* id: from, to, the word on the map, state, what passes, when, and what we saw in the demo */
    links: {
      click: ['ads', 'web', 'Ad click', 'ready', 'The address of the page, with labels for the campaign, the ad group, the search words and the click itself.', 'At every click on an ad.', 'The labels are set on all seven campaigns. The ads are paused, so nobody has clicked one.'],
      form: ['web', 'hub', 'Form and chat', 'works', 'The person\'s answers, the campaign and search words that brought them, and the number Analytics gave the visit if they allowed cookies.', 'As soon as the form is sent or the chat has a way to reach the person.', 'The form and the chat create the contact, the lead and the task to call. The first labels from a real ad come when your ads run.'],
      events: ['web', 'gtm', 'Visits', 'works', 'Pages opened, buttons and phone numbers pressed, and each step of the form. Amounts and answers stay out.', 'During the visit, once the visitor has allowed cookies. Before that, Tag Manager isn\'t loaded at all.', 'We visited the live website, allowed cookies and saw it load.'],
      tags: ['gtm', 'ga', 'Events', 'works', 'The same events, each with the page, the section and the button it came from.', 'Within seconds.', 'Our test visit appeared in the live view of Analytics.'],
      stages: ['hub', 'ga', 'Stages', 'works', 'The stage a person has reached: qualified, agreement sent, first payment cleared, or closed without an agreement. A new client also brings the amount of the deal. No name, email or phone number goes along.', 'Every three hours, for people who sent the form and allowed cookies.', 'Test stages arrived in Analytics. The sample clients never visited the website, so nothing is sent for them.'],
      records: ['hub', 'reports', 'Records', 'works', 'Contacts, leads, deals and calls, with the source of each inquiry.', 'Whenever the dashboard is refreshed. Nobody has to export or copy anything.', 'The dashboards are real and count the demo\'s invented people. Ad costs are missing, because the demo\'s ads have never run.'],
      search: ['web', 'gsc', 'Google searches', 'ready', 'The unpaid results your pages appear in, the search words, the position and the clicks.', 'Google updates it daily, about two days behind.', 'Google has confirmed that the website is ours. We keep the demo out of Google\'s results so nobody mistakes it for a real firm, and the report stays empty.'],
      words: ['gsc', 'ga', 'Search words', 'ready', 'Unpaid search words and clicks, shown beside your other visits.', 'Daily, about two days behind.', 'The two are linked. There is nothing to show until a website appears in Google.'],
      results: ['ga', 'ads', 'Results', 'yours', 'Which clicks became inquiries, qualified inquiries and clients. Google can then look for more searches like those.', 'Usually within a day.', 'The four results are ready in the demo\'s Google Ads account. It is a test account, and Google doesn\'t let those connect to Analytics.'],
      costs: ['ads', 'hub', 'Ad costs', 'yours', 'What each campaign spent, so HubSpot can divide it by the clients it brought.', 'HubSpot collects it during the day.', 'It needs an active Google Ads account that belongs to your firm.']
    },
    about: ['Each platform answers a different question. Google Ads knows what a click cost, Analytics knows what the visitor did next, and HubSpot knows whether that person became a client. The lines on the map carry enough between them to read the three together.', 'Solid lines already work in the demo. Dashed lines are connected and wait for data. Dotted lines need your own accounts.'],
    note: 'A visitor who declines cookies is never counted in Analytics. If that person sends the form, HubSpot still gets it.',
    needs: ['Your own Google Ads, Analytics, Tag Manager and Search Console accounts. The last three are free.', 'Someone at the firm who owns them. We work as invited users, so everything stays yours if we part ways.', 'A cookie banner and a privacy policy that name what you use. Both are part of the website we build.'],
    rules: 'Your attorneys decide what may leave HubSpot. In the demo that is the stage, the date and, for a client, the amount of the deal.'
  };

  /* what each platform records at each step: [platform, line, small line] */
  D.media.track = {
    route: '/data/person', ui: { safe: 'Jordan and the results are invented. No ad has been shown.' },
    title: 'One person, five platforms',
    lede: 'Follow Jordan from the search to the first payment and see what each platform has written down.',
    order: ['ads', 'gsc', 'gtm', 'ga', 'hub'], none: 'Nothing yet', fresh: 'New',
    steps: [
      { name: 'Search', title: 'Jordan sees your ad', text: 'Jordan searches for "served court papers". Your ad is on top, and one of your pages is further down in the unpaid results.', go: 'Click the ad',
        adds: [['ads', 'Ad shown', 'Campaign: Respond in time'], ['gsc', 'Page shown', 'Unpaid result for "served court papers"']] },
      { name: 'Click', title: 'The website opens', text: 'The address carries the campaign and the search words. The cookie banner is on the screen, so nothing is measured yet.', go: 'Allow cookies',
        adds: [['ads', 'One click, ' + click, 'Ad group: Served papers']] },
      { name: 'Cookies', title: 'Jordan allows cookies', text: 'Now Tag Manager loads and the visit is counted. Analytics gives Jordan a number and doesn\'t learn the name.', go: 'Send the form',
        adds: [['gtm', 'Loaded', 'Permission given at 10:32 AM'], ['ga', 'Page opened', 'From: Google, paid ad']] },
      { name: 'Form', title: 'Jordan sends the form', text: 'HubSpot gets the answers together with the ad. The others only learn that somebody asked for help.', go: 'Call Jordan',
        adds: [['gtm', 'Event passed on', 'generate_lead'], ['ga', 'New inquiry', 'generate_lead'], ['ads', 'One inquiry', 'Counted for the click'], ['hub', 'Contact: Jordan Ellis', '$17,000, being sued. Respond in time, "served court papers"'], ['hub', 'Task to call', 'Due in 5 minutes']] },
      { name: 'Call', title: 'Intake qualifies Jordan', text: 'Alex calls and moves the lead to Qualified. The stage reaches Analytics within three hours, and Google Ads after that.', go: 'Send the agreement',
        adds: [['hub', 'Lead: Qualified', 'Moved by intake after the call'], ['ga', 'Qualified inquiry', 'qualify_lead'], ['ads', 'One qualified inquiry', 'Counted for the same click']] },
      { name: 'Agreement', title: 'The agreement goes out', text: 'The deal moves to Agreement sent. Google Ads isn\'t told, because it only gets the results you want more of.', go: 'Clear the first payment',
        adds: [['hub', 'Deal: Agreement sent', 'With the debts to enroll'], ['ga', 'Agreement sent', 'send_contract']] },
      { name: 'Payment', title: 'The first payment clears', text: 'Jordan is a client. You can now say what this client cost, and Google can look for similar searches.',
        adds: [['hub', 'Deal: First payment cleared', 'Program started'], ['ga', 'New client', 'close_convert_lead'], ['ads', 'One client', 'Counted for the click that cost ' + click]] }],
    about: ['Every platform keeps its own record, and none of them has the whole story. HubSpot is the only one that knows who Jordan is.', 'When Jordan sends the form, the website adds the Analytics number to the contact. That number is how a stage in HubSpot finds its way back to the visit.'],
    note: 'Jordan is invented, and the demo\'s ads have never run. The names in small letters, such as generate_lead, are the ones used in the demo\'s Analytics.',
    needs: ['A visitor who allows cookies. Without that, only HubSpot has a record, and Google Ads can count the click and nothing after it.', 'Intake moving leads and deals as they work. The stages come from that, so nobody fills in a report.']
  };

  D.media.inside = {
    route: '/data/platforms', ui: SAFE, badge: '',
    title: 'Inside the platforms',
    lede: 'Screens from the demo accounts, and what they look like with a few months of results.',
    pickTitle: 'Platform',
    pick: [['hub', 'HubSpot'], ['gtm', 'Tag Manager'], ['ga', 'Analytics'], ['ads', 'Google Ads'], ['gsc', 'Search Console']],
    real: 'Picture from the demo account', invented: 'Invented numbers', view: 'Screen',
    screens: {
      hub: [
        { name: 'Inquiries by source', shot: 'dash-intake', text: 'A dashboard in HubSpot. The people in it are invented, the charts are HubSpot\'s own.' },
        { name: 'Lead board', shot: 'board-leads', text: 'Intake moves each inquiry along this board. The stages sent to Analytics start here.' }],
      gtm: [
        { name: 'What it sends', shot: 'gtm-tags', text: 'Three rules: one for page views, one for what people do on a page, and one for inquiries.' },
        { name: 'Details', shot: 'gtm-variables', text: 'Each event says where on the page it happened. The names are the same in every tool.' }],
      ga: [
        { name: 'From inquiry to client', head: ['Event', 'Meaning', 'People'], rows: c.steps.map(function (s, i) { return [c.record[i][2], s, n(all.steps[i])]; }), text: 'The stages from HubSpot next to the website\'s own event. Expect Analytics to show fewer people than HubSpot, because some visitors decline cookies.' },
        { name: 'Details it keeps', shot: 'ga-fields', text: 'The details that arrive with each event, set up so you can filter a report by them.' },
        { name: 'Link to Search Console', shot: 'ga-search-console', text: 'Analytics reads the unpaid search words from Search Console.' }],
      ads: [
        { name: 'Campaign results', head: ['Campaign', 'Spent', 'Clicks', 'Inquiries', 'Clients', 'Per client'], rows: G.campaigns.map(function (x) { return [x.name, usd(x.spend), n(x.clicks), n(x.steps[0]), n(x.steps[4]), usd(x.spend / x.steps[4])]; }), total: ['Total', usd(all.spend), n(all.clicks), n(all.steps[0]), n(all.steps[4]), usd(all.spend / all.steps[4])], text: 'What the campaign list tells you once clients are sent back to Google Ads.' },
        { name: 'Campaigns', shot: 'ads-campaigns', text: 'Seven campaigns, one for each kind of problem. All of them are paused.' },
        { name: 'What counts as a result', shot: 'ads-conversions', text: 'Four results, from the website form to the first payment. They wait for data because the ads are paused.' }],
      gsc: [
        { name: 'Search words', head: ['Search words', 'Shown', 'Clicks', 'Position'], rows: [['how to answer a debt lawsuit', '2,140', '96', '6.2'], ['debt collector calling my work', '1,320', '71', '5.4'], ['served court papers credit card', '980', '58', '4.8'], ['stop wage garnishment', '1,760', '44', '9.1'], ['merrowfield legal', '210', '139', '1.1'], ['medical debt in collections', '1,090', '27', '11.3']], text: 'What people searched for when an unpaid result from your website was shown. It is a good list of pages to write next.' },
        { name: 'Ownership', shot: 'gsc-owner', text: 'Google has confirmed that the demo website is ours. The website itself is kept out of Google\'s results.' }]
    },
    about: ['Pictures come from the demo\'s own accounts. We cropped out account numbers and logins.', 'Screens marked "Invented numbers" are drawings. The demo\'s ads have never run and its website isn\'t in Google, so the real reports are empty. The results are the same ones used in "What each ad cost" and "From click to client".']
  };

  D.pages['/data'] = {
    title: 'Data and reporting',
    lede: 'How the ads, the website and HubSpot are connected, and what you can read from them together.',
    body: D.parts.go([['/data/connected', 'How it is connected', 'A map of the platforms and what passes between them.'], ['/data/person', 'One person, five platforms', 'From the search to the first payment.'], ['/data/platforms', 'Inside the platforms', 'HubSpot, Tag Manager, Analytics, Google Ads and Search Console.'],
      ['/data/results', 'What each ad cost', 'Per click, per inquiry and per client.'], ['/data/clients', 'From click to client', 'Seven Google campaigns, followed to the first payment.'], ['/member/reports', 'What the member area tells you', 'Who signs in, what clients ask for and whom they invite.']]) + D.parts.ask([['data-real', 'What is real here?']])
  };
  D.info['data-real'] = ['What is real here?', D.parts.p('The website, HubSpot, Tag Manager, Analytics and Search Console are real accounts, and they are connected the way the map shows. The Google Ads account is real too, but it is a test account. It holds the campaigns and can\'t show them to anyone.', 'All people and results are invented. A screen that has invented numbers says so.', 'In your project the same connections are made in accounts that belong to your firm, and we test them with one real visit before the first ad runs.')];
})();
