/**
 * Creative Showcase Data
 * ----------------------
 * Add new items to the arrays below. Each item will render as a card.
 *
 * ITEM SCHEMA
 * -----------
 * {
 *   id:          unique string / number
 *   title:       card title
 *   description: short description (1-2 lines)
 *   thumbnail:   path to thumbnail image  (place in /public or use a URL)
 *   type:        "video" | "image"
 *   src:         video URL (YouTube / Google Drive / raw mp4) OR full-res image URL
 *   tags:        string[]  – shown as small badges on the card
 *   color:       accent color hex (used for hover glow)
 * }
 *
 * SUPPORTED VIDEO URLS
 *   • YouTube:      https://www.youtube.com/watch?v=XXXX  or  https://youtu.be/XXXX
 *   • Google Drive:  https://drive.google.com/file/d/FILE_ID/view  (auto-converted to embed)
 *   • Direct MP4:    https://example.com/video.mp4
 *
 * HOW TO ADD A NEW ITEM
 *   1. Add a thumbnail image to /public  (e.g. /public/creative/my-thumb.jpg)
 *   2. Copy one of the objects below and fill in your data
 *   3. Push the object into the correct array (videoProjects or blenderProjects)
 *   4. Done – the card appears automatically
 *
 * HOW TO UPDATE A THUMBNAIL
 *   Replace the file at the path referenced in the `thumbnail` field,
 *   or change the `thumbnail` value to point to a new file / URL.
 */

export const videoProjects = [
  {
    id: "v1",
    title: "First Edit",
    description:
      "A cinematic travel montage edited in Premiere Pro featuring color grading, speed ramps, and beat-synced transitions.",
    thumbnail: "/creative/fedit.png",
    type: "video",
    src: "https://www.youtube.com/watch?v=lBVkofmwwXc",
    tags: ["Premiere Pro", "Color Grading", "First Edit"],
    color: "#f43f5e",
  }
];

export const blenderProjects = [
  {
    id: "b1",
    title: "HeadPhone",
    description:
      "A stylized low-poly  snow man scene with volumetric lighting, modeled and rendered in Blender.",
    thumbnail: "/creative/headphone.png",
    type: "video",
    src: "https://www.youtube.com/watch?v=ovgYZlk3kMs",
    tags: ["Blender", "3D"],
    color: "#f97316",
  },
  {
    id: "b2",
    title: "ODM Gear",
    description:
      "Futuristic corridor environment with emissive panels, PBR materials, and Cycles rendering.",
    thumbnail: "/creative/odmgear.jpg",
    type: "image",
    src: "/creative/odmgear.jpg",
    tags: ["Blender", "Sci-Fi", "Cycles"],
    color: "#22d3ee",
  },
  {
    id: "b3",
    title: "A Donate",
    description:
      "blender start with this ....",
    thumbnail: "/creative/donate.png",
    type: "video",
    src: "https://www.youtube.com/watch?v=6y5lRXEhXq8",
    tags: ["Blender", "Animation", "Cycle"],
    color: "#a855f7",
  },
 
];
