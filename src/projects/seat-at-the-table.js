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
          alt: "Reference sheet showing twelve cloud outlines in different shapes",
          width: 1300,
          height: 1390,
        },
        {
          src: `${imageDirectory}Inspiration2.jpg`,
          alt: "Reference sheet with rounded and elongated cloud outlines",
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
          alt: "Early sketches exploring round seats and curved supports from several angles",
          width: 2360,
          height: 1640,
        },
        {
          src: `${imageDirectory}P2.png`,
          alt: "Sketches developing a round seat, a curved backrest, and the pieces that form the frame",
          width: 2360,
          height: 1640,
        },
        {
          src: `${imageDirectory}P3.png`,
          alt: "Front, side, and overhead sketches of seating concepts with taller backs",
          width: 2360,
          height: 1640,
        },
        {
          src: `${imageDirectory}P4.png`,
          alt: "Sketches exploring cloud-shaped surfaces and supports, including a green tabletop concept",
          width: 2360,
          height: 1640,
        },
        {
          src: `${imageDirectory}P5.png`,
          alt: "Furniture sketches exploring patterned surfaces and overlapping circular motifs",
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
          alt: "Four dimensioned seating concepts with curved supports and different seat shapes",
          width: 2546,
          height: 1576,
        },
        {
          src: `${imageDirectory}3d2.png`,
          alt: "Cloud-shaped gray seat with a curved green base",
          width: 2546,
          height: 1632,
        },
        {
          src: `${imageDirectory}3d3.png`,
          alt: "Green cloud-shaped seat with curved white supports",
          width: 2546,
          height: 1562,
        },
        {
          src: `${imageDirectory}3d4.png`,
          alt: "Rendered cloud-shaped seat with a warm wood surface and curved wooden supports",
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
          alt: "Wood strips laid out on a workbench beside measuring tools",
          width: 4032,
          height: 3024,
        },
        {
          src: `${imageDirectory}s1.png`,
          alt: "Cutting wood strips with a miter saw",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s3.png`,
          alt: "Tracing a cloud-shaped paper template onto plywood",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s4.png`,
          alt: "Cutting a plywood sheet on a vertical panel saw",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s5.png`,
          alt: "Cutting along the edge of the clamped plywood seat",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s6.png`,
          alt: "Shaping the edge of the cloud-shaped plywood seat",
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
          alt: "Curved plywood pieces held together with bar clamps",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s8.png`,
          alt: "Checking the fit of a curved support against the seat",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s9.png`,
          alt: "Fastening a curved support to the plywood seat with a nail gun",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s10.png`,
          alt: "Drilling into the slats on a curved wooden support",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s11.png`,
          alt: "Trimming the top edge of a curved wooden support",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s12.png`,
          alt: "Sanding a small wooden part on a benchtop sander",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s13.png`,
          alt: "Sanding the curved plywood base while it is clamped to a workbench",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}s14.jpeg`,
          alt: "Brushing wood stain onto the curved plywood base",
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
          alt: "One person seated on the finished plywood piece with an ankle crossed over a knee",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}demo2.jpeg`,
          alt: "One person sitting cross-legged on top of the finished plywood piece",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}demo3.jpeg`,
          alt: "Two people sharing the finished plywood seat and facing different directions",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}demo4.png`,
          alt: "Three people seated together around the finished plywood piece",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}front.jpeg`,
          alt: "Front view of the cloud-shaped plywood seat and its two curved supports",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}side.jpeg`,
          alt: "Side view showing the stained wooden slats of a curved support",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}top.jpeg`,
          alt: "Overhead view of the four-lobed plywood seat and its wood grain",
          width: 3024,
          height: 4032,
        },
        {
          src: `${imageDirectory}bottom.jpeg`,
          alt: "Underside of the seat showing the interior of its curved wooden supports",
          width: 3024,
          height: 4032,
        },
      ],
    },
  ],
};
