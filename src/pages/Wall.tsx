import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  Send,
  User,
  Calendar,
  Clock,
  Mail,
  Github,
  Linkedin,
  Instagram,
  X,
  ChevronLeft,
  ChevronRight,
  Heart,
  Quote
} from 'lucide-react';
import { getMessages, createMessage, likeMessage } from '../services/wallService';

// Updated interface to match backend structure
interface WallMessage {
  id: number;
  name: string;
  message: string;
  likes: number;
  createdAt: string;
}

export default function Wall() {
  const [messages, setMessages] = useState<WallMessage[]>([]);
  const [newMessage, setNewMessage] = useState({ name: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<number | null>(null);
  const [likingMessageId, setLikingMessageId] = useState<number | null>(null);
  const [localLikes, setLocalLikes] = useState<Record<number, boolean>>({});
  const messageRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;

    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
    });
  };

  // Format time for display
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  // Get initials from name for avatar
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  // Fetch messages from API
  const fetchMessages = async () => {
    try {
      const messagesData = await getMessages();
      setMessages(messagesData);
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newMessage.name.trim() || !newMessage.message.trim()) {
      alert('Please enter both your name and message.');
      return;
    }

    setIsSubmitting(true);

    try {
      await createMessage(newMessage.name.trim(), newMessage.message.trim());
      setNewMessage({ name: '', message: '' });
      // Refresh messages after submitting
      await fetchMessages();
    } catch (error) {
      console.error('Failed to post message:', error);
      alert('Failed to post message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle liking a message
  const handleLike = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation();

    // Instant local update
    setMessages(prev =>
      prev.map(msg =>
        msg.id === id ? { ...msg, likes: msg.likes + (isLiked(id) ? -1 : 1) } : msg
      )
    );

    // Toggle local like state
    setLocalLikes(prev => ({
      ...prev,
      [id]: !prev[id]
    }));

    setLikingMessageId(id);

    try {
      await likeMessage(id); // fire & forget
    } catch (error) {
      console.error("Failed to like message:", error);
      // Rollback if failed
      setMessages(prev =>
        prev.map(msg =>
          msg.id === id ? { ...msg, likes: msg.likes + (isLiked(id) ? 1 : -1) } : msg
        )
      );
      setLocalLikes(prev => ({
        ...prev,
        [id]: !prev[id]
      }));
    } finally {
      setTimeout(() => setLikingMessageId(null), 1000);
    }
  };

  // Check if message is liked
  const isLiked = (messageId: number) => {
    return localLikes[messageId] || false;
  };

  // Open message modal
  const openMessageModal = (id: number) => {
    setSelectedMessage(id);
    document.body.style.overflow = 'hidden';
  };

  // Close message modal
  const closeMessageModal = () => {
    setSelectedMessage(null);
    document.body.style.overflow = 'auto';
  };

  // Navigate between messages in modal
  const navigateMessage = (direction: 'prev' | 'next') => {
    if (selectedMessage === null) return;

    const currentIndex = messages.findIndex(msg => msg.id === selectedMessage);
    let newIndex;

    if (direction === 'prev') {
      newIndex = currentIndex === 0 ? messages.length - 1 : currentIndex - 1;
    } else {
      newIndex = currentIndex === messages.length - 1 ? 0 : currentIndex + 1;
    }

    setSelectedMessage(messages[newIndex].id);
  };

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedMessage !== null) {
        if (e.key === 'Escape') closeMessageModal();
        if (e.key === 'ArrowLeft') navigateMessage('prev');
        if (e.key === 'ArrowRight') navigateMessage('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMessage]);

  // Fetch messages on component mount
  useEffect(() => {
    fetchMessages();
  }, []);

  // Get the selected message data for the modal
  const selectedMessageData = selectedMessage !== null
    ? messages.find(msg => msg.id === selectedMessage)
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      <div className="px-4 md:px-6 py-8 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-4">
            Sign My Wall
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Leave a message, share your thoughts, or just say hi! So I know you were here.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-4 rounded-full"></div>
        </motion.div>

        {/* Compact Message Form - Side by Side Layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-5 mb-10 border border-gray-700/30 shadow-xl"
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Name Input */}
            <div className="flex-1">
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                Your Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Enter your name"
                value={newMessage.name}
                onChange={(e) => setNewMessage(prev => ({ ...prev, name: e.target.value }))}
                disabled={isSubmitting}
                className="w-full bg-gray-700/50 border border-gray-600/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all text-sm"
              />
            </div>

            {/* Message Input */}
            <div className="flex-1">
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                Your Message
              </label>
              <input
                id="message"
                type="text"
                placeholder="Leave your message here"
                value={newMessage.message}
                onChange={(e) => setNewMessage(prev => ({ ...prev, message: e.target.value }))}
                disabled={isSubmitting}
                className="w-full bg-gray-700/50 border border-gray-600/30 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all text-sm"
              />
            </div>

            {/* Submit Button */}
            <div className="flex items-end">
              <button
                type="submit"
                onClick={handleSubmit}
                disabled={isSubmitting || !newMessage.name.trim() || !newMessage.message.trim()}
                className="w-full md:w-auto bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:from-cyan-500 hover:to-blue-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 text-sm h-[50px]"
              >
                <Send className="w-4 h-4" />
                {isSubmitting ? 'Posting...' : 'Sign'}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Messages Grid - Brick Wall Layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              Wall Messages <span className="text-cyan-400">({messages.length})</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Heart className="w-4 h-4 text-red-400" />
              <span>{messages.reduce((total, msg) => total + msg.likes, 0)} likes</span>
            </div>
          </div>

          {/* Brick Wall Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 masonry-grid">
            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  ref={el => messageRefs.current[index] = el}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                    type: "spring",
                    stiffness: 100
                  }}
                  className="break-inside-avoid mb-4"
                  layout
                >
                  <div
                    className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-5 border border-gray-700/20 hover:border-cyan-500/30 cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 group relative overflow-hidden"
                    // onClick={() => openMessageModal(message.id)}
                  >
                    {/* Enhanced Like animation overlay */}
                    <AnimatePresence>
                      {likingMessageId === message.id && (
                        <motion.div
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 1.5, opacity: 0 }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
                        >
                          <motion.div
                            initial={{ scale: 0, rotate: -15 }}
                            animate={{
                              scale: [0, 1.2, 1],
                              rotate: [-15, 5, 0]
                            }}
                            transition={{
                              duration: 0.6,
                              times: [0, 0.6, 1]
                            }}
                            className="text-red-500"
                          >
                            <Heart className="w-16 h-16 fill-current drop-shadow-lg" />
                          </motion.div>

                          {/* Particle effect */}
                          {[1, 2, 3, 4, 5].map((i) => (
                            <motion.div
                              key={i}
                              initial={{ scale: 0, opacity: 0, x: 0, y: 0 }}
                              animate={{
                                scale: [0, 1, 0],
                                opacity: [0, 1, 0],
                                x: Math.cos((i * 72) * Math.PI / 180) * 40,
                                y: Math.sin((i * 72) * Math.PI / 180) * 40
                              }}
                              transition={{
                                duration: 1.2,
                                delay: i * 0.1,
                                ease: "easeOut"
                              }}
                              className="absolute"
                            >
                              <Heart className="w-4 h-4 text-red-400 fill-current" />
                            </motion.div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold text-sm">
                        {getInitials(message.name)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-white truncate group-hover:text-cyan-400 transition-colors">
                          @{message.name}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                          <Calendar className="w-3 h-3" />
                          <span>{formatDate(message.createdAt)}</span>
                          <Clock className="w-3 h-3 ml-2" />
                          <span>{formatTime(message.createdAt)}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-300 text-sm line-clamp-4 group-hover:text-gray-200 transition-colors leading-relaxed">
                      {message.message}
                    </p>

                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-700/30">
                      <div className="flex items-center gap-2">
                        <motion.button
                          whileTap={{ scale: 0.8 }}
                          onClick={(e) => handleLike(message.id, e)}
                          className="relative p-1 rounded-full hover:bg-red-500/10 transition-colors group/like"
                        >
                          <motion.div
                            animate={{
                              scale: likingMessageId === message.id ? [1, 1.4, 1] : 1
                            }}
                            transition={{ duration: 0.4 }}
                          >
                            <Heart
                              className={`w-5 h-5 cursor-pointer transition-all duration-300 ${
                                isLiked(message.id) || message.likes > 0
                                  ? 'text-red-500 fill-current'
                                  : 'text-gray-400 group-hover/like:text-red-400'
                              }`}
                            />
                          </motion.div>

                          {/* Enhanced floating hearts animation */}
                          <AnimatePresence>
                            {likingMessageId === message.id && (
                              <>
                                {[1, 2, 3, 4].map((i) => (
                                  <motion.div
                                    key={i}
                                    initial={{ scale: 0, opacity: 0, y: 0, x: 0 }}
                                    animate={{
                                      scale: [0, 1, 0.5],
                                      opacity: [0, 1, 0],
                                      y: -50 - (i * 15),
                                      x: Math.sin(i * 0.8) * 30,
                                      rotate: Math.random() * 30 - 15
                                    }}
                                    exit={{ opacity: 0 }}
                                    transition={{
                                      duration: 1.8,
                                      delay: i * 0.15,
                                      ease: "easeOut"
                                    }}
                                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                                  >
                                    <Heart className="w-3 h-3 text-red-400/80 fill-current" />
                                  </motion.div>
                                ))}
                              </>
                            )}
                          </AnimatePresence>
                        </motion.button>
                        <motion.span
                          key={message.likes + (isLiked(message.id) ? 1 : 0)}
                          initial={{ scale: 1.4, color: "#ef4444" }}
                          animate={{ scale: 1, color: "#9ca3af" }}
                          transition={{ duration: 0.3 }}
                          className="text-sm text-gray-400 min-w-[20px] font-medium"
                        >
                          {message.likes + (isLiked(message.id) && !localLikes[message.id] ? 1 : 0)}
                        </motion.span>
                      </div>
                      {/* <button
                        onClick={(e) => {
                          e.stopPropagation(); // prevent bubbling
                          openMessageModal(message.id);
                        }}
                        className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        View full message →
                      </button> */}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {messages.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <MessageSquare className="w-16 h-16 text-gray-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">No messages yet</h3>
              <p className="text-gray-400">Be the first to leave a message!</p>
            </motion.div>
          )}
        </motion.div>

        {/* Contact Info + Socials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 md:p-8 text-center border border-gray-700/20"
        >
          <h2 className="text-xl font-bold text-white mb-3">Want to connect privately?</h2>
          <p className="text-gray-300 mb-6 max-w-md mx-auto">
            Feel free to reach out via email for collaborations, opportunities, or just to chat!
          </p>
          <a
            href="mailto:samueladisi555@gmail.com"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:from-cyan-500 hover:to-blue-500 transition-all duration-300 mb-8 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30"
          >
            <Mail className="w-4 h-4" />
            Send Email
          </a>

          {/* Social Links */}
          <div className="flex justify-center gap-5 pt-6 border-t border-gray-700/30">
            <a
              href="https://github.com/JhayCodes"
              target="_blank"
              className="p-3 bg-gray-700/50 rounded-xl text-gray-300 hover:text-white hover:bg-cyan-500/10 transition-all duration-300"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/samueltagoe"
              target="_blank"
              className="p-3 bg-gray-700/50 rounded-xl text-gray-300 hover:text-white hover:bg-blue-500/10 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              className="p-3 bg-gray-700/50 rounded-xl text-gray-300 hover:text-white hover:bg-pink-500/10 transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Add custom CSS for masonry layout */}
      <style>{`
        .masonry-grid {
          grid-template-rows: masonry;
        }
        .break-inside-avoid {
          break-inside: avoid;
        }
      `}</style>
    </div>
  );
}
