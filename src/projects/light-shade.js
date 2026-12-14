export const lightShadeProject = {
  id: 'light-shade',
  slot: 4,
  title: 'Split Shade',
  category: 'Industrial design',
  cover: `${import.meta.env.BASE_URL}images/projects/light-shade/Front.png`,
  coverAlt: 'Exploded view',
  metadata: [
    ['Type', 'Individual Class Project'],
    ['Tools', 'Rhino 8, 3D printer, & Laser cutter'],
    ['Materials', '3D-printed plastic and laser cut wood'],
    ['Duration', '3 weeks'],
  ],
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      body: `A light shade that improve room sharing experiences among students and those
      sharing a space by dimming half of a room while keeping the other half bright`,
    },
    {
      id: 'inspiration',
      title: 'Inspiration',
      layout: 'split',
      body: `Sharing a room with my housemate since freshmen year has its challenges especially when it comes to controlling the room light. 
      My roommate sleeps very early and studies in full brightness. While I sleep late and preferred studying with a dimmed like. To respect his sleep, I often move to
      the dinning table to finish my work. To prevent this frequent transition between rooms, I decided to create a 
      light shade that dims half of the room while keeping half bright. 
      `,
      images: [
        {
          src: `${import.meta.env.BASE_URL}images/projects/light-shade/Inspo1.jpg`,
          alt: 'Beige drum shade with a brass center cap',
          width: 600,
          height: 600,
        },
        {
          src: `${import.meta.env.BASE_URL}images/projects/light-shade/inspo2-transparent.png`,
          alt: 'Cream drum shade with a brushed metal mount',
          width: 1254,
          height: 1254,
        },
        {
          src: `${import.meta.env.BASE_URL}images/projects/light-shade/Inspo3.jpg`,
          alt: 'White dome ceiling light with dark bronze trim',
          width: 600,
          height: 600,
        },
      ],
    },
    {
      id: 'how-might-we',
      title: 'How Might We',
      body: `How might we design a lighting product for a shared bedroom that gives one person enough light to study while the other sleeps undisturbed?`,
    },
    {
      id: 'concept-sketches',
      title: 'Concept Sketches',
      body: `Mauris et ipsum sit amet augue lacinia tincidunt. Sed consequat erat nec est iaculis, a pulvinar sem mattis.`,
    },
    {
      id: '3d-iterations',
      title: '3D Iterations',
      body: `Aenean finibus quam quis tellus interdum aliquet. Phasellus varius enim sed leo vestibulum, vitae cursus sem sagittis.`,
    },
    {
      id: '3d-model',
      title: 'Light Shade 3D Model',
      body: `Nunc feugiat tellus a lectus laoreet, vel bibendum risus volutpat. Nulla facilisi. Fusce sed orci non urna aliquam posuere.`,
    },
    {
      id: 'cutting-the-parts',
      title: 'Cutting the Parts',
      body: `Praesent molestie libero quis mi elementum, eget volutpat enim facilisis. Ut tempus turpis sit amet nisl congue fringilla.`,
    },
    {
      id: 'assembling',
      title: 'Assembling',
      body: `Etiam tincidunt magna at tellus blandit, vel aliquet leo pharetra. Curabitur ac odio commodo, dictum mauris sed, gravida nisl.`,
    },
    {
      id: 'final-piece',
      title: 'Final Piece',
      body: `Suspendisse ac massa vitae lorem sollicitudin pharetra. Cras blandit erat at nulla interdum, sed iaculis elit pellentesque.`,
    },
  ],
}
