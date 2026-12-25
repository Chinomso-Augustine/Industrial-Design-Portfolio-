# Chinomso Augustine — Industrial Portfolio

A React portfolio inspired by the structure of [Daniel Ha’s portfolio](https://danielha.design/contact): a centered name, simple Work/About navigation, a two-column project grid, and an About page with an introduction, portrait, and contact details. The layout adapts to phones and tablets.

## Local preview

From this `Industrial` directory:

```sh
npm run dev
```

Open **http://localhost:5173/**, using the URL Vite prints if that port is occupied. If dependencies are missing on a new machine, run `npm install` first.

The homepage is at `/`, the About page is at `/about/`, and each project has a page at `/project/your-project-id/`. Existing links such as `/#/project/adu-housing`, `/#/work`, `/#/about` and `/#/contact` still work when JavaScript is enabled.

Use the production preview below to inspect the generated HTML with JavaScript disabled. The development server renders React in the browser.

## Interactive Rhino models

Social Step Stool’s “Sketches and ideas” section displays `public/images/projects/social-step-stool/final Step Stool.3dm` in the same interactive viewer, with room to rotate, zoom, reset, expand to full screen, or download the model.

Parklet’s “Translating the concept into Rhino” section displays `public/images/projects/parklet/DES51Parklet RhinoFile.3dm` in an interactive Three.js viewer, with a closer initial view and a blue-gray background. Drag to rotate, scroll or pinch to zoom, reset the view, or expand to full screen. The model loads when the section approaches the viewport. Setting `downloadable: false` hides the download link.

To add a Rhino model to another case-study section, put its `.3dm` file in that project’s asset folder and add a `model` object alongside the section’s text:

```js
model: {
  title: 'Your interactive model',
  src: `${import.meta.env.BASE_URL}images/projects/your-project/model.3dm`,
  initialZoom: 1.5,
  background: '#d7e2e8',
},
```

Update `src` if you rename a model file. `initialZoom` controls its starting magnification, and `background` sets the viewer color.

The viewer uses `three` and `rhino3dm`, including bundled local JavaScript and WebAssembly for the Rhino reader. Its reusable React wrapper is `src/components/RhinoModel.jsx` and its rendering code is `src/lib/rhino-viewer.js`.

## Add projects when ready

1. Add your images to `public/images/projects/`. Each project can have its own subfolder.
2. Add a project object to the `projects` array in **`src/content.js`**.

For example, once the corresponding image files exist:

```js
export const projects = [
  parkletProject,
  accessibleWaterProject,
  {
    id: 'your-project-id',
    slot: 1,
    title: 'Your project title',
    category: 'Industrial design',
    year: '2026',
    role: 'Design and prototyping',
    tools: 'Rhino, model making',
    summary: 'Describe the problem, your design process, and the outcome.\n\nUse a blank line to start another paragraph.',
    cover: asset('projects/your-project/cover.jpg'),
    coverAlt: 'Chair prototype',
    images: [
      {
        src: asset('projects/your-project/cover.jpg'),
        alt: 'Chair prototype',
      },
      {
        src: asset('projects/your-project/process.jpg'),
        alt: 'Concept sketches',
      },
    ],
  },
]
```

The `asset()` helper is already defined in `src/content.js`. It looks inside `public/images/` and supports hosting in a subfolder. Give every project a unique `id`. Use exactly two descriptive words for each image’s `alt` or `coverAlt` text. Run `npm run lint` to check the word count.

The Work grid and project detail pages are created from this array. Set `slot` to choose a numbered position. Projects without a slot use the next available position. Keep the `id` stable so shared links continue to work. Add a short `description` for search and link previews, or use the existing `summary` or first overview paragraph. Setting `upcoming: true` keeps a project out of the sitemap and skips page generation.

A project page includes the title, optional summary, metadata, image gallery, and a link to the next project. Parklet uses `sections` for its Overview, Inspiration, interactive model, and galleries. Click any image to enlarge it. Use the arrow keys to browse the full case study and Escape to close.

The example is documentation only. The portfolio contains no sample projects presented as your work.

## Edit your About page

Your introduction, email, social links, and portrait are in the `profile` object in `src/content.js`. The portrait uses `public/images/about/Me.jpg` directly.

The About gallery follows the paired images and generous spacing of Daniel Ha’s About page. It displays `art-01.jpg`, `backpacks.jpg`, `Stool.png`, `Buildnig.png`, `IMG_5653.png`, and `IMG_6711.JPEG` directly from `public/images/about/`. Images keep their natural proportions and open in the image preview with keyboard navigation. About and project images have no descriptive captions.

Below the studio gallery, `aboutPhotography` displays `WS1.jpg`, `WS2.jpg`, and `WS3.JPG` in one row. These photos also keep their natural proportions and open in the same image preview. On phones, both galleries stack into one column.

To add more images to the gallery, put photos in `public/images/about/` and append entries to `aboutPhotos`:

```js
export const aboutPhotos = [
  { src: asset('about/studio.jpg'), alt: 'Prototype assembly' },
]
```

## Files

- `src/content.js`: personal details, projects, and About photos.
- `src/projects/` contains the individual case studies and their image lists.
- `src/pages.js` defines the shared page URLs, titles and descriptions.
- `src/prerender.jsx` renders the page content, sharing metadata and structured data.
- `src/App.jsx`: navigation, pages, project templates, and image preview.
- `src/App.css`: layout and responsive styles.
- `src/index.css`: typography, colors, and global styles.
- `public/images/`: your images.

## Production build

```sh
npm run build
npm run preview
```

The build writes the homepage, About page, `dist/project/<slug>/index.html` for every published project, and `dist/sitemap.xml`. It also generates 1200 × 630 JPEGs in `dist/previews/` for Open Graph cards. Gallery images retain their original resolution. In the preview, use the printed URL including `/Industrial-Design-Portfolio-/`.

`npm run build` automatically runs `scripts/check-pages.js`. It parses the HTML with JavaScript disabled, checks case study text against the source, verifies crawl directives and preview metadata, and resolves local links and assets with case-sensitive filenames. In project files, pass literal filenames such as `image('Cut woods.png')` to the function returned by `projectAssets()`. It encodes spaces for you.

The `site` URL in `vite.config.js` controls asset paths, canonical links and sitemap URLs. Update it if the published address changes. React adds the gallery, mobile menu and interactive models to the existing HTML when JavaScript runs.

In the repository's **Settings → Pages**, set the publishing source to **GitHub Actions**. The **Deploy to GitHub Pages** workflow builds and publishes `dist/` on pushes to `main`. You can also run it from the **Actions** tab.

### Checking a published link

Share the full URL with the repository prefix and trailing slash. To inspect the HTTP headers and complete HTML without a browser, run

```sh
curl -i 'https://chinomso-augustine.github.io/Industrial-Design-Portfolio-/project/adu-housing/'
```

Look for HTTP 200, the project's `<h1>`, its case study paragraphs, and `og:title` and `og:description` in the response. If a fetching service reports a denial, compare its requested URL and HTTP status with this response. Crawlers check `https://chinomso-augustine.github.io/robots.txt` at the [host root](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec). This repository publishes only the portfolio subdirectory.
