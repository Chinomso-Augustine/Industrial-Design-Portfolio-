function image(filename) {
  const projectPath = 'images/projects/parklet/';
  return import.meta.env.BASE_URL + projectPath + filename;
}


export const parkletProject = {
  id: 'parklet-design',
  slot: 5,
  title: 'Parklet Design',
  dates: '5/25 – 6/25',
  category: 'Industrial design',
  description: 'A modular streetside parklet concept designed for studying and gathering.',
  cover: image('parklet-context.jpg'),
  coverAlt: 'Parklet rendering',
  coverPosition: '65% center',
  metadata: [
    ['Type', 'Group Project'],
    ['Tools', 'Rhino 8 and laser cutting'],
    ['Duration', '5 weeks'],
  ],
  hero: {
    src: image('parklet-context.jpg'),
    alt: 'Parklet rendering',
    width: 2200,
    height: 1423,
  },
  sections: [
    {
      id: 'overview',
      title: 'Overview',
      layout: 'left',
      body: 'Temple Coffee in downtown Davis is my favorite place to study, but finding a seat can be a challenge. When our design class took on a public seating project, I convinced my team to design a parklet outside the café. We used Rhino 8 to model a series of cardboard ribs that shade the seating area. The layered seats give students room to work alone or in small groups while keeping the sidewalk clear.',
    },
    {
      id: 'sketching',
      title: 'Inspiration',
      body: 'We each started by sketching our own ideas. The curves of my computer mouse inspired some of my early sketches. We modeled our three favorite concepts and chose one to develop together.',
      layout: 'split-reverse',
      images: [
        { src: image('concept-sketches.jpg'), alt: 'Concept sketches', width: 1245, height: 2200 },
      ],
    },
    {
      id: 'rhino',
      title: 'Translating the concept into Rhino.',
      body: 'Collaborating as a team, we iterated on the selected model, applying our professor’s feedback. The iteration phase allowed us to test user circulation, seating rhythm, and potential materials.',
      layout: 'wide',
      model: {
        title: 'Parklet — interactive Rhino model',
        src: image('DES51Parklet RhinoFile.3dm'),
        downloadable: false,
        initialZoom: 1.25,
        background: '#d7e2e8',
      },
    },
    {
      id: 'dimensions',
      title: 'Making room for the details.',
      body: 'To develop a feasible solution that could be translated into reality, we included dimensions. The plan brings the modules, seating, and circulation into one coordinated layout.',
      layout: 'split-reverse',
      images: [
        { src: image('dimensioned-plan.png'), alt: 'Dimensioned plan', width: 1259, height: 867 },
      ],
    },
    {
      id: 'fabrication',
      title: 'From digital model to physical prototype.',
      body: 'Due to limited materials, we were only able to build one side of the full-scale model. With the cardboard pieces precisely cut, the fun part began. We assembled the small-scale model first, followed by the full-scale prototype. After a few days, our model was ready for presentation.',
      layout: 'grid-three',
      images: [
        { src: image('laser-cutting.jpg'), alt: 'Laser cutting', width: 1650, height: 2200 },
        { src: image('prototype-assembly.jpg'), alt: 'Cardboard components', width: 1650, height: 2200 },
        { src: image('Assemly.png'), alt: 'Hot gluing', width: 3024, height: 4032 },
        { src: image('team-fabrication.jpg'), alt: 'Team fabrication', width: 1650, height: 2200 },
        { src: image('assembly-progress.jpg'), alt: 'Assembly progress', width: 1650, height: 2200 },
      ],
    },
    {
      id: 'final-design',
      title: 'A place to study. A little room to gather.',
      body: 'The final model communicated our idea: extending public space so more people can enjoy it. The concept considers different ways of working, including seated and standing use, as well as space for wheelchair users.',
      layout: 'grid',
      images: [
        { src: image('final-prototype-01.jpg'), alt: 'Parklet prototype', width: 1650, height: 2200 },
        { src: image('final-prototype-02.jpg'), alt: 'Prototype angle', width: 1650, height: 2200 },
        { src: image('scale-model.jpg'), alt: 'Scale model', width: 2200, height: 1650 },
      ],
    },
    {
      id: 'reflection',
      title: 'Reflection',
      body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    },
  ],
}
