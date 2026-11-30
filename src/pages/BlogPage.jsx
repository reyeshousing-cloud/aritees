import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import SafeImage from '../components/SafeImage.jsx';
import { BLOG_POSTS, IMAGES } from '../data/hotelData.js';

const BLOG_CATEGORIES = ['All', 'Events & Venues', 'Hospitality', 'Culinary'];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const featuredPost = BLOG_POSTS[0];
  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  return (
    <div className="bg-white text-[#16202E]">
      <PageBanner
        title="Journal & Updates"
        subtitle="Event hosting tips, hospitality notes, and culinary highlights from Aritees Global Concept."
        image={IMAGES.guestsLounge}
        breadcrumb="Blog"
      />

      <section className="py-16 lg:py-24 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <article className="bg-white border border-[#0B1F3A]/10 grid grid-cols-1 lg:grid-cols-12 overflow-hidden mb-16">
            <Link
              to={`/blog/${featuredPost.id}`}
              className="lg:col-span-6 aspect-[4/3] lg:aspect-auto overflow-hidden bg-[#0B1F3A]"
            >
              <SafeImage
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </Link>

            <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A477] mb-3">
                FEATURED STORY
              </span>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#16202E]/60 mb-3">
                <span>{featuredPost.category}</span>
                <span aria-hidden="true">·</span>
                <span>{featuredPost.date}</span>
                <span aria-hidden="true">·</span>
                <span>{featuredPost.readTime}</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0B1F3A] mb-4 leading-snug">
                <Link to={`/blog/${featuredPost.id}`} className="hover:text-[#C6A477] transition-colors">
                  {featuredPost.title}
                </Link>
              </h2>

              <p className="text-sm sm:text-base text-[#16202E]/75 font-light leading-relaxed mb-7">
                {featuredPost.excerpt}
              </p>

              <div>
                <Link
                  to={`/blog/${featuredPost.id}`}
                  className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0B1F3A] hover:text-[#C6A477] transition-colors"
                >
                  <span>READ ARTICLE</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </article>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <h3 className="font-serif text-3xl font-medium text-[#0B1F3A]">
              Recent Articles
            </h3>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Article categories">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-[#0B1F3A] text-white'
                      : 'bg-white text-[#0B1F3A]/80 border border-[#0B1F3A]/10 hover:border-[#C6A477]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-[#0B1F3A]/8 flex flex-col justify-between group"
              >
                <div>
                  <Link
                    to={`/blog/${post.id}`}
                    className="block aspect-[4/3] overflow-hidden bg-[#0B1F3A]"
                  >
                    <SafeImage
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>

                  <div className="p-7">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#16202E]/60 mb-3">
                      <span className="text-[#C6A477] font-medium">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="font-serif text-2xl font-medium text-[#0B1F3A] mb-3 leading-snug">
                      <Link to={`/blog/${post.id}`} className="hover:text-[#C6A477] transition-colors">
                        {post.title}
                      </Link>
                    </h3>

                    <p className="text-sm text-[#16202E]/75 font-light leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-7 pb-7 pt-4 border-t border-[#0B1F3A]/8">
                  <Link
                    to={`/blog/${post.id}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B1F3A] hover:text-[#C6A477] transition-colors"
                  >
                    <span>READ MORE</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
