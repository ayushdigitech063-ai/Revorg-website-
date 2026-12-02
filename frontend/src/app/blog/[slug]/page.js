import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import { blogService } from "@/services/blogService";
import BlogVideoPlayer from "@/components/blog/BlogVideoPlayer";
import { Clock, Calendar, ArrowLeft, Share2, Tag, BookOpen, CheckCircle2 } from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const blog = await blogService.getBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Article Not Found | REVORG",
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://revorg-website.vercel.app";

  return {
    title: `${blog.title} | REVORG Blog`,
    description: blog.excerpt || "Read expert corporate gifting perspectives and welcome kit strategies on REVORG.",
    alternates: {
      canonical: `/blog/${blog.slug}`,
    },
    openGraph: {
      type: "article",
      title: blog.title,
      description: blog.excerpt,
      url: `${siteUrl}/blog/${blog.slug}`,
      images: [
        {
          url: blog.coverImage || "/images/og-revorg.png",
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
      publishedTime: blog.createdAt,
      authors: [blog.author?.name || "REVORG Team"],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.excerpt,
      images: [blog.coverImage || "/images/og-revorg.png"],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const blog = await blogService.getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://revorg-website.vercel.app";

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": blog.title,
    "description": blog.excerpt,
    "image": [blog.coverImage?.startsWith("http") ? blog.coverImage : `${siteUrl}${blog.coverImage}`],
    "datePublished": blog.createdAt,
    "dateModified": blog.updatedAt || blog.createdAt,
    "author": {
      "@type": "Organization",
      "name": blog.author?.name || "REVORG Editorial Team",
      "url": siteUrl,
    },
    "publisher": {
      "@type": "Organization",
      "name": "REVORG",
      "logo": {
        "@type": "ImageObject",
        "url": `${siteUrl}/logos/revorg-logo-dark.png`,
      },
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${blog.slug}`,
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf6ee] text-[#17251b] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <TopBar />
      <Navbar />

      <main className="grow py-12 lg:py-16">
        <Container className="max-w-4xl mx-auto">
          {/* Back link */}
          <div className="mb-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0b351e] hover:text-[#145a32] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all articles</span>
            </Link>
          </div>

          {/* Article Header Card */}
          <header className="mb-8 bg-white p-6 sm:p-10 rounded-3xl border border-[#e4ddcf] shadow-xs">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="text-[11px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full bg-[#0b351e] text-white">
                {blog.category || "Corporate Gifting"}
              </span>
              <span className="text-xs text-[#77766d] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {blog.readTime || "4 min read"}
              </span>
              <span className="text-[#77766d]">•</span>
              <span className="text-xs text-[#77766d] flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />{" "}
                {blog.createdAt
                  ? new Date(blog.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })
                  : "Recent"}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif text-[#0b351e] leading-tight mb-4 tracking-tight">
              {blog.title}
            </h1>

            <p className="text-sm sm:text-base text-[#77766d] leading-relaxed font-sans border-l-3 border-[#c5b99f] pl-4 italic">
              {blog.excerpt}
            </p>

            {/* Author Byline */}
            <div className="flex items-center justify-between pt-6 mt-6 border-t border-[#f0eadf]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0b351e]/10 text-[#0b351e] flex items-center justify-center font-bold text-sm">
                  R
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#17251b]">{blog.author?.name || "REVORG Editorial"}</h4>
                  <p className="text-[11px] text-[#77766d]">{blog.author?.role || "Gifting Specialists"}</p>
                </div>
              </div>
            </div>
          </header>

          {/* Featured Hero Image */}
          <div className="relative aspect-16/9 w-full rounded-3xl overflow-hidden mb-10 shadow-lg border border-[#e4ddcf]">
            <Image
              src={blog.coverImage || "/images/hero/hero-banner-main.jpg"}
              alt={blog.title}
              title={blog.title}
              fill
              priority
              className="object-cover"
              unoptimized={(blog.coverImage || "").startsWith("http")}
            />
          </div>

          {/* Fast Lazy-Loaded Blog Video Section (if videoUrl is present) */}
          <BlogVideoPlayer
            videoUrl={blog.videoUrl}
            coverImage={blog.coverImage}
            title={blog.title}
          />

          {/* Rich HTML Content rendered from React Quill */}
          <article className="bg-white p-6 sm:p-12 rounded-3xl border border-[#e4ddcf] shadow-xs">
            <div
              className="prose prose-stone prose-headings:font-serif prose-headings:text-[#0b351e] prose-a:text-[#0b351e] prose-blockquote:border-[#c5b99f] max-w-none text-[#17251b] leading-relaxed text-sm sm:text-base space-y-4"
              dangerouslySetInnerHTML={{ __html: blog.content || "" }}
            />

            {/* Tags section */}
            {blog.tags && blog.tags.length > 0 && (
              <div className="pt-8 mt-8 border-t border-[#f0eadf] flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-[#17251b] flex items-center gap-1.5 mr-2">
                  <Tag className="w-3.5 h-3.5 text-[#0b351e]" /> Tags:
                </span>
                {blog.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-[#faf6ee] text-[#0b351e] border border-[#e4ddcf] px-3 py-1 rounded-full font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </article>

          {/* CTA Banner at bottom */}
          <div className="mt-12 bg-[#0b351e] text-white p-8 sm:p-10 rounded-3xl text-center relative overflow-hidden shadow-xl">
            <div className="relative z-10 max-w-xl mx-auto space-y-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c5b99f]">
                BESPOKE CORPORATE GIFTING
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif text-white">
                Planning Custom Hampers for Your Team?
              </h3>
              <p className="text-xs sm:text-sm text-white/80">
                Get digital mockups with your company logo and tiered bulk pricing within 4 hours.
              </p>
              <div className="pt-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#c5b99f] text-[#0b351e] text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors"
                >
                  <span>Request Custom Quote</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
