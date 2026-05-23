"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Camera,
  Clapperboard,
  Compass,
  Crown,
  Flame,
  LayoutDashboard,
  Laptop,
  MessageCircleHeart,
  PlayCircle,
  Sparkles,
  TrendingUp,
  Users,
  Video,
  Wallet,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

const floatingCards = [
  { label: "Reels Performance", value: "+221%", icon: TrendingUp, className: "top-22 left-2 md:left-12" },
  { label: "Client Inquiry", value: "₹30k Project", icon: Laptop, className: "right-1 top-40 md:right-20" },
  { label: "Editing Timeline", value: "Pro Workflow", icon: Clapperboard, className: "bottom-20 left-3 md:left-24" },
  { label: "Creator DM", value: "Brand Deal", icon: MessageCircleHeart, className: "bottom-12 right-2 md:right-14" },
];

const features = [
  { title: "Learn Editing", copy: "Master cinematic cuts, pacing, and hooks that hold attention.", icon: Video },
  { title: "Freelancing", copy: "Land high-ticket clients and structure retainers with confidence.", icon: Wallet },
  { title: "Storytelling", copy: "Build scripts that make people feel, save, and share instantly.", icon: Sparkles },
  { title: "Content Strategy", copy: "Create repeatable systems for Instagram, YouTube, and short-form.", icon: LayoutDashboard },
  { title: "Monetization", copy: "Convert audience trust into offers, services, and recurring income.", icon: TrendingUp },
  { title: "Networking", copy: "Get inside rooms where creators collaborate and opportunities grow.", icon: Users },
];

const plans = [
  {
    name: "Starter",
    price: "₹4,999",
    description: "For beginners starting their creator journey.",
    features: ["4-week foundation sprint", "Editing basics", "Weekly Q&A"],
    cta: "Start Building",
  },
  {
    name: "Pro",
    price: "₹9,999",
    description: "Best for students serious about earning online.",
    features: ["8-week cohort", "Freelancing scripts", "Live feedback", "Private community"],
    cta: "Join Pro Cohort",
    popular: true,
  },
  {
    name: "Elite",
    price: "₹19,999",
    description: "High-accountability mentorship for rapid growth.",
    features: ["1:1 strategy reviews", "Personal branding roadmap", "Portfolio teardown", "Priority support"],
    cta: "Apply for Elite",
  },
];

const stories = [
  {
    name: "Aarav",
    result: "₹50k/month",
    text: "From confused student to running a steady editing income within 90 days.",
  },
  {
    name: "Niharika",
    result: "3 brand retainers",
    text: "Built a storytelling portfolio, got her first inbound client in week 5.",
  },
  {
    name: "Karthik",
    result: "120k followers",
    text: "Transformed random posting into a creator system that compounds weekly.",
  },
];

const faqs = [
  {
    q: "How long is the cohort?",
    a: "The Pro cohort runs for 8 weeks with recorded replays so you can keep learning at your own pace.",
  },
  {
    q: "Is this beginner friendly?",
    a: "Yes. We start from fundamentals and move to advanced strategies with step-by-step implementation.",
  },
  {
    q: "Will I get placement support?",
    a: "You get portfolio guidance, outreach templates, and client acquisition systems used by our students.",
  },
  {
    q: "Do I get lifetime access?",
    a: "You keep access to recordings and core resources after the cohort ends.",
  },
  {
    q: "Is there a refund policy?",
    a: "Yes, we offer a transparent refund window based on participation and module completion.",
  },
];

function Counter({ value, suffix = "+" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 900;
    let start: number | null = null;
    let frame = 0;

    const tick = (timestamp: number) => {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const next = Math.floor(progress * value);
      if (next !== frame) {
        frame = next;
        setCount(next);
      }
      if (progress < 1) window.requestAnimationFrame(tick);
    };

    window.requestAnimationFrame(tick);
  }, [value]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function LandingPage() {
  const logos = useMemo(
    () => ["YouTube Creators", "Meta Reels", "Canva", "Adobe", "Notion", "Razorpay", "Creator Clubs"],
    []
  );

  return (
    <div className="relative overflow-x-clip bg-[#050507] text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_25%_20%,rgba(56,189,248,.18),transparent_28%),radial-gradient(circle_at_75%_30%,rgba(217,70,239,.14),transparent_30%),radial-gradient(circle_at_50%_90%,rgba(14,165,233,.12),transparent_35%)]" />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/45 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2 text-base font-semibold">
            <div className="rounded-full bg-cyan-400/20 p-1.5 text-cyan-300">
              <Flame className="size-4" />
            </div>
            Creator Launchpad
          </div>
          <Button size="default" className="h-10">Join the Cohort</Button>
        </nav>
      </header>

      <main>
        <section className="relative mx-auto flex min-h-[92vh] w-full max-w-6xl flex-col justify-center px-4 py-20 sm:px-6">
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mb-5 w-fit rounded-full border border-cyan-300/35 bg-cyan-300/10 px-4 py-1 text-sm text-cyan-200"
          >
            Average students are building extraordinary careers online.
          </motion.p>
          <motion.h1
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="max-w-4xl text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl"
          >
            Turn Your Creativity Into Income.
          </motion.h1>
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-6 max-w-2xl text-base text-zinc-300 sm:text-xl"
          >
            Stop scrolling. Start creating. Build editing, storytelling, and freelancing skills that turn your talent into real monthly revenue.
          </motion.p>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Button size="lg">Join the Cohort</Button>
            <Button size="lg" variant="secondary">
              <PlayCircle className="size-4" /> Watch Success Stories
            </Button>
          </motion.div>

          <div className="pointer-events-none absolute inset-x-0 bottom-8 mt-8 flex gap-3 overflow-visible">
            {floatingCards.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35 + index * 0.08 }}
                  className={`absolute hidden rounded-2xl border border-white/15 bg-white/8 px-4 py-3 shadow-[0_0_26px_rgba(59,130,246,.2)] backdrop-blur-xl md:block ${item.className}`}
                >
                  <p className="flex items-center gap-2 text-xs text-zinc-300">
                    <Icon className="size-3.5 text-cyan-300" />
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold">{item.value}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8">
            <p className="text-center text-lg font-semibold">Trusted by <Counter value={10000} /> students</p>
            <div className="marquee mt-6">
              <div className="marquee-track">
                {[...logos, ...logos].map((logo, i) => (
                  <span key={`${logo}-${i}`} className="mx-6 text-sm text-zinc-300">
                    {logo}
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-6 text-center text-zinc-300">“Your skills can become income. The internet rewards creators.”</p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-3xl font-bold sm:text-5xl"
          >
            Why this cohort works
          </motion.h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.article
                  key={feature.title}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-300/40 hover:shadow-[0_0_35px_rgba(56,189,248,.2)]"
                >
                  <Icon className="size-5 text-cyan-300" />
                  <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm text-zinc-300">{feature.copy}</p>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-bold sm:text-5xl">Choose your growth path</h2>
          <p className="mt-4 max-w-xl text-zinc-300">Stop consuming. Start building. Pick the plan that matches your commitment level.</p>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`rounded-2xl border p-6 backdrop-blur-xl transition hover:-translate-y-1 ${plan.popular ? "border-cyan-300/60 bg-cyan-500/10 shadow-[0_0_38px_rgba(56,189,248,.26)]" : "border-white/10 bg-white/[0.04]"}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  {plan.popular ? <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-xs text-cyan-200">Most Popular</span> : null}
                </div>
                <p className="mt-5 text-3xl font-bold">{plan.price}</p>
                <p className="mt-2 text-sm text-zinc-300">{plan.description}</p>
                <ul className="mt-5 space-y-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-zinc-200">
                      <BadgeCheck className="size-4 text-cyan-300" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="mt-6 w-full">{plan.cta}</Button>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-bold sm:text-5xl">Success stories from real students</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {stories.map((story, index) => (
              <motion.article
                key={story.name}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ delay: index * 0.08 }}
                className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.03] p-6 backdrop-blur-xl"
              >
                <div className="mb-4 h-36 rounded-xl bg-[radial-gradient(circle_at_top,rgba(56,189,248,.4),rgba(12,10,9,.1)_55%)]" />
                <p className="text-sm text-zinc-300">Before → After</p>
                <p className="mt-1 text-xl font-semibold text-cyan-200">{story.result}</p>
                <p className="mt-4 text-sm text-zinc-200">{story.text}</p>
                <p className="mt-5 flex items-center gap-2 text-sm font-semibold">
                  <Compass className="size-4 text-fuchsia-300" />
                  {story.name}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid gap-4 md:grid-cols-5">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:col-span-3">
              <h2 className="text-3xl font-bold">Build with a creator community</h2>
              <p className="mt-4 text-zinc-300">
                Weekly live classes, Discord accountability, challenge sprints, and mentorship rooms engineered for momentum.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {["Live classes", "Mentorship", "Challenge streaks", "Networking calls"].map((item) => (
                  <p key={item} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
                    {item}
                  </p>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-cyan-400/35 bg-cyan-500/10 p-6 md:col-span-2">
              <p className="text-sm text-cyan-100">Retention mode</p>
              <h3 className="mt-2 text-2xl font-bold">Stay consistent every week</h3>
              <p className="mt-4 text-sm text-zinc-200">We use creator psychology, peer accountability, and scoreboards so you never lose momentum.</p>
              <div className="mt-8 flex items-center gap-3 text-sm text-zinc-200">
                <Camera className="size-4 text-cyan-300" />
                Re-watch sessions anytime
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-bold sm:text-5xl">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] px-6">
            {faqs.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <div className="rounded-3xl border border-white/15 bg-gradient-to-r from-cyan-500/25 via-blue-500/20 to-fuchsia-500/20 p-10 text-center shadow-[0_0_50px_rgba(59,130,246,.22)]">
            <h2 className="text-3xl font-bold sm:text-5xl">Your Future Changes When You Start Creating</h2>
            <p className="mx-auto mt-4 max-w-2xl text-zinc-200">Stop consuming. Start building. The next version of your life is one decision away.</p>
            <Button size="lg" className="mt-8">
              Join the Cohort <ArrowRight className="size-4" />
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-zinc-400 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} Creator Launchpad. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a className="transition hover:text-white" href="#">YouTube</a>
            <a className="transition hover:text-white" href="#">Instagram</a>
            <a className="transition hover:text-white" href="#">Discord</a>
            <a className="transition hover:text-white" href="#">Policies</a>
            <Crown className="size-4 text-cyan-300" />
          </div>
        </div>
      </footer>
    </div>
  );
}
