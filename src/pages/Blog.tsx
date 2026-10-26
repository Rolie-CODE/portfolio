import { motion } from "framer-motion";
import { useRef, useState } from "react";
import {
  Calendar,
  Clock,
  ArrowRight,
  BookOpen,
  Tag,
  Search,
  Filter,
  X,
} from "lucide-react";

import blog1 from "@/assets/blog1.jpg";
import blog2 from "@/assets/blog2.jpg";
import blog3 from "@/assets/blog3.jpg";

const blogPosts = [
  {
    id: 1,
    title: "AI Taking Over Software Engineering Roles",
    excerpt:
      "Exploring whether artificial intelligence will replace developers or become their most powerful collaborator in the near future.",
    date: "2024-05-15",
    readTime: "5 min read",
    tags: ["Tech Analysis"],
    author: "Samuel Tagoe",
    image: blog1,
    link: "https://www.linkedin.com/posts/samuel-tagoe-9116472b4_ai-computerscience-softwareengineering-activity-7211456417084387328-YqBn?utm_source=share&utm_medium=member_android",
  },
  {
    id: 2,
    title: "Top 10 Programming Languages in 2024",
    excerpt:
      "Discover the most in-demand programming languages this year and why they dominate the tech industry landscape.",
    date: "2024-04-28",
    readTime: "7 min read",
    tags: ["Programming"],
    author: "Samuel Tagoe",
    image: blog2,
    link: "https://www.facebook.com/share/p/CTpNxCZdBry5AKge/?mibextid=oFDknk",
  },
  {
    id: 3,
    title: "YouTube Professors Who Taught Me Coding",
    excerpt:
      "Sharing the best YouTube educators that helped me master programming concepts and build real-world projects.",
    date: "2024-03-10",
    readTime: "3 min read",
    tags: ["Learning"],
    author: "Samuel Tagoe",
    image: blog3,
    link: "https://vm.tiktok.com/ZMrMBsh3t/",
  },
];

export default function Blog() {
  const searchInput = useRef<HTMLInputElement>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("all");

  const allTags = ["all", ...new Set(blogPosts.flatMap((post) => post.tags))];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase()),
      );

    const matchesTag = selectedTag === "all" || post.tags.includes(selectedTag);

    return matchesSearch && matchesTag;
  });

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  return (
    <div className="min-h-screen bg-gray-800 text-white">
      {/* Main Content */}
      <div className="px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* Header */}
          <div>
            <h1 className="text-4xl font-bold text-white mb-6">
              Notes from the journey.
            </h1>
            <p className="text-muted-foreground">
              Thoughts on software, learning, and the things that keep me
              curious.
            </p>
          </div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col sm:flex-row gap-4 mb-8"
          >
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                ref={searchInput}
                aria-label="Search articles"
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-10 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
              {searchTerm && (
                <button
                  aria-label="Clear article search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1"
                  onClick={() => {
                    setSearchTerm("");
                    searchInput.current?.focus();
                  }}
                >
                  <X size={16} />
                </button>
              )}
            </div>
            <div className="w-full sm:w-48">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <select
                  aria-label="Filter articles by topic"
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-10 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 appearance-none"
                >
                  {allTags.map((tag) => (
                    <option key={tag} value={tag}>
                      {tag === "all" ? "All Tags" : tag}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>

          {/* Blog Posts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="content-panel rounded-xl overflow-hidden hover:border-cyan-500/40 transition-all duration-300 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(post.date)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h2 className="text-xl font-semibold text-white group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {post.title}
                  </h2>

                  <p className="text-gray-300 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <button
                        type="button"
                        aria-pressed={selectedTag === tag}
                        key={tag}
                        className="px-2 py-1 bg-cyan-600/20 text-cyan-400 rounded text-xs cursor-pointer"
                        onClick={() => setSelectedTag(tag)}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>

                  <a
                    href={post.link}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-cyan-700 transition-colors flex items-center justify-center gap-2 group-hover:gap-3"
                  >
                    Read article
                    <ArrowRight className="w-4 h-4 transition-all" />
                  </a>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {/* No Results */}
          {filteredPosts.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">
                No articles found
              </h3>
              <p className="text-gray-400">
                Try adjusting your search terms or filters.
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
