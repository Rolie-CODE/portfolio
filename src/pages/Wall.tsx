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

interface WallMessage {
  id: number;
  name: string;
  message: string;
  timestamp: Date;
  avatar?: string;
}

const initialMessages: WallMessage[] = [
  {
    id: 1,
    name: 'Alex Thompson',
    message: 'Really impressive portfolio! Your work on AlgoriX looks amazing. Would love to collaborate sometime.',
    timestamp: new Date('2024-01-15T10:30:00'),
  },
  {
    id: 2,
    name: 'Priscilla Asante',
    message: 'Hey Samuel! Saw your basketball team captain role. We should definitely connect - I run a sports tech startup.',
    timestamp: new Date('2024-01-14T15:45:00'),
  },
  {
    id: 3,
    name: 'Kevin Osei',
    message: 'Your work at SLINT-Tech is inspiring! Keep pushing the boundaries of tech for social good.',
    timestamp: new Date('2024-01-13T09:15:00'),
  },
  {
    id: 4,
    name: 'Sarah Mensah',
    message: 'Just feel like signing some 🔥 This portfolio is absolutely stunning!',
    timestamp: new Date('2024-01-12T17:20:00'),
  },
  {
    id: 5,
    name: 'Michael Owusu',
    message: 'Hello the portfolio is giving major inspiration! Can we collaborate on a project sometime?',
    timestamp: new Date('2024-01-11T14:15:00'),
  },
  {
    id: 6,
    name: 'Nana Ama',
    message: 'Boss Samuel, you do all! Nota one ♪ My gut parked beside the next 🔥 🔥',
    timestamp: new Date('2024-01-10T11:30:00'),
  },
  {
    id: 7,
    name: 'David Ampofo',
    message: 'With a hand reserved by God A\' will propel space app. Lawson 🔥 🔥 🔥',
    timestamp: new Date('2024-01-09T09:45:00'),
  },
  {
    id: 8,
    name: 'Esi Coleman',
    message: 'Proof of you harem "I actually thought I\'d be it..." I nearly like your portfolio but won\'t on your fleas... Franky this is stunning 🔥',
    timestamp: new Date('2024-01-08T16:20:00'),
  }
];

export default function Wall() {
  const [messages, setMessages] = useState<WallMessage[]>(initialMessages);
  const [newMessage, setNewMessage] = useState({ name: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<number | null>(null);
  const messageRefs = useRef<(HTMLDivElement | null)[]>([]);

  const formatDate = (date: Date) => {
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

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newMessage.name.trim() || !newMessage.message.trim()) {
      alert('Please enter both your name and message.');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const message: WallMessage = {
      id: Date.now(),
      name: newMessage.name.trim(),
      message: newMessage.message.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [message, ...prev]);
    setNewMessage({ name: '', message: '' });
    setIsSubmitting(false);
  };

  const openMessageModal = (id: number) => {
    setSelectedMessage(id);
    document.body.style.overflow = 'hidden';
  };

  const closeMessageModal = () => {
    setSelectedMessage(null);
    document.body.style.overflow = 'auto';
  };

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

  const selectedMessageData = selectedMessage !== null
    ? messages.find(msg => msg.id === selectedMessage)
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      <div className="px-4 md:px-6 py-8 max-w-6xl mx-auto">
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

        {/* Messages Grid */}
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
              <span>{messages.length * 3} likes</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  ref={el => messageRefs.current[index] = el}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-5 border border-gray-700/20 hover:border-cyan-500/30 cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 group"
                  onClick={() => openMessageModal(message.id)}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold text-sm">
                      {getInitials(message.name)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-white truncate group-hover:text-cyan-400 transition-colors">
                        {message.name}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDate(message.timestamp)}</span>
                        <Clock className="w-3 h-3 ml-2" />
                        <span>{formatTime(message.timestamp)}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm line-clamp-3 group-hover:text-gray-200 transition-colors">
                    {message.message}
                  </p>

                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-700/30">
                    <div className="flex items-center gap-1 text-xs text-gray-400">
                      <Heart className="w-3 h-3" />
                      <span>{Math.floor(Math.random() * 10) + 1}</span>
                    </div>
                    <button className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors">
                      View full message →
                    </button>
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

      {/* Message Modal/Carousel */}
      <AnimatePresence>
        {selectedMessage !== null && selectedMessageData && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
              onClick={closeMessageModal}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-0 flex items-center justify-center z-50 p-4"
              onClick={closeMessageModal}
            >
              <div
                className="bg-gray-800/95 backdrop-blur-lg rounded-2xl border border-gray-700/30 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative p-6">
                  <button
                    onClick={closeMessageModal}
                    className="absolute top-4 right-4 p-2 rounded-full bg-gray-700/50 hover:bg-gray-700 transition-colors text-gray-300 hover:text-white z-10"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold text-lg">
                      {getInitials(selectedMessageData.name)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-bold text-white mb-1">
                        {selectedMessageData.name}
                      </h3>
                      <div className="flex items-center gap-3 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(selectedMessageData.timestamp)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{formatTime(selectedMessageData.timestamp)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="relative">
                    <Quote className="absolute -top-2 -left-2 w-6 h-6 text-cyan-400/30 rotate-180" />
                    <p className="text-gray-200 text-lg leading-relaxed pl-6">
                      {selectedMessageData.message}
                    </p>
                    <Quote className="absolute -bottom-2 -right-2 w-6 h-6 text-cyan-400/30" />
                  </div>

                  <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-700/30">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Heart className="w-5 h-5 text-red-400" />
                      <span>{Math.floor(Math.random() * 10) + 1} likes</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigateMessage('prev');
                        }}
                        className="p-2 rounded-full bg-gray-700/50 hover:bg-cyan-500/20 transition-colors text-gray-300 hover:text-white"
                        aria-label="Previous message"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>

                      <span className="text-sm text-gray-400">
                        {messages.findIndex(msg => msg.id === selectedMessage) + 1} / {messages.length}
                      </span>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigateMessage('next');
                        }}
                        className="p-2 rounded-full bg-gray-700/50 hover:bg-cyan-500/20 transition-colors text-gray-300 hover:text-white"
                        aria-label="Next message"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
