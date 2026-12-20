export const lightShadeProject = {
  id: 'light-shade',
  slot: 4,
  title: 'Split Shade',
  category: 'Industrial design',
  description: 'Split Shade directs light toward one side of a shared bedroom so one person can study while the other sleeps. See the Rhino model, prototype and lighting tests.',
  cover: `${import.meta.env.BASE_URL}images/projects/light-shade/Front.png`,
  coverAlt: 'Exploded view',
  metadata: [
    ['Type', 'Individual Class Project'],
    ['Tools', 'Rhino 8, 3D printer, & Laser cutter'],
    ['Duration', '3 weeks', '11/26'],
  ],
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      layout: 'centered',
      body: `A light shade that improve room sharing experiences among students and those
      sharing a space by dimming half of a room while keeping the other half bright`,
    },
    {
      id: 'challenge',
      title: 'The Challenge',
      layout: 'split',
      body: `Sharing a room with my housemate since freshmen year has its challenges especially when it comes to controlling the room light.
      My roommate sleeps very early and studies in full brightness. While I sleep late and preferred studying with a dimmed like. To respect his sleep, I often move to
      the dinning table to finish my work. To prevent this frequent transition between rooms, I decided to create a
      light shade that dims half of the room while keeping half bright.`,
      images: [
        {
          src: `${import.meta.env.BASE_URL}images/projects/light-shade/challenge.png`,
          alt: 'Disturbed sleep',
          width: 1672,
          height: 941,
        },
      ],
    },
    {
      id: 'how-might-we',
      title: 'How Might We',
      layout: 'centered',
      body: `How might we design a lighting product for a shared bedroom that gives one person enough light to study while the other sleeps undisturbed?`,
    },
    {
      id: 'inspiration',
      title: 'Inspiration',
      layout: 'split',
      body: `Studying existing light shades helped me understand the structure and forms of my design.`,
      images: [
        {
          src: `${import.meta.env.BASE_URL}images/projects/light-shade/Inspo1.jpg`,
          alt: 'Beige shade',
          width: 600,
          height: 600,
        },
        {
          src: `${import.meta.env.BASE_URL}images/projects/light-shade/inspo2-transparent.png`,
          alt: 'Cream shade',
          width: 1254,
          height: 1254,
        },
        {
          src: `${import.meta.env.BASE_URL}images/projects/light-shade/Inspo3.jpg`,
          alt: 'Dome light',
          width: 600,
          height: 600,
        },
      ],
    },
    {
      id: 'sketches',
      title: 'Sketches',
      images: [
        {
          src: `${import.meta.env.BASE_URL}images/projects/light-shade/sketch.png`,
          alt: 'Lampshade sketches',
          width: 3800,
          height: 2400,
        },
      ],
    },
    {
      id: '3d-model',
      title: 'Rhino Model',
      model: {
        title: 'Light Shade 3D Model',
        src: `${import.meta.env.BASE_URL}images/projects/light-shade/FinishedLightShage.3dm`,
        downloadable: false,
        displayMode: 'rendered',
        useFileRenderSettings: true,
        background: '#1479C1',
        initialZoom: 1.25,
      },
    },
    {
      id: 'cutting-the-parts',
      title: 'Model Views',
      body: 'The shade looks white from the front and black from the back. The side view reveals where the two halves meet.',
      layout: 'grid',
      images: [
        ['back.png', 'Back view', 'Back', 1506],
        ['front1.png', 'Front view', 'Front', 1506],

        ['Side.png', 'Side view', 'Side', 1506],
        ['topV.png', 'Top view', 'Top', 1506],

        ['Bottom.png', 'Bottom view', 'Bottom', 1562],
        ['Parts.png', 'Exploded view', 'Exploded View', 1502],
      ].map(([filename, alt, caption, height]) => ({
        src: `${import.meta.env.BASE_URL}images/projects/light-shade/${filename}`,
        alt,
        caption,
        width: 2546,
        height,
      })),
    },
    {
      id: 'assembling',
      title: 'Physical Prototype',
      layout: 'centered',
      body: 'I 3D-printed the shade in black and white and laser-cut a wooden top plate to hold the bulb socket.',
      images: [
        ['p1.jpeg', 'Shade base'],
        ['p2.jpeg', 'Shade interior'],
        ['p3.jpeg', 'Assembled prototype'],

        ['p4.jpeg', 'Separate components'],
        ['p5.jpeg', 'Mounted bulb'],
        ['p6.jpeg', 'Wooden plate'],
      ].map(([filename, alt]) => ({
        src: `${import.meta.env.BASE_URL}images/projects/light-shade/${filename}`,
        alt,
        width: 3024,
        height: 4032,
      })),
      video: {
        src: `${import.meta.env.BASE_URL}images/projects/light-shade/DemoV.mp4`,
        poster: `${import.meta.env.BASE_URL}images/projects/light-shade/demo-poster.jpg`,
        label: 'Split Shade prototype lighting a desk beside a dimly lit bed',
        width: 1920,
        height: 1080,
      },
    },
    {
      id: 'situations',
      title: 'One Room, Two Routines',
      layout: 'centered',
      body: 'With Split Shade, anyone can share a room with little to no lighting issues.',
      images: [
        ['Situation4.png', 'Laptop study'],
        ['Situation5.png', 'Desk sketching'],
        ['Situation2.png', 'Getting dressed'],
        ['Situation6.png', 'Infant care'],
      ].map(([filename, alt]) => ({
        src: `${import.meta.env.BASE_URL}images/projects/light-shade/${filename}`,
        alt,
        width: 1448,
        height: 1086,
      })),
    },
    {
      id: 'reflection',
      title: 'Reflection',
      body: 'This project was originally intended to be a group project, where each member would develop individual prototypes of a shared product concept. During the early design phase, I identified an opportunity to address a problem I personally experienced while making effective use of the prototyping resources available. I took the initiative to propose an alternative design direction to my professor and, with their approval, independently developed Split Shade from concept to functional prototype. Taking ownership of the entire design process strengthened my confidence in evaluating design opportunities, making intentional decisions, and turning ideas into tangible solutions. Most importantly, this experience reinforced my passion for creating products that solve meaningful problems and fit naturally into everyday life.',
    },
  ],
}
