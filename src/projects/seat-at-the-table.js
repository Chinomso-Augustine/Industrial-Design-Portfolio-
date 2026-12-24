const imageDirectory = `${import.meta.env.BASE_URL}images/projects/seat-at-the-table/`;

export const seatAtTheTableProject = {
  id: "seat-at-the-table",
  slot: 1,
  title: "A Seat For All",
  category: "Industrial design",
  description: "Chinomso Augustine designed a shared seat in Rhino, then built its curved legs and layered plywood seat to explore accessibility through furniture.",
  cover: `${imageDirectory}perspective2.png`,
  coverAlt: "Shared seat",
  metadata: [
    ["Type", "Individual Class Project"],
    ["Tools", "Rhino, Nail gun, Sander, Miter Saw"],
    ["Duration", "3 Weeks", "11/26"],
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
      body: `I wanted to design something that communicates sharing through its structure and form while 
      remaining simple to construct—something users can easily recognize as shared seating. 
      While looking to my surroundings for inspiration, I noticed how 
      simple yet directional the shape of a cloud is, and that became the 
      foundation for my design.
`,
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
        {
          src: `${imageDirectory}drawing.png`,
          alt: "Color studies",
          width: 3800,
          height: 2400,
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
      title: "Shaping the Seat",
      layout: "row",
      body: `Before assembling my seats, I started preparing all the parts. 
It was an amazing experience getting my hands to work.`,      images: [
        {
          src: `${imageDirectory}s2.png`,
          alt: "Wood strips",
          caption: "Leg pieces",
          width: 4032,
          height: 3024,
        },
        {
          src: `${imageDirectory}s1.png`,
          alt: "Miter saw",
          caption: "Cutting the legs",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s3.png`,
          alt: "Tracing template",
          caption: "Tracing the shape",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s4.png`,
          alt: "Panel saw",
          caption: "Cutting the shape",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s5.png`,
          alt: "Cutting plywood",
          caption: "Cutting the curves",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s6.png`,
          alt: "Shaping edge",
          caption: "Trimming the edges",
          width: 3024,
          height: 4032,
        },
      ],
    },
    {
      id: "assembling",
      title: "Bringing the Seat Together",
      subsections: [
        {
          id: "layering-the-seat",
          title: "Layering the Seat",
          align: "right",
          body: "I clamped the plywood layers together while the glue dried. Then I brushed glue along the curves where the legs would attach.",
          images: [
            {
              src: `${imageDirectory}s7.png`,
              alt: "Clamped plywood",
              width: 3024,
              height: 4032,
            },
            {
              src: `${imageDirectory}s8.png`,
              alt: "Applying glue",
              width: 3024,
              height: 4032,
            },
          ],
        },
        {
          id: "curved-legs",
          title: "Building the Curved Legs",
          body: "With the seat upside down, I nailed the slats along its curved edge one by one. Then I trimmed the ends level.",
          images: [
            {
              src: `${imageDirectory}s9.png`,
              alt: "Nailing slats",
              width: 3024,
              height: 4032,
            },
            {
              src: `${imageDirectory}s10.png`,
              alt: "Trimming slats",
              width: 3024,
              height: 4032,
            },
          ],
        },
        {
          id: "fitting-the-feet",
          title: "Fitting the Feet",
          align: "right",
          body: "I sanded the ends of the slats flat, then shaped each plywood foot to match the curve of its leg.",
          images: [
            {
              src: `${imageDirectory}s11.png`,
              alt: "Sanding slats",
              width: 3024,
              height: 4032,
            },
            {
              src: `${imageDirectory}s12.png`,
              alt: "Spindle sanding",
              width: 3024,
              height: 4032,
            },
          ],
        },
        {
          id: "finishing-the-base",
          title: "Finishing the Base",
          body: "After a final sanding, I stained the legs to bring out the grain and contrast with the lighter seat.",
          images: [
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
      ],
    },
    {
      id: "final-piece",
      title: "A Seat to Share",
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
    {
      id: "reflection",
      title: "Reflection",
      body: "Building a full-scale seat was a big step forward in my design journey, and I enjoyed every part of the process, from sketching and modeling to construction. I was so invested in the project that I chose to stay in Davis over Thanksgiving break to make sure I had enough time to bring my vision to life. Throughout the construction process, I learned to use new tools like the nail gun, improve my clamping techniques, and explore different ways to solve technical challenges. I also discovered how much I enjoy working with my hands and creating physical products that allow me to put myself in the user's shoes. Most importantly, I learned that there are often multiple ways to solve a problem, and being a good problem solver means finding the most efficient approach without compromising quality.",
    },
  ],
};
