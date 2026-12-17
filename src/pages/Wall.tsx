import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect, useCallback } from "react";
import {
  MessageSquare,
  Send,
  Calendar,
  Clock,
  Mail,
  Github,
  Linkedin,
  Instagram,
  Heart,
} from "lucide-react";
import {
  getMessages,
  createMessage,
  likeMessage,
} from "../services/wallService";

interface WallMessage {
  id: number;
  name: string;
  message: string;
  likes: number;
  createdAt: string;
}

export default function Wall() {
  const [messages, setMessages] = useState<WallMessage[]>([]);
  const [newMessage, setNewMessage] = useState({ name: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<number | null>(null);
  const [likingMessageId, setLikingMessageId] = useState<number | null>(null);
  const [localLikes, setLocalLikes] = useState<Record<number, boolean>>({});
  const [loading, setLoading] = useState(true);
  const messageRefs = useRef<(HTMLDivElement | null)[]>([]);

  const formatDate = (dateString: string) => {
    if (!dateString) return "Invalid date";

    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      console.error("Invalid date string:", dateString);
      return "Invalid date";
    }

    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
    });
  };

  const formatTime = (dateString: string) => {
    if (!dateString) return "";

    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "";

    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const [fetchError, setFetchError] = useState(false);

  const fetchMessages = useCallback(async () => {
    try {
      setLoading(true);
      setFetchError(false);
      const messagesData = await getMessages();

      setMessages(messagesData);
    } catch {
      setFetchError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newMessage.name.trim() || !newMessage.message.trim()) {
      alert("Please enter both your name and message.");
      return;
    }

    setIsSubmitting(true);

    try {
      await createMessage(newMessage.name.trim(), newMessage.message.trim());
      setNewMessage({ name: "", message: "" });
      await fetchMessages();
    } catch (error) {
      console.error("Failed to post message:", error);
      alert("Failed to post message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLike = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation();

    const isCurrentlyLiked = localLikes[id] || false;

    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === id
          ? { ...msg, likes: msg.likes + (isCurrentlyLiked ? -1 : 1) }
          : msg,
      ),
    );

    setLocalLikes((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));

    setLikingMessageId(id);

    try {
      await likeMessage(id);
    } catch (error) {
      console.error("Failed to like message:", error);
      // Rollback if failed
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === id
            ? { ...msg, likes: msg.likes + (isCurrentlyLiked ? 1 : -1) }
            : msg,
        ),
      );
      setLocalLikes((prev) => ({
        ...prev,
        [id]: !prev[id],
      }));
    } finally {
      setTimeout(() => setLikingMessageId(null), 1000);
    }
  };

  const isLiked = (messageId: number) => {
    return localLikes[messageId] || false;
  };

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const totalLikes = messages.reduce((total, msg) => total + msg.likes, 0);

  return (
    <div className="text-foreground">
      <div className="px-4 md:px-6 py-8 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            The guestbook.
          </h1>
          <p className="text-base text-muted-foreground max-w-2xl">
            Leave a message, share your thoughts, or just say hi! So I know you
            were here.
          </p>
        </motion.div>

        {/* Compact Message Form - Side by Side Layout */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="bg-card backdrop-blur-sm rounded-2xl p-5 mb-10 border border-border shadow-xl"
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Name Input */}
            <div className="flex-1">
              <label
                htmlFor="name"
                className="block text-sm font-medium text-muted-foreground mb-2"
              >
                Your Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Enter your name"
                value={newMessage.name}
                onChange={(e) =>
                  setNewMessage((prev) => ({ ...prev, name: e.target.value }))
                }
                disabled={isSubmitting}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all text-sm"
              />
            </div>

            {/* Message Input */}
            <div className="flex-1">
              <label
                htmlFor="message"
                className="block text-sm font-medium text-muted-foreground mb-2"
              >
                Your Message
              </label>
              <input
                id="message"
                type="text"
                placeholder="Leave your message here"
                value={newMessage.message}
                onChange={(e) =>
                  setNewMessage((prev) => ({
                    ...prev,
                    message: e.target.value,
                  }))
                }
                disabled={isSubmitting}
                className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all text-sm"
              />
            </div>

            {/* Submit Button */}
            <div className="flex items-end">
              <button
                type="submit"
                disabled={
                  isSubmitting ||
                  !newMessage.name.trim() ||
                  !newMessage.message.trim()
                }
                className="w-full md:w-auto bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:bg-primary-glow transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/30 text-sm h-[50px]"
              >
                <Send className="w-4 h-4" />
                {isSubmitting ? "Posting..." : "Sign"}
              </button>
            </div>
          </div>
        </motion.form>

        {/* Messages Grid - Brick Wall Layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              Wall Messages{" "}
              <span className="text-accent-text">({messages.length})</span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Heart className="w-4 h-4 text-red-400" />
              <span>{totalLikes} likes</span>
            </div>
          </div>

          {/* Brick Wall Layout */}
          {loading ? (
            <div className="text-center py-16">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-accent-text"></div>
            </div>
          ) : fetchError ? (
            <div role="alert" className="empty-results">
              <h3>Messages couldn’t load</h3>
              <p>The guestbook is temporarily unavailable. Please try again.</p>
              <button onClick={fetchMessages} className="secondary-link">
                Try again
              </button>
            </div>
          ) : messages.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <MessageSquare className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No messages yet
              </h3>
              <p className="text-muted-foreground">Be the first to leave a message!</p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <AnimatePresence>
                {messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    ref={(el) => (messageRefs.current[index] = el)}
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.05,
                      type: "spring",
                      stiffness: 100,
                    }}
                    layout
                  >
                    <div className="bg-card backdrop-blur-sm rounded-xl p-5 border border-border hover:border-primary/60 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group relative overflow-hidden">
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
                                rotate: [-15, 5, 0],
                              }}
                              transition={{
                                duration: 0.6,
                                times: [0, 0.6, 1],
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
                                  x: Math.cos((i * 72 * Math.PI) / 180) * 40,
                                  y: Math.sin((i * 72 * Math.PI) / 180) * 40,
                                }}
                                transition={{
                                  duration: 1.2,
                                  delay: i * 0.1,
                                  ease: "easeOut",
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
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0 text-primary-foreground font-semibold text-sm">
                          {getInitials(message.name)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-foreground truncate group-hover:text-accent-text transition-colors">
                            @{message.name}
                          </h3>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                            <Calendar className="w-3 h-3" />
                            <span>{formatDate(message.createdAt)}</span>
                            <Clock className="w-3 h-3 ml-2" />
                            <span>{formatTime(message.createdAt)}</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-muted-foreground text-sm line-clamp-4 group-hover:text-foreground transition-colors leading-relaxed">
                        {message.message}
                      </p>

                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
                        <div className="flex items-center gap-2">
                          <motion.button
                            whileTap={{ scale: 0.8 }}
                            onClick={(e) => handleLike(message.id, e)}
                            className="relative p-1 rounded-full hover:bg-red-500/10 transition-colors group/like"
                          >
                            <motion.div
                              animate={{
                                scale:
                                  likingMessageId === message.id
                                    ? [1, 1.4, 1]
                                    : 1,
                              }}
                              transition={{ duration: 0.4 }}
                            >
                              <Heart
                                className={`w-5 h-5 cursor-pointer transition-all duration-300 ${
                                  isLiked(message.id)
                                    ? "text-red-500 fill-current"
                                    : "text-muted-foreground group-hover/like:text-red-400"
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
                                      initial={{
                                        scale: 0,
                                        opacity: 0,
                                        y: 0,
                                        x: 0,
                                      }}
                                      animate={{
                                        scale: [0, 1, 0.5],
                                        opacity: [0, 1, 0],
                                        y: -50 - i * 15,
                                        x: Math.sin(i * 0.8) * 30,
                                        rotate: Math.random() * 30 - 15,
                                      }}
                                      exit={{ opacity: 0 }}
                                      transition={{
                                        duration: 1.8,
                                        delay: i * 0.15,
                                        ease: "easeOut",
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
                          <span className="text-sm text-muted-foreground min-w-[20px] font-medium">
                            {message.likes}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </motion.div>

        {/* Contact Info + Socials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card backdrop-blur-sm rounded-2xl p-6 md:p-8 text-center border border-border"
        >
          <h2 className="text-xl font-bold text-foreground mb-3">
            Want to connect privately?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Feel free to reach out via email for collaborations, opportunities,
            or just to chat!
          </p>
          <a
            href="mailto:jhay@luxid.dev"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:bg-primary-glow transition-all duration-300 mb-8 shadow-lg shadow-primary/20 hover:shadow-primary/30"
          >
            <Mail className="w-4 h-4" />
            Send Email
          </a>

          {/* Social Links */}
          <div className="flex justify-center gap-5 pt-6 border-t border-border">
            <a
              href="https://github.com/jhayonline"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-muted rounded-xl text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-all duration-300"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/samuel-tagoe-9116472b4/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-muted rounded-xl text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://www.instagram.com/jhay_the.programmer/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-muted rounded-xl text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
