// src/hooks/useMediaGallery.ts
import { useState, useRef, useEffect } from 'react';

// Define your media items with type and context
export const mediaItems = [
  {
    type: 'image',
    src: "/src/assets/me.jpg",
    title: 'Profile Portrait',
    description: 'Professional headshot for portfolio and networking.',
    context: 'This photo was taken during a professional photoshoot for my portfolio. I believe in presenting myself professionally in all aspects of my career.'
  },
  {
    type: 'image',
    src: "/src/assets/me2.jpg",
    title: 'Tech Conference',
    description: 'Speaking at Ghana Tech Summit 2024.',
    context: 'I was invited to speak about algorithmic trading platforms at the Ghana Tech Summit. It was an incredible experience sharing knowledge with other developers and entrepreneurs.'
  },
  {
    type: 'image',
    src: "/src/assets/me3.jpg",
    title: 'Coding Session',
    description: 'Deep in code at my development station.',
    context: 'This captures my daily work environment where I build innovative solutions. Clean code and focused work are my priorities.'
  },
  {
    type: 'image',
    src: "/src/assets/me4.jpg",
    title: 'Team Collaboration',
    description: 'Working with my development team.',
    context: 'Collaboration is key to successful projects. I enjoy working with talented developers to create amazing products.'
  },
  {
    type: 'image',
    src: "/src/assets/me5.jpg",
    title: 'Basketball Practice',
    description: 'Training session with the team.',
    context: 'Basketball teaches discipline, teamwork, and perseverance - skills that I apply to my software development career.'
  }
];

export const useMediaGallery = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const openModal = (index = 0) => {
    setIsOpen(true);
    setCurrentMediaIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsOpen(false);
    setIsPlaying(false);
    setIsFullscreen(false);
    document.body.style.overflow = 'auto';
  };

  const nextMedia = () => {
    setCurrentMediaIndex((prev) => (prev + 1) % mediaItems.length);
    setIsPlaying(true);
  };

  const prevMedia = () => {
    setCurrentMediaIndex((prev) => (prev - 1 + mediaItems.length) % mediaItems.length);
    setIsPlaying(true);
  };

  const togglePlayPause = () => {
    if (mediaItems[currentMediaIndex].type === 'video') {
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
      modalRef.current?.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return {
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
    setCurrentMediaIndex
  };
};
