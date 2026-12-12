const imageDirectory = `${import.meta.env.BASE_URL}images/projects/seat-at-the-table/`;

export const seatAtTheTableProject = {
  id: "seat-at-the-table",
  slot: 1,
  title: "A Seat For All",
  cover: `${imageDirectory}proj3perspective.png`,
  coverAlt: "Table render",
  metadata: [
    ["Type", "Individual Class Project"],
    ["Tools", "Rhino, Nail gun, Sander, Miter Saw"],
    ["Material", "Plywood"],
    ["Duration", "3 weeks"],
  ],
  sections: [
    {
      id: "heading-1",
      title: "Overview",
      layout: "left",
      body: `For my final class project, we were challenged to design a piece of furniture that represents the metaphor “a seat at the table” while exploring a specific theme.

  I chose to focus on accessibility and the belief that we all deserve a seat at the table. 
  I believe change happens when we come together rather than fight separately. 
  My design aims to create a space where at least two people can sit together.`,
    },

    {
      id: "inspiration",
      title: "Inspiration",
      layout: "split",
      body: `I wanted to design something that communicate sharing through its structure and form but simple to construct. Something a user can easily identify
      as a shared seating. While inspecting my surroundings for inspiration, i realized how simple but yet admiring the shape of cloud is.`,
      images: [
        {
          src: `${imageDirectory}Inspiration.jpg`,
          alt: "Cloud outlines",
          width: 1300,
          height: 1390,
        },
        {
          src: `${imageDirectory}Inspiration2.jpg`,
          alt: "Elongated clouds",
          width: 1300,
          height: 1065,
        },
      ],
    },
    {
      id: "heading-2",
      title: "How Might We",
      body: "How might we design a welcoming shared seat for four people that encourages connection and reflects the idea that everyone deserves a place at the table?",
      layout: "centered",
    },

    {
      id: "process",
      title: "Concept Sketches",
      layout: "Left",
      images: [
        {
          src: `${imageDirectory}P1.png`,
          alt: "Round seating",
          width: 2360,
          height: 1640,
        },
        {
          src: `${imageDirectory}P2.png`,
          alt: "Backrest sketches",
          width: 2360,
          height: 1640,
        },
        {
          src: `${imageDirectory}P3.png`,
          alt: "Seat elevations",
          width: 2360,
          height: 1640,
        },
        {
          src: `${imageDirectory}P4.png`,
          alt: "Cloud concepts",
          width: 2360,
          height: 1640,
        },
        {
          src: `${imageDirectory}P5.png`,
          alt: "Pattern studies",
          width: 2360,
          height: 1640,
        },
      ],
    },
    {
      id: "3d-iterations",
      title: "3D Iterations",
      layout: "right",
      images: [
        {
          src: `${imageDirectory}3d1.png`,
          alt: "Dimensioned concepts",
          width: 2546,
          height: 1576,
        },
        {
          src: `${imageDirectory}3d2.png`,
          alt: "Gray seat",
          width: 2546,
          height: 1632,
        },
        {
          src: `${imageDirectory}3d3.png`,
          alt: "Green seat",
          width: 2546,
          height: 1562,
        },
        {
          src: `${imageDirectory}3d4.png`,
          alt: "Wooden seat",
          width: 2546,
          height: 1562,
        },
      ],
    },
    {
      id: "heading-3",
      title: "Seating Rhino Model",
      layout: "centered",
      model: {
        title: "Seating Rhino Model",
        src: `${imageDirectory}RhinoChair.3dm`,
        downloadable: false,
        displayMode: "rendered",
        textureRepeat: 4,
        initialZoom: 1.3,
        background: "#FCEBCF",
      },
    },
    {
      id: "heading-5",
      title: "Cutting the Parts",
      layout: "row",
      images: [
        {
          src: `${imageDirectory}s2.png`,
          alt: "Wood strips",
          width: 4032,
          height: 3024,
        },
        {
          src: `${imageDirectory}s1.png`,
          alt: "Miter saw",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s3.png`,
          alt: "Tracing template",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s4.png`,
          alt: "Panel saw",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s5.png`,
          alt: "Cutting plywood",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s6.png`,
          alt: "Shaping edge",
          width: 3024,
          height: 4032,
        },
      ],
    },
    {
      id: "assembling",
      title: "Assembling",
      layout: "row",
      images: [
        {
          src: `${imageDirectory}s7.png`,
          alt: "Clamped plywood",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s8.png`,
          alt: "Checking fit",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s9.png`,
          alt: "Nailing support",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s10.png`,
          alt: "Drilling slats",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s11.png`,
          alt: "Trimming support",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s12.png`,
          alt: "Benchtop sanding",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s13.png`,
          alt: "Sanding base",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s14.jpeg`,
          alt: "Staining base",
          width: 3024,
          height: 4032,
        },
      ],
    },
    {
      id: "final-piece",
      title: "Final Piece",
      layout: "grid",
      images: [
        {
          src: `${imageDirectory}demo1.jpeg`,
          alt: "Crossed legs",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}demo2.jpeg`,
          alt: "Folded legs",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}demo3.jpeg`,
          alt: "Paired seating",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}demo4.png`,
          alt: "Group seating",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}front.jpeg`,
          alt: "Front view",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}side.jpeg`,
          alt: "Side view",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}top.jpeg`,
          alt: "Overhead view",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}bottom.jpeg`,
          alt: "Seat underside",
          width: 3024,
          height: 4032,
        },
      ],
    },
  ],
};
