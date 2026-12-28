import { projectAssets } from '../lib/project-assets'

const image = projectAssets('accessible-water')
const description = 'Re/Fill is a retrofit mouthpiece for public fountains that lets people drink directly or fill a reusable bottle by turning a single knob.'

function photo(filename, alt, width = 1650, height = 2200) {
  const src = image(filename)
  const thumbnail = import.meta.env.PROD && /\.jpe?g$/.test(src) ? src.replace(/\.jpe?g$/, '.webp') : undefined
  return { src, thumbnail, alt, width, height }
}

export const accessibleWaterProject = {
  id: 'accessible-water',
  slot: 2,
  title: 'Accessible Water Fountain',
  category: 'Product design',
  description,
  cover: image('fountain-concept.png'),
  coverAlt: 'Fountain render',
  metadata: [
    ['Type', 'Group Project'],
    ['Tools', 'Woodshop'],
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
      'In fall 2024, three classmates and I developed Re/Fill for our DES 001 class at UC Davis. We designed the retrofit mouthpiece to give parks and campuses an affordable way to upgrade existing fountains so people can drink directly or fill a reusable bottle. The following year, three of us submitted Re/Fill to the annual research conference at UC Davis, refined the design, and presented our updated prototype.',
    ],
  },
  sections: [
    {
      id: 'understanding-the-problem',
      title: 'Exploring Potential Problems',
      layout: 'split',
      body: `Our research showed that more than 7,000 people in Sacramento were experiencing homelessness. We initially thought of advocating for more public showers and restrooms or spreading awareness of lack of public water access, but due to legal restrictions, we redirected to something feasible. We found few drinking fountains in Sacramento’s public spaces, and only half of them worked. Since installing new fountains would take time, we looked for ways to make the working ones more useful.`,
      images: [
        { ...photo('Idea1.jpeg', 'Awareness sketches', 2658, 1942), caption: 'Flyer 1' },
        { ...photo('Idea2.jpeg', 'Fountain concepts', 2477, 1660), caption: 'Flyer 2' },
        {
          src: image('crazy-8.png'),
          alt: 'Ideation sketches',
          caption: 'Flyer 3',
          width: 980,
          height: 750,
        },
      ],
    },
    {
      id: 'sketches',
      title: 'Sketches',
      layout: 'row',
      images: [
        photo('sketch1.jpeg', 'Fountain profile', 2742, 2848),
        photo('Idea3.jpeg', 'Interactive fountain', 2406, 2322),
        photo('Sketch3.jpg', 'Valve diagram', 667, 857),
        photo('sketch2.jpg', 'Spout dimensions', 743, 476),
        photo('exploded-view.jpg', 'Exploded view', 767, 491),
        photo('flow-selector.png', 'Selector instructions', 530, 377),
      ],
    },
    {
      id: 'prototypes',
      title: 'Design and Prototyping',
      layout: 'centered',
      subsections: [
        {
          id: 'geometry',
          title: 'Prototype 1',
          images: [
            photo('prototype-01-a.jpg', 'Cardboard prototype', 1237),
            photo('prototype-01-b.jpg', 'Prototype profile', 1237),
          ],
        },
        {
          id: 'fit',
          title: 'Prototype 2',
          images: [
            photo('prototype-02-a.jpg', 'Mouthpiece prototype'),
            photo('prototype-02-b.jpg', 'Reverse view'),
          ],
        },
        {
          id: 'form',
          title: 'Prototype 3',
          images: [
            photo('prototype-03-a.jpg', 'Fountain prototype'),
            photo('prototype-03-b.jpg', 'Prototype back'),
          ],
        },
      ],
    },
    {
      id: 'class-presentation',
      title: 'Class Presentation',
      body: 'All four of us presented Re/Fill at Chaos in the Courtyard, our fall 2024 class showcase. We used the tabletop prototype to show classmates how a single knob directs water to either the drinking spout or the bottle filler.',
      layout: 'centered',
      images: [
        photo('CP2.jpeg', 'Prototype display', 3024, 4032),
        photo('CP3.jpeg', 'Classmates watching', 3024, 4032),
        photo('CP4.jpeg', 'Team demonstration', 3024, 4032),
        photo('cp6.jpeg', 'Courtyard exhibit', 2268, 4032),
        photo('cp7.jpg', 'Fountain demonstration'),
      ],
    },
    {
      id: 'build',
      title: 'Building Towards the Conference',
      body: 'Five months after our final class presentation, UC Davis opened applications for its annual research conference. Encouraged by the response from our peers, professors, and Re/Fill’s potential to improve access to drinking water, we decided to submit our work. One teammate chose not to continue, so Devin, Marilyn, and I began designing a full-scale working fountain for the conference.',
      layout: 'row',
      images: [
        photo('prototyping-01.jpg', 'Plywood prep', 2200, 1650),
        photo('prototyping-03.jpg', 'Cutting plywood', 2200, 1650),
        photo('prototyping-02.jpg', 'Workshop assembly'),
      ],
    },
    {
      id: 'validation',
      title: 'Presenting Re/Fill',
      body: 'At the annual UC Davis research conference, Devin, Marilyn, and I presented the full-scale version of Re/Fill. We showed visitors how the two-way spout worked on a freestanding fountain.',
      layout: 'centered',
      images: [
        photo('Conference .jpeg', 'Conference hall', 4032, 3024),
        photo('presentation-04.jpg', 'Research presentation', 1548),
        photo('presentation-02.jpg', 'Conference group', 2200, 1650),
      ],
    },
    {
      id: 'team',
      layout: 'team',
      images: [
        ['team-chinomso.jpg', 'Chinomso Augustine'],
        ['team-devin.jpg', 'Devin Bangayan'],
        ['team-marilyn.jpg', 'Marilyn Bangayan'],
        ['final.jpeg', 'Final Prototype', 3024, 4032],
      ].map(([filename, caption, width, height]) => ({ ...photo(filename, caption, width, height), caption })),
    },
    {
      id: 'reflection',
      title: 'Reflection',
      body: `Working with this team reinforced the value of taking initiative and pursuing opportunities beyond the initial scope of a project. What began as a class assignment evolved into a presentation at UC Davis’s annual conference and an effort to develop a functional prototype in Davis before expanding to Sacramento. After the conference, we inspected UC Davis outdoor and indoor water fountains, consulted with professors that wanted our product in their departments, and explored production possibilities with the university’s manufacturing department. Although our grant applications were unsuccessful, this experience strengthened my ability to collaborate, navigate real-world challenges, and pursue meaningful design solutions with determination and persistence.`,
    },
  ],
};
