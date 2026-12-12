const imageDirectory = `${import.meta.env.BASE_URL}images/projects/adu-housing/`

export const aduHousingProject = {
  id: 'adu-housing',
  slot: 2,
  title: 'ADU House',
  cover: `${imageDirectory}house.png`,
  coverAlt: 'Exterior rendering of an accessory dwelling unit with rooftop solar panels',
  metadata: [
    ['Type', 'Individual Class Project'],
    ['Tools', 'Rhino 3D model'],
    ['Material', 'Online Model'],
    ['Duration', '4 weeks'],
  ],
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      layout: 'left',
      body: `For my Interior Design final, we were challenged to select an attached garage around Davis 
      and redesign the interior structure into an Accessory Dwelling Unit. My goal was to create a spacious 
      space for meditation and easy to navigate with many natural light. `,
    },
    {
      id: 'how-might-we',
      title: 'How Might We',
      layout: 'centered',
      body: 'How might we turn an attached garage into a light-filled home that feels spacious, is easy to move through, and offers a quiet place to meditate?',
    },
    {
      id: 'inspiration',
      title: 'Inspiration',
      layout: 'left',
      subsections: [
        {
          id: 'observing-light-and-shadow',
          title: 'Observing Light and Shadow',
          body: 'Observing my environment and its patterns, textures, and forms inspired the shape I explored. I studied the lights and shadows creating by my surroundings.',
          images: [
            {
              src: `${imageDirectory}shawo1.jpeg`,
              alt: 'Alternating black and white diamonds in a textured surface',
              width: 1621,
              height: 2226,
            },
            {
              src: `${imageDirectory}shadwo2.jpeg`,
              alt: 'A narrow streak of light on a dark surface',
              width: 1014,
              height: 1405,
            },
            {
              src: `${imageDirectory}shawdo3.jpeg`,
              alt: 'A diagonal shadow and a patch of reflected light on a paneled wall',
              width: 1080,
              height: 1616,
            },
          ],
        },
        {
          id: 'translating-my-observation',
          title: 'Translating my Observation',
          align: 'right',
          body: 'Then translated my observation into a physical model, analyzing how differnt light direction affect the interior space',
          images: [
            ['Insp1.jpeg', 'Spotlit model'],
            ['Insp2.jpeg', 'Angled light'],
            ['Insp3.jpeg', 'Star projection'],
            ['Insp4.jpeg', 'Diamond cutouts'],
            ['Insp5.jpeg', 'Side lighting'],
            ['Insp6.jpeg', 'Diamond projections'],
            ['Insp7.jpeg', 'Triangular light'],
            ['insp8.jpeg', 'Pinwheel projection'],
            ['insp9.jpeg', 'Illuminated pinwheel'],
          ].map(([filename, alt]) => ({ src: `${imageDirectory}${filename}`, alt, width: 3024, height: 4032 })),
        },
        {
          id: '3d-model-translation',
          title: '3D Model Translation',
          body: 'Using Rhino, I combined my best patterns into one interior space.',
          images: [
            ['box1.png', 'Box perspective'],
            ['box2.png', 'Stepped opening'],
            ['box3.png', 'Floor patterns'],
          ].map(([filename, alt]) => ({ src: `${imageDirectory}${filename}`, alt, width: 2546, height: 1562 })),
        },
      ],
    },
    {
      id: 'selected-house',
      title: 'Selected House',
      layout: 'grid-three',
      body: `After exploring houses around Davis, I came across a building that meet the requirement
      and selected it. .`,
      images: [
        ['screen1.png', 'House front', 1982, 1054],
        ['screen2.png', 'Angled exterior', 1720, 1076],
        ['floor2.png', 'Second floor', 1523, 1212],
        ['origianlPlan.png', 'Original plan', 1523, 1212],
        ['proposed Plan.png', 'Proposed plan', 2546, 1506],
      ].map(([filename, alt, width, height]) => ({ src: `${imageDirectory}${filename}`, alt, width, height })),
    },
   
    {
      id: 'rhino-model',
      title: 'House Rhino Model',
      layout: 'centered',
      model: {
        title: 'Seating Rhino Model',
        src: `${imageDirectory}ADU Model.3dm?v=d11538023fec`,
        downloadable: false,
        displayMode: 'rendered',
        textureMapping: 'world-box',
        background: '#91CFCA',
      },
    },
    
    {
      id: 'process',
      title: 'Process',
      layout: 'left',
      subsections: [
        {
          id: 'modeling-process',
          title: 'Modeling Process',
          images: [
            ['Pro1.png', 'Exploded perspective', 1890, 1506],
            ['pro2.png', 'Exploded layout', 1890, 1506],
            ['pro3.png', 'Component lineup', 2915, 1270],
          ].map(([filename, alt, width, height]) => ({ src: `${imageDirectory}${filename}`, alt, width, height })),
        },
        {
          id: 'interior-space',
          title: 'Interior Space',
          images: [
            ['Interior3.png', 'Interior cutaway', 2546, 1506],
            ['kitcen3.png', 'Kitchen corner', 2546, 1562],
            ['livingRm.png', 'Living room', 2546, 1506],
            ['rm1.png', 'First bedroom', 2546, 1562],
            ['Rm2.png', 'Second bedroom', 2546, 1562],
            ['toilet.png', 'Bathroom cutaway', 2546, 1562],
            ['topview.png', 'Interior overview', 2546, 1562],
          ].map(([filename, alt, width, height]) => ({ src: `${imageDirectory}${filename}`, alt, width, height })),
        },
        {
          id: 'exterior-space',
          title: 'Exterior Space',
          images: [
            ['topview2.png', 'Roof view', 2546, 1562],
            ['front.png', 'Front cutaway', 2546, 1506],
            ['back.png', 'Rear cutaway', 2546, 1506],
          ].map(([filename, alt, width, height]) => ({ src: `${imageDirectory}${filename}`, alt, width, height })),
        },
      ],
    },
    {
      id: 'final',
      title: 'Final',
      layout: 'grid',
      images: [
        ['house.png', 'House perspective', 2546, 1562],
        ['finished2.png', 'Rear perspective', 2546, 1506],
        ['axion1.png', 'Exploded exterior', 2546, 1506],
        ['axon2.png', 'Exploded assembly', 2546, 1506],
      ].map(([filename, alt, width, height]) => ({ src: `${imageDirectory}${filename}`, alt, width, height })),
    },
  ],
}
