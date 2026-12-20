const imageDirectory = `${import.meta.env.BASE_URL}images/projects/adu-housing/`

export const aduHousingProject = {
  id: 'adu-housing',
  slot: 2,
  title: 'ADU House',
  category: 'Interior design',
  description: 'A two-bedroom accessory dwelling unit designed in Rhino for a garage in Davis. Study models explore how roof openings bring daylight into the home.',
  cover: `${imageDirectory}house.png`,
  coverAlt: 'ADU exterior',
  metadata: [
    ['Type', 'Individual Class Project'],
    ['Tools', 'Rhino 3D model'],
    ['Duration', '4 weeks', '9/26 – 11/26'],
  ],
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      layout: 'left',
      body: `For my Interior Design final, we were challenged to select an attached garage in 
      Davis and redesign its interior into an Accessory Dwelling Unit. 
      My goal was to create a serene, spacious environment that is easy 
      to navigate and filled with natural light.`
    },
    {
      id: 'how-might-we',
      title: 'How Might We',
      layout: 'centered',
      body: 'How might we turn an attached garage into a light-filled home that feels spacious, is easy to move through, and offers a peace of mind?',
    },
    {
      id: 'inspiration',
      title: 'Inspiration',
      layout: 'left',
      subsections: [
        {
          id: 'observing-light-and-shadow',
          title: 'Observing Light and Shadow',
          body: 'Observing my environment and its patterns, textures, and forms inspired the shape I explored. I studied the light and shadow created by my surrounding.',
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
          body: 'I then translated my observations into a physical model, analyzing how different light directions affect the interior space.',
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
      body: `After exploring houses around Davis, I came across a building that met the requirement and selected it.`,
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
        title: 'House Rhino Model',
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
      body: 'I used Rhino to bring my vision to life, fitting two bedrooms, a kitchen, a bathroom, a living room, and storage inside the garage.',
      images: [
        { src: `${imageDirectory}topview.png`, alt: 'Furnished plan', width: 2546, height: 1562 },
      ],
      subsections: [
        {
          id: 'modeling-process',
          images: [
            ['Pro1.png', 'Exploded perspective', 1890, 1506],
            ['pro2.png', 'Exploded layout', 1890, 1506],
            ['pro3.png', 'Component lineup', 2915, 1270],
          ].map(([filename, alt, width, height]) => ({ src: `${imageDirectory}${filename}`, alt, width, height })),
        },
        {
          id: 'interior-space',
          title: 'A Look Inside the House',
          body: 'I kept the center of the home open so it’s easy to move between the living room and kitchen. In both bedrooms, I placed the windows a little high to let in daylight while preserving privacy.',
          images: [
            ['livingRm.png', 'Living room', 2546, 1506],
            ['Interior3.png', 'Interior cutaway', 2546, 1506],
            ['kitcen3.png', 'Kitchen corner', 2546, 1562],
            ['toilet.png', 'Bathroom cutaway', 2546, 1562],
            ['rm1.png', 'First bedroom', 2546, 1562],
            ['Rm2.png', 'Second bedroom', 2546, 1562],
          ].map(([filename, alt, width, height]) => ({ src: `${imageDirectory}${filename}`, alt, width, height })),
        },
        
        {
          id: 'exterior-space',
          title: 'Light From Above',
          body: `Using inspiration from my light and shadow studies, I designed the roof to allow sunlight inside the house
.`,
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
      title: 'A Home Shaped by Light',
      layout: 'grid',
      images: [
        ['house.png', 'House perspective', 2546, 1562],
        ['finished2.png', 'Rear perspective', 2546, 1506],
        ['axion1.png', 'Exploded exterior', 2546, 1506],
        ['axon2.png', 'Exploded assembly', 2546, 1506],
      ].map(([filename, alt, width, height]) => ({ src: `${imageDirectory}${filename}`, alt, width, height })),
    },
    {
      id: 'reflection',
      title: 'Reflection',
      body: `This project was an incredible opportunity to advance my knowledge of Rhino 8. Before this project, I had a basic understanding of Rhino, but throughout the process, I learned how to manipulate lighting to achieve my desired render, apply materials to create photorealistic visuals, and organize my layers for a more efficient workflow. Every step of the design process was an opportunity to learn something new. I really liked putting myself in the users' shoes to understand how they might navigate the space. Most importantly, I learned that designing a space is not just about how it looks, but also about how it feels, functions, and accommodates the people who use it.`,
    },
  ],
}
