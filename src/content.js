import { socialStepStoolProject } from './projects/social-step-stool'
import { parkletProject } from './projects/parklet'
import { accessibleWaterProject } from './projects/accessible-water'
import { studentRunClinicProject } from './projects/student-run-clinic'
import { neuronEdgeAiProject } from './projects/neuron-edge-ai'

function asset(path) {
  return import.meta.env.BASE_URL + "images/" + path
}

export const profile = {
  name: 'Chinomso Augustine',
  greeting: 'Hi, I’m Chinomso!',
  discipline: 'Industrial design & physical experiences',
  email: 'chinomso.aa@gmail.com',
  about: [
    'I’m a designer working across physical products and digital experiences. I’m interested in the way objects feel, function, and fit into everyday life.',
    'Outside of design, you’ll usually find me behind a camera—photographing sports, products, restaurants and people with my sony cameras',
  ],
  portrait: {
    src: asset('about/Me.jpg'),
    alt: 'Chinomso Augustine with his camera at a sports event',
    width: 1066,
    height: 1600,
  },
  socials: [
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/chinomso-augustine-ba9a29258/',
    },
    { label: 'Instagram', url: 'https://www.instagram.com/chino_clickss/' },
  ],
}

// The slot property places a project in a numbered position in the Work grid.
// Unfilled positions remain available for the projects you add later.
export const projects = [
  socialStepStoolProject,
  parkletProject,
  accessibleWaterProject,
  studentRunClinicProject,
  neuronEdgeAiProject,
  {
    id: 'seat-at-the-table',
    slot: 6,
    title: 'Seat at the Table',
    cover: asset('projects/seat-at-the-table/proj3perspective.png'),
    coverAlt: 'Table render',
    upcoming: true,
  },
  {
    id: 'light-shade',
    slot: 7,
    title: 'Light Shade',
    cover: asset('projects/light-shade/Lightshade perspective.png'),
    coverAlt: 'Shade render',
    upcoming: true,
  },
  {
    id: 'adu-housing',
    slot: 8,
    title: 'ADU Housing',
    cover: asset('projects/adu-housing/ADU.png'),
    coverAlt: 'Cutaway rendering of an accessory dwelling unit showing its roof and interior layout',
  },
]

// About images load directly from their existing folder.
export const aboutPhotos = [
  {
    src: asset('about/Buildnig.png'),
    alt: 'Assembling a plywood structure with a cordless drill in the workshop',
    width: 3024,
    height: 4032,
  },
  {
    src: asset('about/Stool.png'),
    alt: 'Working on a wooden stool in the workshop',
    width: 3024,
    height: 4032,
  },
  {
    src: asset('about/art-01.jpg'),
    alt: 'Finished colored illustration of a man with prison bars inside his head',
    width: 1271,
    height: 1800,
  },
  {
    src: asset('about/backpacks.jpg'),
    alt: 'Detailed pencil drawing of a backpack with pockets, straps, and a front buckle',
    width: 2391,
    height: 3092,
  },
  {
    src: asset('about/IMG_5653.png'),
    alt: 'Sitting on pink wooden crates during a studio project presentation',
    width: 3024,
    height: 4032,
  },
  {
    src: asset('about/IMG_6711.JPEG'),
    alt: 'Students sitting on a colorful structure assembled from wooden crates',
    width: 3024,
    height: 4032,
  },
]

// Photography appears below the studio gallery.
export const aboutPhotography = [
  {
    src: asset('about/WS1.jpg'),
    alt: 'Black-and-white portrait of a volleyball player holding the ball before a serve',
    width: 2636,
    height: 4425,
  },
  {
    src: asset('about/WS2.jpg'),
    alt: 'A volleyball player jumping to serve during a match',
    width: 2997,
    height: 5155,
  },
  {
    src: asset('about/WS3.JPG'),
    alt: 'Black-and-white action photograph of a UC Davis volleyball player spiking at the net',
    width: 3549,
    height: 5758,
  },
  {
    src: asset('about/CHI02576.JPG'),
    alt: 'Graduation portrait',
    width: 1365,
    height: 2048,
  },
  {
    src: asset('about/20260901-CHI05333.JPG'),
    alt: 'Colgate toothpaste',
    width: 4000,
    height: 6000,
  },
  {
    src: asset('about/restu.JPG'),
    alt: 'Afternoon tea',
    width: 5249,
    height: 7870,
  },
]
