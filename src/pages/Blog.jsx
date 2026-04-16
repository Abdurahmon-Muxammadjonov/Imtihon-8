import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { getBlogPosts } from '../service/blog.service'
import '../styles.responsive/Blog.css'

const POSTS_PER_PAGE = 1

const ShareIcon = ({ kind }) => {
  if (kind === 'facebook') {
    return <span className="text-[15px] font-medium">f</span>
  }

  if (kind === 'x') {
    return <span className="text-[14px] font-medium">X</span>
  }

  if (kind === 'pinterest') {
    return <span className="text-[14px] font-medium">◎</span>
  }

  return <span className="text-[14px] font-medium">in</span>
}

const BlogSkeleton = () => (
  <main className="blog-page bg-white pb-20">
    <section className="bg-red-500 py-8 text-white">
      <div className="mx-auto flex max-w-300 items-center justify-between px-4 lg:px-8">
        <div className="h-4 w-24 animate-pulse rounded-full bg-white/30" />
        <div className="h-4 w-28 animate-pulse rounded-full bg-white/30" />
      </div>
    </section>

    <section className="blog-page__content mx-auto max-w-300 px-4 py-12 lg:px-8">
      <div className="blog-page__article mx-auto max-w-230 animate-pulse">
        <div className="h-110 rounded-sm bg-[#f2f2f2]" />
        <div className="mt-6 h-4 w-60 rounded-full bg-[#f0f0f0]" />
        <div className="mt-5 h-10 w-96 rounded-full bg-[#f0f0f0]" />
        <div className="mt-4 h-4 w-full rounded-full bg-[#f5f5f5]" />
        <div className="mt-3 h-4 w-full rounded-full bg-[#f5f5f5]" />
        <div className="mt-3 h-4 w-5/6 rounded-full bg-[#f5f5f5]" />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="h-60 rounded-sm bg-[#f2f2f2]" />
          <div className="h-60 rounded-sm bg-[#f2f2f2]" />
        </div>
      </div>
    </section>
  </main>
)

const Blog = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)

  useEffect(() => {
    let isMounted = true

    const loadPosts = async () => {
      try {
        const data = await getBlogPosts(9)
        if (isMounted) {
          setPosts(data)
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadPosts()

    return () => {
      isMounted = false
    }
  }, [])

  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE))

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages)
    }
  }, [page, totalPages])

  const currentPost = useMemo(() => {
    return posts[(page - 1) * POSTS_PER_PAGE] || null
  }, [page, posts])

  const pageNumbers = useMemo(() => {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }, [totalPages])

  if (loading) {
    return <BlogSkeleton />
  }

  if (!currentPost) {
    return (
      <main className="blog-page bg-white pb-20">
        <section className="bg-red-500 py-8 text-white">
          <div className="mx-auto flex max-w-300 items-center justify-between px-4 lg:px-8">
            <p className="text-sm font-medium">Blog Details</p>
            <div className="text-sm text-white/90">Home - Blog Details</div>
          </div>
        </section>

        <section className="mx-auto max-w-300 px-4 py-20 lg:px-8">
          <div className="rounded-3xl border border-[#ececec] bg-white p-10 text-center text-[#888] shadow-sm">
            No blog posts found.
          </div>
        </section>
      </main>
    )
  }

  const articleParagraphs = currentPost.body
    .split('. ')
    .map((item) => item.trim())
    .filter(Boolean)

  const firstParagraph = articleParagraphs.slice(0, 2).join('. ') + '.'
  const secondParagraph = articleParagraphs.slice(2, 4).join('. ') || firstParagraph

  return (
    <main className="blog-page bg-white pb-20">
      <section className="bg-red-500 py-8 text-white">
        <div className="mx-auto flex max-w-300 items-center justify-between px-4 lg:px-8">
          <p className="text-sm font-medium">Blog Details</p>
          <div className="text-sm text-white/90">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">-</span>
            <span>Blog Details</span>
          </div>
        </div>
      </section>

      <section className="blog-page__content mx-auto max-w-300 px-4 py-10 lg:px-8 lg:py-12">
        <article className="blog-page__article mx-auto max-w-230">
          <div className="overflow-hidden rounded-sm bg-[#f4f4f4]">
            <img
              src={currentPost.heroImage}
              alt={currentPost.title}
              className="h-110 w-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2 text-[12px] text-[#8a8a8a]">
            <span className="font-semibold text-[#ef6a6a]">By {currentPost.authorName}</span>
            <span>/</span>
            <span>{String(currentPost.commentsCount).padStart(2, '0')} Comment</span>
            <span>/</span>
            <span>Date - {currentPost.date}</span>
          </div>

          <h1 className="mt-3 text-[34px] font-bold leading-tight text-[#202020]">
            {currentPost.title}
          </h1>

          <p className="mt-4 text-[14px] leading-7 text-[#8b8b8b]">{firstParagraph}</p>
          <p className="mt-5 text-[14px] leading-7 text-[#8b8b8b]">{secondParagraph}</p>

          <div className="blog-page__gallery mt-8 grid gap-6 md:grid-cols-2">
            {currentPost.galleryImages.map((image, index) => (
              <div key={`${image}-${index}`}>
                <div className="overflow-hidden rounded-sm bg-[#f4f4f4]">
                  <img src={image} alt={currentPost.title} className="h-61 w-full object-cover" loading="lazy" />
                </div>
                <div className="mt-3 flex items-start gap-2 text-[13px] font-medium text-[#3d3d3d]">
                  <span className="mt-1.5 inline-block h-2.5 w-2.5 rounded-full bg-[#f05c52]" />
                  <p>{currentPost.galleryCaptions[index]}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-md border border-[#f0f0f0] bg-[#fffaf9] px-6 py-5">
            <p className="text-[14px] leading-7 text-[#868686]">
              {currentPost.body} Placeat repellat earum architecto odit soluta quae odio distinctio quae numquam? Quaerat nulla blanditiis possimus quo, totam doloribus, est aliquam delectus pariatur voluptatem cum iste exercitationem rem.
            </p>
            <p className="mt-4 text-[22px] font-bold text-[#ef6a6a]">{currentPost.authorName}</p>
          </div>

          <p className="mt-7 text-[14px] leading-7 text-[#8b8b8b]">
            {currentPost.body} Asperiores officiis magni explicabo fuga reiciendis architecto iure excepturi blanditiis molestias, assumenda vero fugiat hic exercitationem, necessitatibus itaque et id ratione accusantium voluptatum optio rerum culpa expedita.
          </p>

          <div className="mt-8 flex flex-col gap-4 border-t border-[#f0f0f0] pt-5 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2 text-[12px] text-[#9b9b9b]">
              {currentPost.tags?.map((tag) => (
                <span key={tag} className="rounded-md border border-[#efefef] px-3 py-1.5 capitalize">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 text-[#5b5b5b]">
              {['facebook', 'x', 'pinterest', 'linkedin'].map((item) => (
                <button key={item} type="button" className="transition hover:text-[#ef6a6a]" aria-label={item}>
                  <ShareIcon kind={item} />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-[13px] text-[#8d8d8d]">
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={page === 1}
              className="rounded border border-[#ececec] px-4 py-1.5 transition hover:border-[#ef6a6a] hover:text-[#ef6a6a] disabled:opacity-50"
            >
              Previous
            </button>

            {pageNumbers.map((pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                onClick={() => setPage(pageNumber)}
                className={`h-8 min-w-8 rounded border px-2 transition ${
                  page === pageNumber
                    ? 'border-[#ef4b43] bg-[#ef4b43] text-white'
                    : 'border-[#ececec] bg-white text-[#8d8d8d] hover:border-[#ef6a6a] hover:text-[#ef6a6a]'
                }`}
              >
                {pageNumber}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
              disabled={page === totalPages}
              className="rounded border border-[#ececec] px-4 py-1.5 transition hover:border-[#ef6a6a] hover:text-[#ef6a6a] disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </article>
      </section>
    </main>
  )
}

export default Blog