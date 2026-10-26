import { useState, useRef } from "react";

import me from "@/assets/me.jpg";
import me2 from "@/assets/me2.jpg";
import me3 from "@/assets/me3.jpg";
import me4 from "@/assets/me4.jpg";
import me5 from "@/assets/me5.jpg";
import vid1 from "@/assets/bballvid1.mp4";
import vid2 from "@/assets/bballvid2.mp4";
import vid3 from "@/assets/bballvid3.mp4";

export const mediaItems = [
  { type: "image", src: me },
  { type: "image", src: me2 },
  { type: "image", src: me3 },
  { type: "image", src: me4 },
  { type: "image", src: me5 },
  { type: "video", src: vid1 },
  { type: "video", src: vid2 },
  { type: "video", src: vid3 },
];

export const useMediaGallery = () => {
  const openerRef = useRef<HTMLElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const openModal = (index = 0) => {
    openerRef.current = document.activeElement as HTMLElement;
    setIsOpen(true);
    setCurrentMediaIndex(index);
  };

  const closeModal = () => {
    setIsOpen(false);
    setIsPlaying(false);
    setIsFullscreen(false);
  };

  const nextMedia = () => {
    setCurrentMediaIndex((prev) => (prev + 1) % mediaItems.length);
    setIsPlaying(true);
  };

  const prevMedia = () => {
    setCurrentMediaIndex(
      (prev) => (prev - 1 + mediaItems.length) % mediaItems.length,
    );
    setIsPlaying(true);
  };

  const togglePlayPause = () => {
    if (mediaItems[currentMediaIndex].type === "video") {
      if (videoRef.current) {
        if (isPlaying) {
          videoRef.current.pause();
        } else {
          videoRef.current.play();
        }
        setIsPlaying(!isPlaying);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      modalRef.current?.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return {
    openerRef,
    isOpen,
    currentMediaIndex,
    isPlaying,
    isMuted,
    isFullscreen,
    videoRef,
    modalRef,
    openModal,
    closeModal,
    nextMedia,
    prevMedia,
    togglePlayPause,
    toggleMute,
    toggleFullscreen,
    setCurrentMediaIndex,
  };
};
