import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  Calendar,
  Clock,
  ArrowRight,
  BookOpen,
  Tag,
  Search,
  Filter
} from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: 'Building AlgoriX: Lessons from Creating a Trading Platform',
    excerpt:
      'A deep dive into the technical challenges and solutions encountered while building our algorithmic trading platform from the ground up.',
    date: '2024-01-20',
    readTime: '8 min read',
    tags: ['Startup', 'FinTech', 'Node.js', 'Real-time'],
    author: 'Samuel Tagoe',
    image:
      'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=250&fit=crop'
  },
  {
    id: 2,
    title: 'The Tech Startup Scene in Ghana: Opportunities and Challenges',
    excerpt:
      'Exploring the growing tech ecosystem in Ghana, the opportunities for young entrepreneurs, and the unique challenges we face in the African market.',
    date: '2024-01-15',
    readTime: '6 min read',
    tags: ['Ghana', 'Startup Ecosystem', 'Africa Tech'],
    author: 'Samuel Tagoe',
    image:
      'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=400&h=250&fit=crop'
  },
  {
    id: 3,
    title: 'Full-Stack Development with React and Node.js: Best Practices',
    excerpt:
      'Technical insights and best practices learned from building multiple web applications using the React and Node.js ecosystem.',
    date: '2024-01-10',
    readTime: '12 min read',
    tags: ['React', 'Node.js', 'Web Development'],
    author: 'Samuel Tagoe',
    image:
      'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=250&fit=crop'
  }
];

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');

  const allTags = ['all', ...new Set(blogPosts.flatMap((post) => post.tags))];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const matchesTag = selectedTag === 'all' || post.tags.includes(selectedTag);

    return matchesSearch && matchesTag;
  });

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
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
            <h1 className="text-4xl font-bold text-white mb-6">Blog</h1>
            <div className="w-16 h-1 bg-cyan-400 mb-8"></div>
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
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-10 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
            <div className="w-full sm:w-48">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <select
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-10 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 appearance-none"
                >
                  {allTags.map((tag) => (
                    <option key={tag} value={tag}>
                      {tag === 'all' ? 'All Tags' : tag}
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
                className="bg-gray-700 rounded-xl overflow-hidden hover:bg-gray-600 transition-all duration-300 group"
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
                  <div className="flex items-center gap-4 text-sm text-gray-400">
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
                      <span
                        key={tag}
                        className="px-2 py-1 bg-cyan-600/20 text-cyan-400 rounded text-xs cursor-pointer"
                        onClick={() => setSelectedTag(tag)}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button className="w-full bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-cyan-700 transition-colors flex items-center justify-center gap-2 group-hover:gap-3">
                    Read Article
                    <ArrowRight className="w-4 h-4 transition-all" />
                  </button>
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
