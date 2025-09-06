import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Image,
  Film
} from 'lucide-react';
import { mediaItems } from '@/hooks/useMediaGallery';
import { useState, useEffect } from 'react';

interface MediaGalleryProps {
  isOpen: boolean;
  currentMediaIndex: number;
  isPlaying: boolean;
  isMuted: boolean;
  isFullscreen: boolean;
  videoRef: React.RefObject<HTMLVideoElement>;
  modalRef: React.RefObject<HTMLDivElement>;
  openModal: (index?: number) => void;
  closeModal: () => void;
  nextMedia: () => void;
  prevMedia: () => void;
  togglePlayPause: () => void;
  toggleMute: () => void;
  toggleFullscreen: () => void;
  setCurrentMediaIndex: (index: number) => void;
}

export function MediaGallery({
  isOpen,
  currentMediaIndex,
  isPlaying,
  isMuted,
  isFullscreen,
  videoRef,
  modalRef,
  closeModal,
  nextMedia,
  prevMedia,
  togglePlayPause,
  toggleMute,
  toggleFullscreen,
  setCurrentMediaIndex
}: MediaGalleryProps) {
  const currentMedia = mediaItems[currentMediaIndex];
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  // Reset zoom state when media changes
  useEffect(() => {
    setIsZoomed(false);
    setImageLoaded(false);
  }, [currentMediaIndex]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'Escape':
          closeModal();
          break;
        case 'ArrowLeft':
          prevMedia();
          break;
        case 'ArrowRight':
          nextMedia();
          break;
        case ' ':
          if (currentMedia.type === 'video') {
            togglePlayPause();
          }
          break;
        case 'm':
          if (currentMedia.type === 'video') {
            toggleMute();
          }
          break;
        case 'f':
          toggleFullscreen();
          break;
        case 'z':
          if (currentMedia.type === 'image') {
            setIsZoomed(!isZoomed);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentMedia.type, isZoomed]);

  const handleImageClick = () => {
    if (currentMedia.type === 'image') {
      setIsZoomed(!isZoomed);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-2xl z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              ref={modalRef}
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{
                type: "spring",
                damping: 25,
                stiffness: 300
              }}
              className="bg-gray-900/95 backdrop-blur-2xl rounded-2xl border border-gray-700/50 shadow-2xl w-full max-w-6xl h-[90vh] flex flex-col lg:flex-row overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header controls */}
              <div className="absolute top-4 right-4 z-50 flex gap-2">
                {/* Zoom button for images */}
                {currentMedia.type === 'image' && (
                  <button
                    onClick={() => setIsZoomed(!isZoomed)}
                    className="p-2 bg-gray-800/90 rounded-full hover:bg-gray-700 transition-all duration-200 backdrop-blur-sm"
                    title={isZoomed ? "Zoom out (Z)" : "Zoom in (Z)"}
                  >
                    <Maximize className={`w-5 h-5 text-white transition-transform ${isZoomed ? 'rotate-45' : ''}`} />
                  </button>
                )}

                {/* Fullscreen button */}
                <button
                  onClick={toggleFullscreen}
                  className="p-2 bg-gray-800/90 rounded-full hover:bg-gray-700 transition-all duration-200 backdrop-blur-sm"
                  title={isFullscreen ? "Exit fullscreen (F)" : "Enter fullscreen (F)"}
                >
                  {isFullscreen ? (
                    <Minimize className="w-5 h-5 text-white" />
                  ) : (
                    <Maximize className="w-5 h-5 text-white" />
                  )}
                </button>

                {/* Close button */}
                <button
                  onClick={closeModal}
                  className="p-2 bg-gray-800/90 rounded-full hover:bg-red-600/80 transition-all duration-200 backdrop-blur-sm"
                  title="Close (Esc)"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* Navigation arrows */}
              <button
                onClick={prevMedia}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-4 bg-gray-800/90 rounded-full hover:bg-gray-700 transition-all duration-200 backdrop-blur-sm group"
                title="Previous (←)"
              >
                <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
              </button>

              <button
                onClick={nextMedia}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-4 bg-gray-800/90 rounded-full hover:bg-gray-700 transition-all duration-200 backdrop-blur-sm group"
                title="Next (→)"
              >
                <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
              </button>

              {/* Media section */}
              <div className="flex-1 relative bg-black flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentMediaIndex}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    {currentMedia.type === 'image' ? (
                      <div className="relative w-full h-full flex items-center justify-center">
                        {!imageLoaded && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="animate-pulse bg-gray-800 rounded-lg w-32 h-32 flex items-center justify-center">
                              <Image className="w-8 h-8 text-gray-600" />
                            </div>
                          </div>
                        )}
                        <motion.img
                          src={currentMedia.src}
                          alt={currentMedia.title}
                          className={`cursor-zoom-in transition-all duration-300 ${
                            isZoomed
                              ? 'object-scale-down max-w-none max-h-none'
                              : 'object-contain max-w-full max-h-full'
                          }`}
                          style={{
                            transform: isZoomed ? 'scale(1.5)' : 'scale(1)',
                            transition: 'transform 0.3s ease'
                          }}
                          onClick={handleImageClick}
                          onLoad={() => setImageLoaded(true)}
                          onError={() => setImageLoaded(true)}
                        />
                      </div>
                    ) : (
                      <div className="relative w-full h-full">
                        <video
                          ref={videoRef}
                          src={currentMedia.src}
                          className="w-full h-full object-contain"
                          autoPlay
                          muted={isMuted}
                          loop
                          playsInline
                        />

                        {/* Video controls overlay */}
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 bg-gray-800/90 backdrop-blur-sm rounded-full p-2">
                          <button
                            onClick={togglePlayPause}
                            className="p-3 bg-gray-700/50 rounded-full hover:bg-gray-600 transition-all duration-200 group"
                            title={isPlaying ? "Pause (Space)" : "Play (Space)"}
                          >
                            {isPlaying ? (
                              <Pause className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                            ) : (
                              <Play className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                            )}
                          </button>

                          <button
                            onClick={toggleMute}
                            className="p-3 bg-gray-700/50 rounded-full hover:bg-gray-600 transition-all duration-200 group"
                            title={isMuted ? "Unmute (M)" : "Mute (M)"}
                          >
                            {isMuted ? (
                              <VolumeX className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                            ) : (
                              <Volume2 className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Context section */}
              <div className="w-full lg:w-80 bg-gray-900/95 backdrop-blur-xl p-6 flex flex-col border-t lg:border-l border-gray-700/50">
                {/* Media info */}
                <div className="flex-1 overflow-y-auto">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2 rounded-lg ${
                      currentMedia.type === 'image'
                        ? 'bg-blue-500/20'
                        : 'bg-purple-500/20'
                    }`}>
                      {currentMedia.type === 'image' ? (
                        <Image className="w-5 h-5 text-blue-400" />
                      ) : (
                        <Film className="w-5 h-5 text-purple-400" />
                      )}
                    </div>
                    <h2 className="text-xl font-bold text-white">
                      {currentMedia.title}
                    </h2>
                  </div>

                  {currentMedia.description && (
                    <p className="text-cyan-400 mb-4 text-sm">
                      {currentMedia.description}
                    </p>
                  )}

                  {currentMedia.context && (
                    <div className="text-gray-300 leading-relaxed text-sm">
                      {currentMedia.context}
                    </div>
                  )}
                </div>

                {/* Media counter and controls */}
                <div className="pt-4 border-t border-gray-700/50">
                  <div className="flex justify-between items-center text-sm text-gray-400 mb-4">
                    <span className="flex items-center gap-2">
                      {currentMediaIndex + 1} of {mediaItems.length}
                    </span>
                    <span className="flex items-center gap-2 px-3 py-1 bg-gray-800/50 rounded-full">
                      {currentMedia.type === 'video' ? (
                        <>
                          <Film className="w-4 h-4" />
                          Video
                        </>
                      ) : (
                        <>
                          <Image className="w-4 h-4" />
                          Image
                        </>
                      )}
                    </span>
                  </div>

                  {/* Thumbnail navigation */}
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {mediaItems.map((item, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentMediaIndex(index)}
                        className={`flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 transition-all duration-200 group relative ${
                          index === currentMediaIndex
                            ? 'border-cyan-400 shadow-lg shadow-cyan-400/20'
                            : 'border-gray-700 hover:border-gray-500'
                        }`}
                        title={item.title}
                      >
                        {item.type === 'image' ? (
                          <img
                            src={item.src}
                            alt=""
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-200"
                          />
                        ) : (
                          <div className="w-full h-full bg-gray-800 flex items-center justify-center group-hover:bg-gray-700 transition-colors">
                            <Play className="w-5 h-5 text-gray-400 group-hover:text-white" />
                          </div>
                        )}

                        {/* Selection indicator */}
                        {index === currentMediaIndex && (
                          <div className="absolute inset-0 bg-cyan-400/20" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
