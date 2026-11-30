import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import SafeImage from '../components/SafeImage.jsx';
import { BLOG_POSTS } from '../data/hotelData.js';

export default function BlogDetailsPage() {
  const { id } = useParams();
  const post = BLOG_POSTS.find((item) => item.id === id) || BLOG_POSTS[0];
  const relatedPosts = BLOG_POSTS.filter((item) => item.id !== post.id).slice(0, 2);

  return (
    <div className="bg-white text-[#16202E]">
      <PageBanner
        title={post.title}
        subtitle={`${post.category} · ${post.date} · ${post.readTime}`}
        image={post.image}
        breadcrumb={post.category}
      />

      <article className="py-16 lg:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="mb-8 pb-6 border-b border-[#0B1F3A]/10 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B1F3A]/75 hover:text-[#C6A477] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Stories</span>
            </Link>
            <span className="text-xs text-[#16202E]/60">By {post.author}</span>
          </div>

          <div className="space-y-6 text-base sm:text-lg text-[#16202E]/80 font-light leading-relaxed">
            <p className="font-serif text-2xl sm:text-3xl text-[#0B1F3A] leading-relaxed font-normal">
              {post.excerpt}
            </p>

            {post.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-14 p-8 sm:p-10 bg-[#F8F7F4] border border-[#0B1F3A]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#C6A477] font-semibold block mb-1">
                ARITEES GLOBAL CONCEPT · HOTEL &amp; EVENT CENTER
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#0B1F3A]">
                Reserve Your Room or Event Date
              </h3>
            </div>
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C6A477] hover:bg-[#A88454] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors whitespace-nowrap"
            >
              <span>BOOK NOW</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>

      <section className="py-16 bg-[#F8F7F4] border-t border-[#0B1F3A]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <h2 className="font-serif text-3xl font-medium text-[#0B1F3A] mb-8">
            More From Our Journal
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedPosts.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-[#0B1F3A]/8 grid grid-cols-1 sm:grid-cols-12 overflow-hidden"
              >
                <Link
                  to={`/blog/${item.id}`}
                  className="sm:col-span-5 aspect-[4/3] sm:aspect-auto overflow-hidden"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#16202E]/60 mb-2">
                      {item.category} · {item.date}
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-[#0B1F3A] mb-2">
                      <Link to={`/blog/${item.id}`} className="hover:text-[#C6A477] transition-colors">
                        {item.title}
                      </Link>
                    </h3>
                  </div>
                  <Link
                    to={`/blog/${item.id}`}
                    className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A477] hover:text-[#0B1F3A] mt-3 inline-block"
                  >
                    Read Article →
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
