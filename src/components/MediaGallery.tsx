import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Maximize,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { mediaItems, useMediaGallery } from "@/hooks/useMediaGallery";

export function MediaGallery({
  isOpen,
  currentMediaIndex,
  closeModal,
  nextMedia,
  prevMedia,
  setCurrentMediaIndex,
  openerRef,
}: ReturnType<typeof useMediaGallery>) {
  const [zoomed, setZoomed] = useState(false);
  const [mediaFailed, setMediaFailed] = useState(false);
  const current = mediaItems[currentMediaIndex];
  const changeMedia = (change: () => void) => {
    setZoomed(false);
    setMediaFailed(false);
    change();
  };
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          setZoomed(false);
          setMediaFailed(false);
          closeModal();
        }
      }}
    >
      <DialogContent
        className="gallery-dialog"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          openerRef.current?.focus();
        }}
        onKeyDown={(event) => {
          if (event.target instanceof HTMLVideoElement) return;
          if (event.key === "ArrowRight") {
            event.preventDefault();
            changeMedia(nextMedia);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            changeMedia(prevMedia);
          }
        }}
      >
        <div className="gallery-heading">
          <DialogTitle>Beyond the code</DialogTitle>
          <DialogDescription>
            A few moments from my life. Photos, basketball, and everything in
            between.
          </DialogDescription>
        </div>
        <div className={`gallery-stage ${zoomed ? "is-zoomed" : ""}`}>
          {mediaFailed ? (
            <p role="status">
              This media couldn’t load. Try another photo or video.
            </p>
          ) : current.type === "image" ? (
            <img
              key={current.src}
              src={current.src}
              alt={`Samuel’s personal gallery, photo ${currentMediaIndex + 1}`}
              onError={() => setMediaFailed(true)}
            />
          ) : (
            <video
              key={current.src}
              src={current.src}
              controls
              playsInline
              preload="metadata"
              onError={() => setMediaFailed(true)}
            />
          )}
          <button
            className="gallery-previous"
            aria-label="Previous media"
            onClick={() => changeMedia(prevMedia)}
          >
            <ChevronLeft />
          </button>
          <button
            className="gallery-next"
            aria-label="Next media"
            onClick={() => changeMedia(nextMedia)}
          >
            <ChevronRight />
          </button>
        </div>
        <div className="gallery-controls">
          <span role="status">
            {currentMediaIndex + 1} / {mediaItems.length} ·{" "}
            {current.type === "image" ? "Photo" : "Video"}
          </span>
          <div>
            {current.type === "image" && (
              <button
                onClick={() => setZoomed(!zoomed)}
                aria-label={zoomed ? "Zoom out" : "Zoom in"}
              >
                {zoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
              </button>
            )}
            <button
              aria-label="Open media fullscreen"
              onClick={(event) => {
                const stage = event.currentTarget
                  .closest("[role=dialog]")
                  ?.querySelector(".gallery-stage");
                stage?.requestFullscreen?.().catch(() => {
                  /* Fullscreen is optional; the gallery stays available. */
                });
              }}
            >
              <Maximize size={18} />
            </button>
          </div>
        </div>
        <div className="gallery-thumbnails" aria-label="Choose photo or video">
          {mediaItems.map((item, index) => (
            <button
              key={item.src}
              aria-label={`View ${item.type === "image" ? "photo" : "video"} ${index + 1}`}
              aria-pressed={currentMediaIndex === index}
              onClick={() => changeMedia(() => setCurrentMediaIndex(index))}
            >
              {item.type === "image" ? (
                <img src={item.src} alt="" loading="lazy" />
              ) : (
                <Film size={20} />
              )}
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
