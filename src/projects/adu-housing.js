const imageDirectory = `${import.meta.env.BASE_URL}images/projects/adu-housing/`

export const aduHousingProject = {
  id: 'adu-housing',
  slot: 2,
  title: 'ADU House',
  cover: `${imageDirectory}house.png`,
  coverAlt: 'ADU exterior',
  metadata: [
    ['Type', 'Individual Class Project'],
    ['Tools', 'Rhino 3D model'],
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
              alt: 'Diamond pattern',
              width: 1621,
              height: 2226,
            },
            {
              src: `${imageDirectory}shadwo2.jpeg`,
              alt: 'Light streak',
              width: 1014,
              height: 1405,
            },
            {
              src: `${imageDirectory}shawdo3.jpeg`,
              alt: 'Diagonal shadow',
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
        ['MainFloorPlan.png', 'Proposed plan', 2546, 1506],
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
      title: 'From Garage to Home',
      layout: 'left',
      body: 'I used Rhino to project how two bedrooms, kitchen, bathroom, living rom and a storage could fit inside the garage.',
      images: [
        { src: `${imageDirectory}topview.png`, alt: 'Furnished plan', width: 2546, height: 1562 },
      ],
      subsections: [
        {
          id: 'modeling-process',
          title: '',
          body: 'I placed a bedroom on each side of the entry. With the furniture in place, I checked that the partitions left a clear path to the living area.',
          images: [
            ['Pro1.png', 'Exploded perspective', 1890, 1506],
            ['pro2.png', 'Exploded layout', 1890, 1506],
            ['pro3.png', 'Component lineup', 2915, 1270],
          ].map(([filename, alt, width, height]) => ({ src: `${imageDirectory}${filename}`, alt, width, height })),
        },
        {
          id: 'interior-space',
          title: 'A Place to Pause',
          body: 'I tucked the kitchen into one corner to make room for two seats by the patterned wall. I wanted a quiet spot for conversation or meditation.',
          images: [
            ['livingRm.png', 'Living room', 2546, 1506],
            ['Interior3.png', 'Interior cutaway', 2546, 1506],
            ['kitcen3.png', 'Kitchen corner', 2546, 1562],
          ].map(([filename, alt, width, height]) => ({ src: `${imageDirectory}${filename}`, alt, width, height })),
        },
        {
          id: 'private-rooms',
          title: 'Privacy and Daylight',
          body: 'I enclosed the bathroom beside the living area and placed windows on two walls in each bedroom. Residents can close one set of blinds for privacy and still have daylight.',
          images: [
            ['toilet.png', 'Bathroom cutaway', 2546, 1562],
            ['rm1.png', 'First bedroom', 2546, 1562],
            ['Rm2.png', 'Second bedroom', 2546, 1562],
          ].map(([filename, alt, width, height]) => ({ src: `${imageDirectory}${filename}`, alt, width, height })),
        },
        {
          id: 'exterior-space',
          title: 'Light From Above',
          body: 'I carried the stepped pattern from my light studies onto the roof. I varied the length of each opening to cast narrow bands of light across the rooms.',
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
