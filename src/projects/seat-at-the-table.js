const imageDirectory = `${import.meta.env.BASE_URL}images/projects/seat-at-the-table/`

export const seatAtTheTableProject = {
  id: 'seat-at-the-table',
  slot: 1,
  title: 'Seat at the Table',
  cover: `${imageDirectory}proj3perspective.png`,
  coverAlt: 'Table render',
  sections: [
    { id: 'heading-1', title: 'Heading 1' },
    { id: 'heading-2', title: 'Heading 2' },
    {
      id: 'heading-3',
      title: 'Heading 3',
      model: {
        title: 'Chair model',
        src: `${imageDirectory}RhinoChair.3dm`,
        displayMode: 'rendered',
        textureRepeat: 4,
        initialZoom: 1.3,
        background: '#FCEBCF',
      },
    },
    {
      id: 'process',
      title: 'Process',
      layout: 'centered',
      images: [
        {
          src: `${imageDirectory}P1.png`,
          alt: 'Early sketches exploring round seats and curved supports from several angles',
          width: 2360,
          height: 1640,
        },
        {
          src: `${imageDirectory}P2.png`,
          alt: 'Sketches developing a round seat, a curved backrest, and the pieces that form the frame',
          width: 2360,
          height: 1640,
        },
        {
          src: `${imageDirectory}P3.png`,
          alt: 'Front, side, and overhead sketches of seating concepts with taller backs',
          width: 2360,
          height: 1640,
        },
        {
          src: `${imageDirectory}Inspiration.jpg`,
          alt: 'Reference sheet showing twelve cloud outlines in different shapes',
          width: 1300,
          height: 1390,
        },
        {
          src: `${imageDirectory}P4.png`,
          alt: 'Sketches exploring cloud-shaped surfaces and supports, including a green tabletop concept',
          width: 2360,
          height: 1640,
        },
        {
          src: `${imageDirectory}P5.png`,
          alt: 'Furniture sketches exploring patterned surfaces and overlapping circular motifs',
          width: 2360,
          height: 1640,
        },
      ],
    },
    { id: 'heading-5', title: 'Heading 5' },
  ],
}
