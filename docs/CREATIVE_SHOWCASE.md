# Creative Showcase Section

A modular, data-driven section that renders **video editing** and **Blender / 3D** projects as cards with modal playback and lightbox preview.

---

## File Locations

| File | Path | Purpose |
|---|---|---|
| Data file | `src/data/creativeShowcaseData.js` | All creative items live here |
| Component | `src/pages/CreativeShowcase/CreativeShowcase.jsx` | The section UI (cards, modal, lightbox) |
| Thumbnails | `public/creative/` | Drop thumbnail & full-res images here |

The component is **imported inside** `Projects.jsx` and renders right after the project cards — no routing changes were made.

---

## How to Add a New Video Project

1. **Create a thumbnail** (16:9 ratio recommended, ≈ 800×450 px).
2. Place it in `public/creative/`, e.g. `public/creative/my-video-thumb.jpg`.
3. Open `src/data/creativeShowcaseData.js` and add an object to the `videoProjects` array:

```js
{
  id: "v4",                          // unique id
  title: "My New Video",
  description: "Short description.",
  thumbnail: "/creative/my-video-thumb.jpg",
  type: "video",
  src: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID",
  tags: ["Premiere Pro", "VFX"],
  color: "#ef4444",                  // accent hex color
}
```

4. Save — the card appears automatically.

### Supported Video URLs

| Source | Format |
|---|---|
| YouTube | `https://www.youtube.com/watch?v=XXXX` or `https://youtu.be/XXXX` |
| Google Drive | `https://drive.google.com/file/d/FILE_ID/view` |
| Direct MP4 | `https://example.com/clip.mp4` |

---

## How to Add a New 3D / Blender Project

Same steps, but push to the `blenderProjects` array. Use `type: "image"` for still renders or `type: "video"` for turntable / animation videos.

```js
{
  id: "b4",
  title: "Abstract Sculpture",
  description: "Procedural geometry in Blender.",
  thumbnail: "/creative/sculpture-thumb.jpg",
  type: "image",
  src: "/creative/sculpture-full.jpg",   // full-res image path
  tags: ["Blender", "Procedural"],
  color: "#14b8a6",
}
```

---

## How to Update a Thumbnail

Either **replace the file** at the same path, or change the `thumbnail` value in the data file to point to a new path/URL.

---

## Behavior

| Action | Result |
|---|---|
| Click a **video** card | Opens inline modal with embedded player (YouTube/Drive iframe or `<video>` for MP4) |
| Click an **image** card | Opens a full-screen lightbox |
| Press **Escape** | Closes modal / lightbox |
| Click outside modal | Closes it |
| Tab / Filter buttons | Filter by *All*, *Video Editing*, or *3D / Blender* |

---

## What Was Changed

- **Created**: `src/data/creativeShowcaseData.js`, `src/pages/CreativeShowcase/CreativeShowcase.jsx`, `public/creative/` directory
- **Modified**: `src/pages/Projects/Projects.jsx` — added 1 import line + 2 lines to render `<CreativeShowcase />` after the project cards
- **No existing components, routes, or styles were modified.**
