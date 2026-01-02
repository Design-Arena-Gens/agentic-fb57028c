import { LinkedInPost } from "@/data/content";

interface PostCardProps {
  post: LinkedInPost;
  index?: number;
}

export function PostCard({ post, index }: PostCardProps) {
  return (
    <article className="rounded-2xl border border-axeclusive-steel/30 bg-white/80 p-6 shadow-sm backdrop-blur-xl transition hover:shadow-md">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {typeof index === "number" ? (
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-axeclusive-tangerine/15 text-sm font-semibold text-axeclusive-tangerine">
              {index + 1}
            </span>
          ) : null}
          <h3 className="text-lg font-semibold text-axeclusive-charcoal">
            {post.title}
          </h3>
        </div>
        <div className="flex flex-wrap gap-2 text-xs uppercase text-axeclusive-steel">
          <span>
            {post.bestPostingDay} · {post.bestPostingTime}
          </span>
          <span className="hidden sm:block">|</span>
          <span>{post.recommendedFormat.replace("-", " ")}</span>
        </div>
      </header>
      <div className="mt-4 space-y-4">
        <p className="text-sm leading-relaxed text-axeclusive-charcoal/90">
          {post.caption}
        </p>
        <div className="rounded-xl bg-axeclusive-charcoal/5 p-4 text-sm">
          <p className="font-medium text-axeclusive-charcoal">Image / video idea</p>
          <p className="mt-1 text-axeclusive-steel">{post.imageIdea}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="rounded-full bg-axeclusive-tangerine/10 px-3 py-1 font-medium text-axeclusive-tangerine">
            {post.callToAction}
          </span>
          <div className="flex flex-wrap gap-2 text-xs text-axeclusive-steel">
            {post.hashtags.map((tag) => (
              <span key={tag}>#{tag.replace("#", "")}</span>
            ))}
          </div>
        </div>
      </div>
      <footer className="mt-4 flex flex-wrap gap-2">
        {post.focus.map((item) => (
          <span
            key={item}
            className="rounded-full border border-axeclusive-steel/20 px-3 py-1 text-xs uppercase tracking-wide text-axeclusive-steel"
          >
            {item.replace(/_/g, " ")}
          </span>
        ))}
      </footer>
    </article>
  );
}

