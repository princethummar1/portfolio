import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, Expand, Film, Box } from "lucide-react";
import PropTypes from "prop-types";
import {
  videoProjects,
  blenderProjects,
} from "@/data/creativeShowcaseData";

/* ────────────────────────────────────────────
   Helpers
   ──────────────────────────────────────────── */

/** Convert a YouTube / Google Drive URL into an embeddable URL. */
function toEmbedUrl(url) {
  if (!url) return null;

  // YouTube – watch?v=
  const ytMatch = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1`;

  // Google Drive
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (driveMatch)
    return `https://drive.google.com/file/d/${driveMatch[1]}/preview`;

  // Direct mp4 – return as-is (handled via <video>)
  return url;
}

function isDirectVideo(url) {
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);
}

/* ────────────────────────────────────────────
   Sub-components
   ──────────────────────────────────────────── */

/** Reusable creative card — mirrors the existing project card aesthetic. */
function CreativeCard({ item, onClick }) {
  const isVideo = item.type === "video";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      onClick={() => onClick(item)}
      className="group relative cursor-pointer rounded-2xl overflow-hidden bg-[#1e1e1e] border border-gray-800 shadow-lg hover:shadow-2xl transition-shadow duration-300 focus-within:ring-2 focus-within:ring-teal-400"
      tabIndex={0}
      role="button"
      aria-label={`Open ${item.title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick(item);
        }
      }}
    >
      {/* Thumbnail */}
      <div className="relative w-full aspect-video overflow-hidden bg-gray-900">
        <img
          src={item.thumbnail}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Gradient overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-300"
          style={{ backgroundColor: item.color, mixBlendMode: "overlay" }}
        />

        {/* Play icon for videos */}
        {isVideo && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/20">
              <Play className="w-6 h-6 text-white ml-1" fill="white" />
            </div>
          </div>
        )}

        {/* Expand icon for images */}
        {!isVideo && (
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="p-2 rounded-full bg-black/50 backdrop-blur-sm">
              <Expand className="w-4 h-4 text-white" />
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-teal-300 transition-colors duration-200">
          {item.title}
        </h3>
        <p className="text-sm text-gray-400 line-clamp-2 mb-3">
          {item.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs font-medium text-gray-300 rounded bg-white/5 border border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

CreativeCard.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    thumbnail: PropTypes.string.isRequired,
    type: PropTypes.oneOf(["video", "image"]).isRequired,
    src: PropTypes.string.isRequired,
    tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    color: PropTypes.string,
  }).isRequired,
  onClick: PropTypes.func.isRequired,
};

/** Full-screen modal for videos. */
function VideoModal({ item, onClose }) {
  const embedUrl = toEmbedUrl(item.src);
  const isDirect = isDirectVideo(item.src);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden bg-black shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close video"
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isDirect ? (
          <video
            src={item.src}
            controls
            autoPlay
            className="w-full h-full object-contain"
          />
        ) : (
          <iframe
            src={embedUrl}
            title={item.title}
            className="w-full h-full"
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
          />
        )}
      </motion.div>
    </motion.div>
  );
}

VideoModal.propTypes = {
  item: PropTypes.shape({
    title: PropTypes.string.isRequired,
    src: PropTypes.string.isRequired,
  }).isRequired,
  onClose: PropTypes.func.isRequired,
};

/** Lightbox for full-res images. */
function Lightbox({ item, onClose }) {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative max-w-5xl max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          aria-label="Close image"
          className="absolute -top-3 -right-3 z-10 p-2 rounded-full bg-black/70 hover:bg-black/90 text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <img
          src={item.src}
          alt={item.title}
          className="max-w-full max-h-[85vh] rounded-xl object-contain shadow-2xl"
        />

        {/* Caption */}
        <div className="mt-3 text-center">
          <h3 className="text-lg font-semibold text-white">{item.title}</h3>
          <p className="text-sm text-gray-400">{item.description}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

Lightbox.propTypes = {
  item: PropTypes.shape({
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    src: PropTypes.string.isRequired,
  }).isRequired,
  onClose: PropTypes.func.isRequired,
};

/* ────────────────────────────────────────────
   Main Component
   ──────────────────────────────────────────── */

const TAB_ALL = "all";
const TAB_VIDEO = "video";
const TAB_3D = "3d";

export default function CreativeShowcase() {
  const [activeTab, setActiveTab] = useState(TAB_ALL);
  const [modalItem, setModalItem] = useState(null); // video modal
  const [lightboxItem, setLightboxItem] = useState(null); // image lightbox

  const handleCardClick = useCallback((item) => {
    if (item.type === "video") {
      setModalItem(item);
    } else {
      setLightboxItem(item);
    }
  }, []);

  const closeModal = useCallback(() => setModalItem(null), []);
  const closeLightbox = useCallback(() => setLightboxItem(null), []);

  // Merge and optionally filter
  const allItems = [...videoProjects, ...blenderProjects];
  const displayed =
    activeTab === TAB_ALL
      ? allItems
      : activeTab === TAB_VIDEO
      ? videoProjects
      : blenderProjects;

  const tabs = [
    { key: TAB_ALL, label: "All", icon: null },
    { key: TAB_VIDEO, label: "Video Editing", icon: Film },
    { key: TAB_3D, label: "3D / Blender", icon: Box },
  ];

  return (
    <section className="w-full min-h-screen bg-[#04081A] pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading – same style as Featured Projects */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-teal-400 to-purple-500 bg-clip-text text-transparent mb-4">
            Creative Showcase
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            A curated collection of video edits, motion graphics, and 3D renders
            that bring ideas to life beyond code.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-5 py-2 text-sm font-medium rounded-full border transition-all duration-200
                  ${
                    isActive
                      ? "bg-teal-500/20 border-teal-400 text-teal-300"
                      : "bg-white/5 border-gray-700 text-gray-400 hover:border-gray-500 hover:text-gray-200"
                  }`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Card grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {displayed.map((item) => (
              <CreativeCard
                key={item.id}
                item={item}
                onClick={handleCardClick}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {displayed.length === 0 && (
          <p className="text-center text-gray-500 mt-10">
            No items in this category yet.
          </p>
        )}
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {modalItem && <VideoModal item={modalItem} onClose={closeModal} />}
      </AnimatePresence>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <Lightbox item={lightboxItem} onClose={closeLightbox} />
        )}
      </AnimatePresence>
    </section>
  );
}
