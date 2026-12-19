function image(filename) {
  return `${import.meta.env.BASE_URL}images/projects/neuron-edge-ai/${filename}`
}

const homepage = image('NEA Homepag.png')

export const neuronEdgeAiProject = {
  id: 'neuron-edge-ai',
  slot: 8,
  title: 'Neuron Edge AI',
  dates: '7/26 – 9/26',
  category: 'Front-end development',
  description: 'A responsive React website for robotics startup Neuron Edge AI. Explore the navigation, homepage and design decisions shaped by feedback from the CEO.',
  summary: 'Website build for an AI robotics startup\nI turned an unfinished WordPress concept into a responsive react website with direct CEO feedback.',
  cover: homepage,
  coverAlt: 'Neuron homepage',
  coverPosition: 'center top',
  hero: {
    src: homepage,
    alt: 'Neuron homepage',
    width: 2936,
    height: 1628,
  },
  link: { label: 'Visit Live Website', url: 'https://neuronedgeai.com/' },
  metadata: [
    ['Role', 'Front-End Developer and Website Manager'],
    ['Company', 'Neuron Edge AI'],
    ['Duration', 'Summer 2027'],
    ['Collaboration', 'Remote collaboration with CEO and startup team'],
  ],
  overview: {
    title: 'Project Overview',
    paragraphs: [
      'I joined Neuron Edge AI as an unpaid web development intern to create its public website. As an early startup, many of the task were unclear including my role. Additionally, the startup needed a quick website to gain attention to their services. I took on the ownership of building the site from scratch to finish.',
    ],
    features: [
      { title: 'The Product', body: "A live website for Neuron Edge AI's products, services, and vision." },
      { title: 'The Goal', body: "Create a clear website that showcase the company's services." },
      { title: 'My Role', body: 'Developed the entire front-end build, maintain constant communication and feedback loop with the CEO, and manage website post-launch updates.' },
    ],
  },
  sections: [
    {
      id: 'starting-point',
      title: 'Turning an incomplete concept into a clear direction',
      body: 'The site began as an unfinished WordPress build with no clear sitemap, design system, or presentation requirements. Due to urgent need for a website, I immediately started conducting a competitive analysis to understand the structure and feature of exiting robotic website.',
      bullets: [
        'Unfinished WordPress starting point.',
        'No sitemap or design system.',
        'Source material mostly in one technical PDF.',
      ],
      link: { label: 'View Original WordPress Website', url: 'https://original.neuronedgeai.com' },
      layout: 'grid',
      images: [
        { src: image('Old Site1.png'), alt: 'About page', width: 2932, height: 1666 },
        { src: image('Oldsite2.png'), alt: 'Original solutions', width: 2932, height: 1666 },
      ],
    },
    {
      id: 'organizing-information',
      title: 'Organizing site content',
      body: "With only six pages of the company's brief, I used AI to help analyze the document, identify key information, and shape the site's structure.",
      steps: {
        title: 'Final Website Navigation',
        items: ['NIA', 'Physical AI', 'Solutions', 'Teams', 'Stay Connected', 'Vision', 'Contact'],
      },
      images: [
        { src: image('Nav.png'), alt: 'Navigation menu', width: 2932, height: 168 },
      ],
    },
    {
      id: 'final-result',
      title: 'A production website and an ongoing responsibility',
      body: 'The final site gave Neuron Edge AI a more cohesive public presence and a flexible foundation for future updates.',
      bullets: [
        'Live production website',
        'Approved by CEO and team',
        'Supports core company areas',
        'Maintained after launch',
      ],
      layout: 'grid',
      images: [
        { src: homepage, alt: 'Neuron homepage', width: 2936, height: 1628 },
        { src: image('final1.png'), alt: 'Team advisors', width: 2932, height: 1510 },
        { src: image('final2.png'), alt: 'Stay Connected', width: 2932, height: 1666 },
        { src: image('final3.png'), alt: 'Updated solutions', width: 2932, height: 1666 },
      ],
    },
    {
      id: 'reflection',
      title: 'What I learned',
      body: 'This project taught me to clarify direction early, document key decisions, and build reusable patterns that make future pivots easier.',
    },
  ],
}
