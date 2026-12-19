function image(filename) {
  const projectPath = "images/projects/social-step-stool/";
  return import.meta.env.BASE_URL + projectPath + filename;
}

export const socialStepStoolProject = {
  id: "social-step-stool",
  slot: 3,
  title: "Social Step Stool",
  dates: "9/26",
  category: "Industrial design",
  description: "A wooden step stool that doubles as a seat and fits into a class installation of 24 stools. Follow the process from Rhino models to woodworking and assembly.",
  cover: image("perspective.png"),
  coverAlt: "Stool model",
  metadata: [
    ["Type", "Individual Class Project"],
    ["Tools", "Rhino, miter saw, drill"],
    ["Duration", "3 weeks"],
  ],
  hero: {
    src: image("perspective.png"),
    alt: "Stool model",
    width: 2546,
    height: 1632,
  },
  overview: {
    title: "Overview",
    layout: "centered",
    paragraphs: [
      `The goal was to designed and built a wooden stool that could serve as a step or seat at home and fit with 23 others in a class furniture installation.
      Each stool had to measure 14 × 14 × 14 inches, with a 7-inch rise and run for each step. Three other faces each needed at least 50% coverage. Within those limits, we could each design our own stool.`,
    ],
  },
  sections: [
    {
      id: "development",
      title: "Developing the design.",
      body: "With my experience in Rhino, I immediately started modeling my idea, a durable stool that can withstand heavy weight",
      layout: "row",
      images: [
        {
          src: image("frame1.png"),
          alt: "Open frame",
          width: 3243,
          height: 1298,
        },
        {
          src: image("frame2.png"),
          alt: "Frame back",
          width: 3243,
          height: 1298,
        },
        {
          src: image("Frame3.png"),
          alt: "Finished model",
          width: 3243,
          height: 1298,
        },
      ],
    },
    {
      id: "sketching",
      title: "Rhino Model",
      body: "Interactive Rhino model",
      layout: "centered",
      model: {
        title: "Rhino Model",
        src: image("final Step Stool.3dm"),
        initialZoom: 1.25,
        background: "#d7e2e8",
      },
      images: [],
    },
    {
      id: "fabrication",
      title: "Construction Process",
      body: "I started by cutting 29 pieces of lumber on a miter saw quickly.",
      cutList: [
        ["13¼ × 1½", 2],
        ["11 × 1½", 9],
        ["10¼ × 1½", 4],
        ["9¾ × 1½", 2],
        ["6¼ × 1½", 2],
        ["5½ × 1½", 2],
        ["3¼ × 1½", 8],
      ],
      layout: "split",
      images: [
        {
          src: image("Cutting wood.png"),
          alt: "Cutting lumber",
          width: 3024,
          height: 4032,
        },
        {
          src: image("Cut woods.png"),
          alt: "Cut lumber",
          width: 3977,
          height: 1834,
        },
        {
          src: image("materials.png"),
          alt: "Building materials",
          width: 4032,
          height: 3024,
        },
        {
          src: image("clamping.png"),
          alt: "Clamping frame",
          width: 3024,
          height: 4032,
        },
        {
          src: image("Clamping and screwing.png"),
          alt: "Fastening frame",
          width: 3024,
          height: 4032,
        },
        {
          src: image("Frame Assemble.png"),
          alt: "Assembled frame",
          width: 3024,
          height: 4032,
        },
        {
          src: image("Surface Assembly.png"),
          alt: "Panel assembly",
          width: 3024,
          height: 4032,
        },
        {
          src: image("Surface Assembly 2.png"),
          alt: "Drilling frame",
          width: 3024,
          height: 4032,
        },
        {
          src: image("surface.png"),
          alt: "Sanding steps",
          width: 3024,
          height: 4032,
        },
      ],
    },
    {
      id: "final-stool",
      title: "Final Stool",
      body: `Within 3 weeks, the stool came to a completion. `,
      layout: "grid",
      images: [
        {
          src: image("Front.png"),
          alt: "Front view",
          caption: "Front view",
          width: 3023,
          height: 3878,
        },
        {
          src: image("side2.png"),
          alt: "Side view",
          caption: "Side view",
          width: 3023,
          height: 3584,
        },
        {
          src: image("back.png"),
          alt: "Back view",
          caption: "Side view",
          width: 3024,
          height: 4032,
        },
        {
          src: image("buttom.png"),
          alt: "Bottom view",
          caption: "Bottom view",
          width: 3024,
          height: 4032,
        },
      ],
    },
    {
      id: "final-design",
      title: "Class Installation",
      body: `Bringing all the stools together to explore different patterns, shapes, and forms was a great experience. I took the initiative to arrange them into a stepped formation.`,
      layout: "row",
      images: [
        {
          src: image("pres2.png"),
          alt: "Arranging stools",
          width: 2268,
          height: 4032,
        },
        {
          src: image("assem1.png"),
          alt: "Stacking stools",
          width: 2268,
          height: 4032,
        },
        {
          src: image("group Assemble.png"),
          alt: "Class installation",
          width: 4032,
          height: 3024,
        },
        {
          src: image("presentation1.png"),
          alt: "Pink seating",
          width: 3024,
          height: 4032,
        },
        {
          src: image("pres3.png"),
          alt: "Stepped seating",
          width: 3024,
          height: 4032,
        },
        {
          src: image("prof.png"),
          alt: "Climbing installation",
          width: 2268,
          height: 4032,
        },
      ],
    },
    {
      id: "reflection",
      title: "Reflection",
      body: `Cutting the lumber went smoothly. But I spent most of my first two woodshop sessions trying to clamp my pieces with an L-clamps, which
      was wasteful. They kept shifting whenever I drilled or drove in a screw. After trying bar clamps with the help of my instructor, my work accelerated. I gained confidence
      in the woodshop and learned to try a different methods and most importantly, ask for help when I feel stuck.`,
    },
  ],
};
