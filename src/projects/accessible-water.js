function image(filename) {
  const projectPath = 'images/projects/accessible-water/';
  return import.meta.env.BASE_URL + projectPath + filename;
}

export const accessibleWaterProject = {
  id: 'accessible-water',
  slot: 3,
  title: 'Accessible Water Fountain',
  category: 'Product design',
  summary: 'Retrofitting public fountains for inclusive, everyday hydration.',
  cover: image('fountain-concept.png'),
  coverAlt: 'Fountain render',
  metadata: [
    ['Type', 'UI/UX + Product Design'],
    ['Project Type', 'Physical Product Concept'],
    ['Scope', 'Research + Prototyping'],
    ['Context', 'UC Davis'],
  ],
  hero: {
    src: image('fountain-concept.png'),
    alt: 'Fountain render',
    width: 1602,
    height: 1038,
  },
  overview: {
    title: 'Inclusive, everyday hydration.',
    paragraphs: [
      'A retrofit mouthpiece that makes existing fountains easier to use for direct drinking and reusable bottle filling.',
    ],
  },
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      body: 'A retrofit concept for making existing campus fountains more accessible, useful, and affordable to upgrade.',
      layout: 'split-reverse',
      images: [
        {
          src: image('prototyping-02.jpg'),
          alt: 'Workshop assembly',
          width: 2200,
          height: 1650,
        },
      ],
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
      layout: 'grid',
      images: [
        {
          src: image('prototyping-01.jpg'),
          alt: 'Plywood prep',
          width: 2200,
          height: 1650,
        },
        {
          src: image('prototyping-03.jpg'),
          alt: 'Cutting plywood',
          width: 2200,
          height: 1650,
        },
      ],
    },
    {
      id: 'ideation',
      title: 'How Might We',
      body: 'We focused ideation around access, refill behavior, and campus feasibility.',
      bullets: [
        'Improve access for more users.',
        'Add refill behavior cleanly.',
        'Keep adoption realistic.',
      ],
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
      id: 'prototypes',
      title: 'Design and Prototyping',
      body: 'Three prototype rounds tested form, fit, water flow, and installation clarity.',
      bullets: [
        'Prototype 1: basic geometry.',
        'Prototype 2: fit and comfort.',
        'Prototype 3: cleaner final form.',
      ],
      layout: 'grid',
      images: [
        {
          src: image('prototype-01-a.jpg'),
          alt: 'Cardboard prototype',
          width: 1237,
          height: 2200,
        },
        {
          src: image('prototype-01-b.jpg'),
          alt: 'Prototype profile',
          width: 1237,
          height: 2200,
        },
        {
          src: image('prototype-02-a.jpg'),
          alt: 'Mouthpiece prototype',
          width: 2200,
          height: 1650,
        },
        {
          src: image('prototype-02-b.jpg'),
          alt: 'Reverse view',
          width: 2200,
          height: 1650,
        },
        {
          src: image('prototype-03-a.jpg'),
          alt: 'Fountain prototype',
          width: 2200,
          height: 1650,
        },
        {
          src: image('prototype-03-b.jpg'),
          alt: 'Prototype back',
          width: 2200,
          height: 1650,
        },
      ],
    },
    {
      id: 'validation',
      title: 'Validation and Next Step',
      body: 'Presented at a research conference and received strong feedback for campus relevance.',
      layout: 'grid',
      images: [
        {
          src: image('presentation-01.jpg'),
          alt: 'Fountain demonstration',
          width: 2200,
          height: 1650,
        },
        {
          src: image('presentation-02.jpg'),
          alt: 'Conference group',
          width: 2200,
          height: 1650,
        },
        {
          src: image('presentation-03.jpg'),
          alt: 'Outdoor showcase',
          width: 2200,
          height: 1650,
        },
        {
          src: image('presentation-04.jpg'),
          alt: 'Research presentation',
          width: 1548,
          height: 2200,
        },
      ],
    },
    {
      id: 'team',
      title: 'Project Team',
      layout: 'team',
      images: [
        {
          src: image('team-chinomso.jpg'),
          alt: 'Chinomso Augustine',
          width: 2200,
          height: 1650,
        },
        {
          src: image('team-devin.jpg'),
          alt: 'Devin Bangayan',
          width: 2200,
          height: 1650,
        },
        {
          src: image('team-marilyn.jpg'),
          alt: 'Marilyn Bangayan',
          width: 2200,
          height: 1650,
        },
        {
          src: image('team-crow.jpg'),
          alt: 'Crow Raya',
          width: 2200,
          height: 1237,
        },
      ],
    },
  ],
};
