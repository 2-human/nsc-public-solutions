/* North Star Communications: proposal hub built on the Merrowfield demo (hub-chassis 1.7.0). Public since 23 Dec 2026, no sign-in. Identity, look and
 * file lists only; every word is in data/content.js, data/try.js, data/media.js, data/data.js, data/ai.js and data/member.js. To send it to one firm by name, set `firm` in data/content.js. */
window.HUB_CONFIG = {
  id: 'merrowfield-proposal', title: 'North Star · HubSpot for debt-defense firms', lang: 'en', locale: 'en-US', currency: 'USD',
  home: '/proposal', theme: 'light',
  brand: { name: 'North Star', sub: 'Proposal and working demo', logo: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 41 41" fill="none" role="img" aria-label="North Star Communications mark (solid)">  <path d="M20.4927 41L17.9311 33.3152C17.1376 30.9282 15.7982 28.7591 14.0195 26.9804C12.2408 25.2017 10.0718 23.8624 7.68476 23.0689L0 20.4927L7.68476 17.9311C10.0718 17.1376 12.2408 15.7982 14.0195 14.0195C15.7982 12.2408 17.1376 10.0718 17.9311 7.68475L20.4927 0L23.0543 7.6994C23.8585 10.0723 25.2025 12.2262 26.9805 13.9915C28.7585 15.7568 30.922 17.0854 33.3006 17.8725L41 20.4341L33.3006 23.0103C30.9136 23.8039 28.7445 25.1432 26.9658 26.9219C25.1871 28.7006 23.8478 30.8697 23.0543 33.2567L20.4927 41Z" fill="currentColor"/></svg>' },
  fonts: { display: '"DM Serif Display", Georgia, serif', body: '"DM Sans", system-ui, sans-serif', import: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;800&family=DM+Serif+Display&display=swap' },
  tokens: { accent: '#0B0B0C', bg: '#F4F1EA', soft: '#ECE8DE', line: '#DCD7CB', ink: '#0B0B0C', mute: '#5E5B55', head: '#0B0B0C', accentSoft: '#E6E1D5', bar: '#0B0B0C', onBar: '#FFFFFF', onBarMute: 'rgba(255,255,255,.6)', barLine: 'rgba(255,255,255,.14)', barCtl: 'rgba(255,255,255,.08)', barHover: 'rgba(255,255,255,.16)' },
  skin: 'skin.css?v=d984cdf590',
  storage: { prefix: 'merrowfield-proposal' },
  modules: [],
  data: ['data/content.js?v=af3d74a61e', 'data/try.js?v=35b3ba2b8c', 'data/results.js?v=debc55baaf', 'data/media.js?v=8b1154e86c', 'data/data.js?v=2151a6ec30', 'data/ai.js?v=9f7639c08e', 'data/member.js?v=ecb63de366', 'data/site.js?v=a7eeea17dd', 'data/shots.js?v=fd237ac549'],
  dataOptional: [],
  views: ['views.js?v=3d1e725324', 'proto.js?v=286ae0cf5c', 'media.js?v=27c2d3418d', 'data.js?v=004df6bdfa', 'member.js?v=bc68ef7d98'],
  labels: {
    filter: 'Filter the menu'
  }
};
