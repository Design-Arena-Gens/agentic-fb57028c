import { CalendarEntry, posts } from "@/data/content";

interface CalendarBoardProps {
  calendar: CalendarEntry[];
}

export function CalendarBoard({ calendar }: CalendarBoardProps) {
  const postsById = Object.fromEntries(posts.map((post) => [post.id, post]));

  return (
    <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {calendar.map((entry) => {
        const post = postsById[entry.postId];
        return (
          <div
            key={`${entry.week}-${entry.day}`}
            className="rounded-2xl border border-axeclusive-steel/25 bg-white/70 p-4 shadow-sm"
          >
            <div className="flex items-center justify-between text-xs uppercase tracking-wide text-axeclusive-steel">
              <span>Week {entry.week}</span>
              <span>
                {entry.day} · {entry.dateLabel}
              </span>
            </div>
            <h4 className="mt-3 text-base font-semibold text-axeclusive-charcoal">
              {post?.title ?? "Scheduled activation"}
            </h4>
            <p className="mt-2 text-sm text-axeclusive-charcoal/90">
              {entry.focusSummary}
            </p>
            <p className="mt-2 text-sm text-axeclusive-steel">
              Objective: {entry.objective}
            </p>
            {post ? (
              <div className="mt-4 rounded-xl bg-axeclusive-charcoal/5 p-3 text-xs text-axeclusive-steel">
                <p>
                  Best time: {post.bestPostingDay} at {post.bestPostingTime}
                </p>
                <p>Format: {post.recommendedFormat.replace("-", " ")}</p>
              </div>
            ) : null}
          </div>
        );
      })}
    </section>
  );
}

