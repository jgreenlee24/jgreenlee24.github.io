export const profile = {
  name: 'Justin Greenlee',
  role: 'Senior full stack developer in Dallas',
  heading: 'Hi, I’m Justin.',
  about: [
    'I run two homebrew D&D campaigns. I like making places that feel real enough for my friends to get curious about, then finding out which little detail they latch onto. Sometimes it’s the thing I made up ten seconds ago.',
    'I also play guitar and piano, and I spend a lot of time outside with Lala. She doubles back on hikes to make sure I’m keeping up. Usually I’m not.',
  ],
  github: 'https://github.com/jgreenlee24',
  linkedin: 'https://www.linkedin.com/in/justin-greenlee-60306497/',
  email: 'mailto:jgreenlee24@gmail.com',
}

export const projects = [
  {
    id: 'scatterbrain-labs',
    theme: 'scatterbrain',
    name: 'Scatterbrain Labs',
    tagline: '…giving half-formed ideas room to grow.',
    summary: 'An independent creative technology studio and public lab for software, games, and design.',
    emphasis: 'I share how things are made, not just how they turn out.',
    status: 'In development',
    details: [
      'I started Scatterbrain Labs to tell the stories behind the things we make: the first sketch, the drafts that didn’t work, and the decisions that changed where a project was going. It’s also where I’m learning to draw and take photographs, and sharing what I learn along the way.',
      'Through the studio, I build websites, apps, and prototypes with small businesses and creators. A finished site can show what someone makes; it can also give them a place to tell the story of how they made it.',
    ],
  },
  {
    id: 'pathlings',
    theme: 'pathlings',
    name: 'Pathlings',
    tagline: '…building a gentler way to plan the day.',
    summary: 'An app I’m building to help you plan your day, reflect, and remember what else it could hold.',
    status: 'In development',
    details: [
      'I started designing Pathlings because I needed it myself. You check in with how you feel, what’s on your plate, and what you want more of. It helps you find a way through the day that fits, including things you care about but might not remember to put on a list.',
      'A fantasy guide gives the day a little character. You might start out with a Ranger’s perspective, change course when life happens, and come back to the Campfire to reflect on the day you actually lived.',
    ],
  },
  {
    id: 'create-landscapes-dfw',
    theme: 'landscapes',
    name: 'Create Landscapes DFW',
    tagline: '…making awesome websites for local businesses.',
    summary: 'A landscaping website built to turn visits into quote requests.',
    status: 'Live',
    details: [
      'I built the WordPress site for the seasonal launch and connected the quote form to HubSpot so new requests become leads.',
    ],
    href: 'https://createlandscapesdfw.com/',
    linkLabel: 'Visit createlandscapesdfw.com',
  },
]

export const experience = [
  { company: 'LTK', period: '2019–present', focus: 'Full stack engineering and technical leadership', summary: 'Led launches across web, iOS, and backend services. Led a Vue webview migration into React and iOS, modernized webpack, Jest, and Node tooling, and started a recurring operational review.' },
  { company: 'Capital One', period: '2018–2019', focus: 'Frontend engineering · contract', summary: 'Built Angular microfrontends using Web Components.' },
  { company: 'Masergy', period: '2017–2018', focus: 'Full stack engineering', summary: 'Built Go services and React and Angular interfaces, and worked with Docker and Kubernetes on Google Cloud.' },
  { company: 'Kibo Commerce', period: '2016–2017', focus: 'Software engineering', summary: 'Worked on authentication and commerce services in Java and Spring.' },
]

export const skills = [
  { group: 'Frontend', items: ['TypeScript', 'JavaScript', 'React', 'Vue'] },
  { group: 'Services & data', items: ['Go', 'Node.js', 'REST / OpenAPI', 'PostgreSQL'] },
  { group: 'Production & tooling', items: ['AWS', 'Docker', 'Kubernetes', 'Jest', 'Datadog'] },
]
