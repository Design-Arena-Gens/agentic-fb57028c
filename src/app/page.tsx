import {
  calendar,
  carouselIdeas,
  educationalIdeas,
  inviteIdeas,
  posts,
  testimonialIdeas
} from "@/data/content";
import { CalendarBoard } from "@/components/CalendarBoard";
import { PostCard } from "@/components/PostCard";

export default function HomePage() {
  const testimonialPosts = posts.filter((post) =>
    post.focus.includes("testimonial")
  );
  const educationalPosts = posts.filter((post) =>
    post.focus.includes("educational")
  );
  const invitePosts = posts.filter((post) => post.focus.includes("invite"));

  return (
    <main className="space-y-12">
      <header className="rounded-3xl bg-gradient-to-br from-axeclusive-charcoal via-axeclusive-charcoal/90 to-black p-10 text-white shadow-xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-axeclusive-tangerine">
              Axeclusive · LinkedIn Agent
            </p>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
              30-Day LinkedIn Activation for Corporate Team Experiences
            </h1>
            <p className="max-w-3xl text-sm text-axeclusive-steel/70">
              Built for HR leaders, event planners, and team managers seeking
              hosted experiences that drive trust, stress relief, and lasting
              collaboration.
            </p>
          </div>
          <div className="space-y-2 rounded-2xl border border-white/20 bg-white/10 p-4 text-sm text-axeclusive-steel/60">
            <p>Deliverables locked in:</p>
            <ul className="space-y-1 text-white">
              <li>• 4-week / 30-day content calendar</li>
              <li>• 10 ready-to-post LinkedIn captions</li>
              <li>• Image & video direction per post</li>
              <li>• Carousel, testimonial & highlight concepts</li>
              <li>• 3 testimonials · 2 educational · 2 booking invites</li>
            </ul>
          </div>
        </div>
      </header>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-axeclusive-steel/20 bg-white/80 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-axeclusive-charcoal">
            Audience priorities
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-axeclusive-steel">
            <li>• Showcase team bonding, stress relief, and productivity boosts.</li>
            <li>• Provide proof points for HR, finance, and leadership sign-off.</li>
            <li>• Offer turnkey, low-admin corporate experiences.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-axeclusive-steel/20 bg-white/80 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-axeclusive-charcoal">
            Posting cadence
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-axeclusive-steel">
            <li>• 3 posts per week (Tue/Thu + weekend spotlight).</li>
            <li>• Optimal times between 8:30 AM — 5:00 PM based on LinkedIn benchmarks.</li>
            <li>• Weekend slots capture planners prepping ahead of Monday stand-ups.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-axeclusive-steel/20 bg-white/80 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-axeclusive-charcoal">
            Content mix
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-axeclusive-steel">
            <li>• 3 testimonials for credibility.</li>
            <li>• 2 educational POVs to position thought leadership.</li>
            <li>• 2 hard invites to drive bookings plus highlights & BTS.</li>
          </ul>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-axeclusive-charcoal">
            Weekly Content Calendar
          </h2>
          <p className="text-sm text-axeclusive-steel">
            Focused on Tue/Thu/Sat rhythm with strategic Monday & Sunday slots.
          </p>
        </div>
        <CalendarBoard calendar={calendar} />
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-axeclusive-charcoal">
          10 Ready-to-Post LinkedIn Captions
        </h2>
        <div className="grid gap-6">
          {posts.map((post, index) => (
            <PostCard key={post.id} post={post} index={index} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-axeclusive-steel/20 bg-white/85 p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-axeclusive-charcoal">
            Testimonial spotlights (3)
          </h3>
          <p className="mt-2 text-sm text-axeclusive-steel">
            Use these to reinforce corporate trust with peer proof from HR, finance, and operations leaders.
          </p>
          <ul className="mt-4 space-y-4 text-sm text-axeclusive-charcoal/90">
            {testimonialPosts.map((post) => (
              <li key={post.id} className="rounded-2xl bg-axeclusive-charcoal/5 p-4">
                <p className="font-medium">{post.title}</p>
                <p className="mt-2 text-axeclusive-steel">{post.caption}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-axeclusive-steel/20 bg-white/85 p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-axeclusive-charcoal">
            Educational POV posts (2)
          </h3>
          <p className="mt-2 text-sm text-axeclusive-steel">
            Anchor Axeclusive as a partner who understands strategy, inclusivity, and team performance metrics.
          </p>
          <ul className="mt-4 space-y-4 text-sm text-axeclusive-charcoal/90">
            {educationalPosts.map((post) => (
              <li key={post.id} className="rounded-2xl bg-axeclusive-charcoal/5 p-4">
                <p className="font-medium">{post.title}</p>
                <p className="mt-2 text-axeclusive-steel">{post.caption}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="space-y-6 rounded-3xl border border-axeclusive-steel/20 bg-white/85 p-6 shadow-sm">
        <h3 className="text-xl font-semibold text-axeclusive-charcoal">
          Direct booking invitations (2)
        </h3>
        <p className="text-sm text-axeclusive-steel">
          Structured to drive immediate outreach for Q3 resets and year-end celebrations.
        </p>
        <ul className="space-y-4 text-sm text-axeclusive-charcoal/90">
          {invitePosts.map((post) => (
            <li key={post.id} className="rounded-2xl bg-axeclusive-charcoal/5 p-4">
              <p className="font-medium">{post.title}</p>
              <p className="mt-2 text-axeclusive-steel">{post.caption}</p>
              <p className="mt-2 text-xs uppercase text-axeclusive-tangerine">
                CTA: {post.callToAction}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-axeclusive-charcoal">
          Carousel Concepts
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {carouselIdeas.map((idea) => (
            <div
              key={idea.id}
              className="rounded-2xl border border-axeclusive-steel/20 bg-white/80 p-5 shadow-sm"
            >
              <h4 className="text-lg font-semibold text-axeclusive-charcoal">
                {idea.title}
              </h4>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-axeclusive-steel">
                {idea.slides.map((slide, index) => (
                  <li key={`${idea.id}-slide-${index}`}>{slide}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-axeclusive-charcoal/90">
                Visual: {idea.imageIdea}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wide text-axeclusive-tangerine">
                CTA: {idea.callToAction}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-axeclusive-charcoal">
          Testimonial Production Notes
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {testimonialIdeas.map((idea) => (
            <div
              key={idea.id}
              className="rounded-2xl border border-axeclusive-steel/20 bg-white/80 p-5 shadow-sm"
            >
              <p className="text-sm font-semibold text-axeclusive-charcoal">
                {idea.attributedTo}, {idea.role} · {idea.company}
              </p>
              <p className="mt-3 text-sm text-axeclusive-charcoal/90">
                “{idea.quote}”
              </p>
              <p className="mt-3 text-xs text-axeclusive-steel">
                Visual: {idea.visualIdea}
              </p>
              <p className="mt-2 text-xs uppercase tracking-wide text-axeclusive-tangerine">
                Caption angle: {idea.caption}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-axeclusive-charcoal">
          Educational Angles & Booking Hooks
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {educationalIdeas.map((idea) => (
            <div
              key={idea.id}
              className="rounded-2xl border border-axeclusive-steel/20 bg-white/80 p-5 shadow-sm"
            >
              <h4 className="text-lg font-semibold text-axeclusive-charcoal">
                {idea.topic}
              </h4>
              <p className="mt-2 text-sm text-axeclusive-charcoal/90">
                {idea.keyInsight}
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-axeclusive-steel">
                {idea.supportingPoints.map((point, index) => (
                  <li key={`${idea.id}-point-${index}`}>{point}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm font-medium text-axeclusive-charcoal">
                Takeaway: {idea.takeaway}
              </p>
              <p className="mt-2 text-xs uppercase tracking-wide text-axeclusive-tangerine">
                Visual: {idea.visualIdea}
              </p>
            </div>
          ))}
          {inviteIdeas.map((idea) => (
            <div
              key={idea.id}
              className="rounded-2xl border border-axeclusive-steel/20 bg-white/80 p-5 shadow-sm"
            >
              <h4 className="text-lg font-semibold text-axeclusive-charcoal">
                {idea.hook}
              </h4>
              <p className="mt-2 text-sm text-axeclusive-charcoal/90">
                Offer: {idea.offer}
              </p>
              <p className="mt-1 text-sm text-axeclusive-steel">
                Urgency: {idea.urgency}
              </p>
              <p className="mt-3 text-xs uppercase tracking-wide text-axeclusive-tangerine">
                CTA: {idea.cta}
              </p>
              <p className="mt-2 text-xs text-axeclusive-steel">
                Visual: {idea.visualIdea}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

