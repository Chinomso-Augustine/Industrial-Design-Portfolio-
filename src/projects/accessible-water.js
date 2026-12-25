import { projectAssets } from '../lib/project-assets'

const image = projectAssets('accessible-water')
const description = 'Our retrofit mouthpiece gives campuses an affordable way to upgrade existing public fountains so more people can drink directly from them or refill their reusable bottles.'

function photo(filename, alt, width = 1650, height = 2200) {
  const src = image(filename)
  const thumbnail = import.meta.env.PROD && src.endsWith('.jpg') ? src.replace(/\.jpg$/, '.webp') : undefined
  return { src, thumbnail, alt, width, height }
}

export const accessibleWaterProject = {
  id: 'accessible-water',
  slot: 6,
  title: 'Accessible Water Fountain',
  category: 'Product design',
  description,
  cover: image('fountain-concept.png'),
  coverAlt: 'Fountain render',
  metadata: [
    ['Type', 'Group Project'],
    ['Tools', 'Rhino, Saw'],
    ['Duration', '1 Year', '9/24'],
  ],
  hero: {
    src: image('fountain-concept.png'),
    alt: 'Fountain render',
    width: 1602,
    height: 1038,
  },
  overview: {
    title: 'Overview',
    layout: 'centered',
    paragraphs: [
      'For a class project, three classmates and I developed a retrofit mouthpiece for public drinking fountains. Our design gives campuses an affordable way to upgrade existing fountains so more people can drink directly from them or refill their reusable bottles.',
      'The following year, three of us submitted the project to the annual research conference at UC Davis. We then refined the design and presented our updated prototype.',
    ],
  },
  sections: [
    {
      id: 'understanding-the-problem',
      title: 'Understanding the Problem',
      layout: 'left',
      body: `Our research showed that more than 7,000 people in Sacramento were experiencing homelessness. We found few drinking fountains in public spaces, and only half of them worked.
We believe access to drinking water is a human right and that no one should be deprived of it. Installing new fountains in public ares seemed time consuming, so our team explored a quicker way to address this issue. We designed a retrofit mouthpiece that fits existing fountains and makes it easier to drink directly from them or refill a reusable bottle.`,
    },
    {
      id: 'ideation',
      title: 'Crazy 8',
      body: 'Crazy 8 is a rapid brainstorming exercise in which designers sketch eight different ideas in eight minutes. We used it to explore ways to make drinking and refilling bottles easier at existing campus fountains.',
      layout: 'split',
      images: [
        {
          src: image('crazy-8.png'),
          alt: 'Ideation sketches',
          width: 980,
          height: 750,
        },
      ],
    },
    {
      id: 'workshop',
      title: 'Inclusive, everyday hydration.',
      layout: 'split-reverse',
      images: [photo('prototyping-02.jpg', 'Workshop assembly')],
    },
    {
      id: 'value-proposition',
      title: 'Value Proposition',
      body: 'The design improves everyday hydration without requiring full fountain replacement.',
      bullets: [
        'Fits existing fountain systems.',
        'Supports drinking and bottle filling.',
        'Encourages reusable bottle habits.',
      ],
      layout: 'split',
      images: [
        photo('prototyping-01.jpg', 'Plywood prep', 2200, 1650),
        photo('prototyping-03.jpg', 'Cutting plywood', 2200, 1650),
      ],
    },
    {
      id: 'prototypes',
      title: 'Design and Prototyping',
      body: 'Three prototype rounds tested form, fit, water flow, and installation clarity.',
      subsections: [
        {
          id: 'geometry',
          title: 'Prototype 1',
          body: 'Basic geometry',
          images: [
            photo('prototype-01-a.jpg', 'Cardboard prototype', 1237),
            photo('prototype-01-b.jpg', 'Prototype profile', 1237),
          ],
        },
        {
          id: 'fit',
          title: 'Prototype 2',
          body: 'Fit and comfort',
          images: [
            photo('prototype-02-a.jpg', 'Mouthpiece prototype'),
            photo('prototype-02-b.jpg', 'Reverse view'),
          ],
        },
        {
          id: 'form',
          title: 'Prototype 3',
          body: 'Cleaner final form',
          images: [
            photo('prototype-03-a.jpg', 'Fountain prototype'),
            photo('prototype-03-b.jpg', 'Prototype back'),
          ],
        },
      ],
    },
    {
      id: 'validation',
      title: 'Validation and Next Step',
      body: 'Presented at a research conference and received strong feedback for campus relevance.',
      layout: 'grid',
      images: [
        photo('presentation-01.jpg', 'Fountain demonstration'),
        photo('presentation-03.jpg', 'Outdoor showcase'),
        photo('presentation-04.jpg', 'Research presentation', 1548),
        photo('presentation-02.jpg', 'Conference group', 2200, 1650),
      ],
    },
    {
      id: 'team',
      title: 'Project Team',
      layout: 'team',
      images: [
        ['team-chinomso.jpg', 'Chinomso Augustine'],
        ['team-devin.jpg', 'Devin Bangayan'],
        ['team-marilyn.jpg', 'Marilyn Bangayan'],
      ].map(([filename, name]) => ({ ...photo(filename, name), caption: name })),
    },
  ],
};
