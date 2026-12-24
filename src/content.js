import { seatAtTheTableProject } from './projects/seat-at-the-table'
import { aduHousingProject } from './projects/adu-housing'
import { socialStepStoolProject } from './projects/social-step-stool'
import { lightShadeProject } from './projects/light-shade'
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
  resume: asset('My%20Resume.pdf'),
  about: [
    'I’m a designer working across physical products and digital experiences. I’m interested in the way objects feel, function, and fit into everyday life.',
    'Outside of design, you’ll usually find me behind a camera—photographing sports, products, restaurants and people with my sony cameras',
  ],
  portrait: {
    src: asset('about/Me.jpg'),
    alt: 'Chinomso Augustine',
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
  software: [
    { src: asset('about/logo1.png'), alt: 'Rhino 3D' },
    { src: asset('about/logo2.jpeg'), alt: 'Adobe Illustrator' },
    { src: asset('about/logo3.png'), alt: 'Blender 3D' },
    { src: asset('about/logo4.png'), alt: 'Vizcom AI' },
    { src: asset('about/Figma.jpeg'), alt: 'Figma logo' },
    { src: asset('about/Procreate_icon.png'), alt: 'Procreate logo' },
  ],
}

// The slot property places a project in a numbered position in the Work grid.
// Unfilled positions remain available for the projects you add later.
export const projects = [
  seatAtTheTableProject,
  aduHousingProject,
  socialStepStoolProject,
  lightShadeProject,
  parkletProject,
  accessibleWaterProject,
  studentRunClinicProject,
  neuronEdgeAiProject,
]

// Reuse the original project photos at the start of the studio gallery.
export const aboutPhotos = [
  {
    src: asset('projects/seat-at-the-table/s3.png'),
    alt: 'Tracing template',
    width: 3024,
    height: 4032,
  },
  {
    src: asset('projects/seat-at-the-table/s6.png'),
    alt: 'Trimming edges',
    width: 3024,
    height: 4032,
  },
  {
    src: asset('projects/seat-at-the-table/s13.png'),
    alt: 'Sanding base',
    width: 3024,
    height: 4032,
  },
  {
    src: asset('projects/seat-at-the-table/demo1.jpeg'),
    alt: 'Crossed legs',
    width: 3024,
    height: 4032,
  },
  {
    src: asset('about/Buildnig.png'),
    alt: 'Plywood assembly',
    width: 3024,
    height: 4032,
  },
  {
    src: asset('about/Stool.png'),
    alt: 'Stool construction',
    width: 3024,
    height: 4032,
  },
  {
    src: asset('about/art-01.jpg'),
    alt: 'Imprisoned mind',
    width: 1271,
    height: 1800,
  },
  {
    src: asset('about/backpacks.jpg'),
    alt: 'Backpack sketch',
    width: 2391,
    height: 3092,
  },
  {
    src: asset('about/IMG_5653.png'),
    alt: 'Studio presentation',
    width: 3024,
    height: 4032,
  },
  {
    src: asset('about/IMG_6711.JPEG'),
    alt: 'Crate seating',
    width: 3024,
    height: 4032,
  },
]

// Photography appears below the studio gallery.
export const aboutPhotography = [
  {
    src: asset('about/WS1.jpg'),
    alt: 'Volleyball portrait',
    width: 2636,
    height: 4425,
  },
  {
    src: asset('about/WS2.jpg'),
    alt: 'Jump serve',
    width: 2997,
    height: 5155,
  },
  {
    src: asset('about/WS3.JPG'),
    alt: 'Volleyball spike',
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
