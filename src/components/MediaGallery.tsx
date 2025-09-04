// src/components/MediaGallery.tsx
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
  Minimize
} from 'lucide-react';
import { mediaItems } from '@/hooks/useMediaGallery';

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

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              ref={modalRef}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="bg-gray-900 rounded-2xl border border-gray-700/30 shadow-2xl w-full max-w-6xl h-[80vh] flex flex-col lg:flex-row overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 p-2 bg-gray-800/80 rounded-full hover:bg-gray-700 transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              {/* Fullscreen button */}
              <button
                onClick={toggleFullscreen}
                className="absolute top-4 right-16 z-10 p-2 bg-gray-800/80 rounded-full hover:bg-gray-700 transition-colors"
              >
                {isFullscreen ? (
                  <Minimize className="w-5 h-5 text-white" />
                ) : (
                  <Maximize className="w-5 h-5 text-white" />
                )}
              </button>

              {/* Navigation arrows */}
              <button
                onClick={prevMedia}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 bg-gray-800/80 rounded-full hover:bg-gray-700 transition-colors"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
              <button
                onClick={nextMedia}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 bg-gray-800/80 rounded-full hover:bg-gray-700 transition-colors"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>

              {/* Media section */}
              <div className="flex-1 relative bg-black flex items-center justify-center">
                {currentMedia.type === 'image' ? (
                  <img
                    src={currentMedia.src}
                    alt={currentMedia.title}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="relative w-full h-full">
                    <video
                      ref={videoRef}
                      src={currentMedia.src}
                      className="w-full h-full object-contain"
                      autoPlay
                      muted={isMuted}
                      loop
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                    />
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
                      <button
                        onClick={togglePlayPause}
                        className="p-2 bg-gray-800/80 rounded-full hover:bg-gray-700 transition-colors"
                      >
                        {isPlaying ? (
                          <Pause className="w-5 h-5 text-white" />
                        ) : (
                          <Play className="w-5 h-5 text-white" />
                        )}
                      </button>
                      <button
                        onClick={toggleMute}
                        className="p-2 bg-gray-800/80 rounded-full hover:bg-gray-700 transition-colors"
                      >
                        {isMuted ? (
                          <VolumeX className="w-5 h-5 text-white" />
                        ) : (
                          <Volume2 className="w-5 h-5 text-white" />
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Context section */}
              <div className="w-full lg:w-96 bg-gray-800/50 backdrop-blur-md p-6 flex flex-col border-t lg:border-l border-gray-700/30">
                <div className="flex-1 overflow-y-auto">
                  <h2 className="text-2xl font-bold text-white mb-2">
                    {currentMedia.title}
                  </h2>
                  <p className="text-cyan-400 mb-4">{currentMedia.description}</p>
                  <div className="text-gray-300 leading-relaxed">
                    {currentMedia.context}
                  </div>
                </div>

                {/* Media counter and controls */}
                <div className="pt-4 border-t border-gray-700/30">
                  <div className="flex justify-between items-center text-sm text-gray-400">
                    <span>
                      {currentMediaIndex + 1} / {mediaItems.length}
                    </span>
                    <span className="flex items-center gap-1">
                      {currentMedia.type === 'video' ? (
                        <>
                          <Play className="w-4 h-4" />
                          Video
                        </>
                      ) : (
                        'Image'
                      )}
                    </span>
                  </div>

                  {/* Thumbnail navigation */}
                  <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
                    {mediaItems.map((item, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentMediaIndex(index)}
                        className={`flex-shrink-0 w-12 h-12 rounded-md overflow-hidden border-2 transition-all ${
                          index === currentMediaIndex
                            ? 'border-cyan-400'
                            : 'border-gray-600 hover:border-gray-500'
                        }`}
                      >
                        {item.type === 'image' ? (
                          <img
                            src={item.src}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                            <Play className="w-4 h-4 text-white" />
                          </div>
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
