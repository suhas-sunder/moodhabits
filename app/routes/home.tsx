import type { Route } from "./+types/home";
import { json } from "@remix-run/node";

/* =========================================================
   META
========================================================= */
export function meta({}: Route.MetaArgs) {
  const title = "MoodHabits | Gentle Mood Tracker, Reflection & Calm Routines";
  const description =
    "MoodHabits is a calm, judgment-free mood tracker and reflection space. Log emotions, connect them to daily habits, and discover gentle patterns that support your wellbeing.";
  const url = "https://moodhabits.com/";

  return [
    { title },
    { name: "description", content: description },
    {
      name: "keywords",
      content: [
        "mood tracker",
        "mood journal",
        "habit and mood tracking",
        "emotional awareness",
        "mindful reflection",
        "mental wellbeing",
        "gratitude journal",
        "sleep and mood",
        "stress reduction",
        "self care habits",
      ].join(", "),
    },
    { name: "robots", content: "index,follow,max-image-preview:large" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:image", content: `${url}og-image.jpg` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { rel: "canonical", href: url },
    { name: "theme-color", content: "#BFAAE3" }, // lavender primary
  ];
}

/* =========================================================
   LOADER
========================================================= */
export function loader() {
  return json({ nowISO: new Date().toISOString() });
}

/* =========================================================
   UI HELPERS
========================================================= */
const Card = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`rounded-2xl border border-violet-200/60 bg-white p-5 shadow-sm ${className}`}
  >
    {children}
  </div>
);

/* =========================================================
   PAGE
========================================================= */
export default function Home({ loaderData: { nowISO } }: Route.ComponentProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "MoodHabits",
        url: "https://moodhabits.com/",
        description:
          "A calm mood tracker and reflection space. Log feelings, connect them to habits, and view gentle insights for emotional wellbeing.",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://moodhabits.com/?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        name: "MoodHabits",
        url: "https://moodhabits.com/",
        logo: "https://moodhabits.com/logo.png",
        sameAs: [
          "https://www.youtube.com/@iLoveHabits",
          "https://www.instagram.com/ilovehabits/",
          "https://www.pinterest.com/ilovehabits/",
        ],
      },
      {
        "@type": "EducationalOccupationalProgram",
        name: "MoodHabits Emotional Awareness Program",
        description:
          "An educational initiative to help individuals build emotionally healthy routines through journaling, reflection, and gentle habit-building.",
        educationalCredentialAwarded: "Emotional Literacy Learning",
        provider: {
          "@type": "Organization",
          name: "MoodHabits",
          url: "https://moodhabits.com/",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is MoodHabits?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "MoodHabits is a calm, judgment-free mood tracker. It helps you log emotions, add short reflections, and connect daily habits to how you feel, so you can notice gentle patterns over time.",
            },
          },
          {
            "@type": "Question",
            name: "Is MoodHabits mental health advice?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. MoodHabits is an educational and self-reflection tool only. It does not provide medical or mental health advice and is not a replacement for professional care.",
            },
          },
          {
            "@type": "Question",
            name: "What makes MoodHabits different from typical trackers?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The design centers comfort over charts, soft palettes, reflection prompts, gentle visualizations, and privacy-first logging, so you feel supported, not judged.",
            },
          },
          {
            "@type": "Question",
            name: "Which habits can I connect to my mood?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can tag any habit: sleep routine, steps, hydration, journaling, focus sessions, outdoor time, social connection, or custom rituals that matter to you.",
            },
          },
          {
            "@type": "Question",
            name: "Does MoodHabits support journaling?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Each mood entry can include a short note, longer journal, or gratitude list, whatever feels helpful.",
            },
          },
          {
            "@type": "Question",
            name: "Is my data private?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Entries are stored securely and are never sold. Planned exports let you keep a local copy of your data.",
            },
          },
          {
            "@type": "Question",
            name: "Can I use MoodHabits offline?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A PWA with light offline capability is planned. Entries will sync when you reconnect.",
            },
          },
          {
            "@type": "Question",
            name: "Does it include reminders?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Optional gentle reminders, daily check-ins, evening reflections, or custom windows, can help build a steady rhythm.",
            },
          },
          {
            "@type": "Question",
            name: "Will there be insights or trends?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. MoodHabits shows simple, friendly insights, like how sleep or steps correlate with calmer days, without judgmental scoring.",
            },
          },
          {
            "@type": "Question",
            name: "Is MoodHabits free?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Core features are free. A future premium tier may add custom themes, deeper insights, and cross-device sync.",
            },
          },
        ],
      },
    ],
  } as const;

  return (
    <main className="bg-violet-50 text-zinc-800">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HEADER (reduced spacing) */}
      <header className="border-b border-violet-100 bg-white/70 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-3 text-center text-sm text-violet-700">
          💜 Updated {new Date(nowISO).toLocaleDateString()} • MoodHabits.com ,
          Reflect, Feel, Grow
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 py-10 space-y-6 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-violet-900 leading-tight">
          Track Your Emotions with Gentle Awareness
        </h1>
        <p className="mx-auto max-w-3xl text-lg md:text-xl text-zinc-700 leading-relaxed">
          <strong>MoodHabits</strong> is a calm mood tracker and reflection
          space. Log how you feel, add a few words, and connect emotions to
          daily habits, like sleep, movement, hydration, and focus. No pressure,
          no judgment, just a kinder way to notice patterns.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="#features"
            className="rounded-lg border border-violet-300 bg-white px-4 py-2 text-violet-900 shadow-sm hover:bg-violet-100 transition"
          >
            Explore Features
          </a>
          <a
            href="#how-it-works"
            className="rounded-lg border border-violet-300 bg-white px-4 py-2 text-violet-900 shadow-sm hover:bg-violet-100 transition"
          >
            How It Works
          </a>
          <a
            href="#faq"
            className="rounded-lg border border-violet-300 bg-white px-4 py-2 text-violet-900 shadow-sm hover:bg-violet-100 transition"
          >
            Read the FAQ
          </a>
        </div>
      </section>

      {/* VALUE STRIP */}
      <section className="mx-auto max-w-7xl px-4 pb-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <p className="text-sm">
              💬{" "}
              <span className="font-semibold text-violet-900">
                Gentle journaling
              </span>{" "}
              with short prompts, no pressure to write a lot.
            </p>
          </Card>
          <Card>
            <p className="text-sm">
              🎨{" "}
              <span className="font-semibold text-violet-900">
                Soft visuals
              </span>{" "}
              , color gradients, not harsh charts.
            </p>
          </Card>
          <Card>
            <p className="text-sm">
              🔒{" "}
              <span className="font-semibold text-violet-900">
                Privacy-first
              </span>{" "}
              by design. Your reflections are yours.
            </p>
          </Card>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="mx-auto max-w-7xl px-4 py-8 space-y-6 leading-relaxed text-zinc-700"
      >
        <h2 className="text-2xl font-bold text-violet-900">
          Features that Feel Supportive
        </h2>
        <div className="grid gap-6 lg:grid-cols-3">
          <Card>
            <h3 className="text-lg font-semibold text-violet-900">
              Mood + Note
            </h3>
            <p className="text-sm">
              Log your emotion with a gentle scale and add a short thought,
              gratitude, or memory. A few words are enough.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-violet-900">
              Habit Tags
            </h3>
            <p className="text-sm">
              Attach habits, sleep, steps, water, journaling, sunlight, social
              time, so you can see subtle connections over weeks.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-violet-900">
              Soft Insights
            </h3>
            <p className="text-sm">
              View friendly trends (no judgmental scoring). Discover which
              routines gently support calmer days.
            </p>
          </Card>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="mx-auto max-w-7xl px-4 py-8 space-y-6 leading-relaxed text-zinc-700"
      >
        <h2 className="text-2xl font-bold text-violet-900">
          How MoodHabits Works
        </h2>
        <ol className="list-decimal list-inside space-y-2 text-sm">
          <li>
            <span className="font-medium text-violet-900">
              Check in once a day.
            </span>{" "}
            Pick a mood, add a few words, optionally tag habits (sleep, steps,
            etc.).
          </li>
          <li>
            <span className="font-medium text-violet-900">
              Gentle reminders.
            </span>{" "}
            Opt into soft prompts at your preferred times, morning intention or
            evening reflection.
          </li>
          <li>
            <span className="font-medium text-violet-900">
              See simple patterns.
            </span>{" "}
            Over time you’ll notice what supports you, earlier bedtime, more
            water, a walk in the afternoon, or five minutes of journaling.
          </li>
          <li>
            <span className="font-medium text-violet-900">Keep it kind.</span>{" "}
            No streak anxiety. No red alarms. Progress is a practice, not a
            race.
          </li>
        </ol>
      </section>

      {/* LONG SEO SECTION (approx. 1000+ words condensed but rich) */}
      <section
        id="guide"
        className="mx-auto max-w-7xl px-4 py-8 space-y-6 leading-relaxed text-zinc-700"
      >
        <h2 className="text-2xl font-bold text-violet-900">
          A Kinder Way to Track Mood and Build Habits
        </h2>
        <p>
          Most mood trackers feel clinical: hard graphs, red warnings, and
          strict scoring. <strong>MoodHabits</strong> was designed to be
          different. It’s a gentle reflection space that lets you name how you
          feel, note what helped, and move on with your day, supported, not
          judged. The goal isn’t perfect logs; it’s compassionate awareness.
          With small, consistent check-ins, you begin to recognize patterns: “I
          feel steadier after a short walk,” “Late screens make mornings
          heavier,” or “Journaling eases my afternoons.” These are small truths
          you already sense, MoodHabits simply helps you see them clearly and
          kindly.
        </p>
        <p>
          Every check-in creates a soft color in your emotional landscape. As
          the weeks unfold, colors blend into a living diary, subtle, personal,
          and human. There’s room for ups and downs. There’s room for you.
        </p>
        <h3 className="text-xl font-semibold text-violet-900">
          What You Can Track
        </h3>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li>
            <span className="font-medium text-violet-900">Mood:</span> a gentle
            scale with descriptive words (calm, tender, heavy, scattered,
            hopeful).
          </li>
          <li>
            <span className="font-medium text-violet-900">Notes:</span> a
            sentence, a memory, a gratitude line, enough to capture context.
          </li>
          <li>
            <span className="font-medium text-violet-900">Habits:</span> sleep,
            hydration, movement, sunlight, journaling, breaks, social time, and
            any custom rituals you care about.
          </li>
        </ul>
        <p>
          Over time, insights stay warm and human. Instead of punishing charts,
          you’ll see gentle relationships. Maybe evenings are softer after a
          short walk. Maybe weekends crave more quiet. Maybe you feel steadier
          when you sleep by 11. These patterns become helpful guides, not rules.
        </p>
        <h3 className="text-xl font-semibold text-violet-900">
          A Privacy-First Approach
        </h3>
        <p>
          Your reflections are deeply personal. MoodHabits treats them that way:
          private by default, export planned, and no third-party trackers. You
          can journal honestly without worrying about where your data goes.
        </p>
        <h3 className="text-xl font-semibold text-violet-900">
          Made to Be Gentle
        </h3>
        <p>
          The interface uses soft lavender and rose tones to evoke calm. Shadows
          are light, corners are rounded, and spacing is cozy but not sparse.
          This is a place to exhale, not a dashboard to perform for. Progress is
          your own story told in colors and small notes.
        </p>
        <p className="text-sm text-zinc-600">
          <em>
            Educational note: MoodHabits is not medical or mental health advice.
            It is a reflective journaling tool. If you’re struggling, consider
            speaking with a licensed professional or reaching out to local
            support resources.
          </em>
        </p>
      </section>

      {/* ====================== SEO-RICH SECTION ====================== */}
      <section
        id="mood-awareness"
        className="mx-auto max-w-7xl px-4 py-8 space-y-6 leading-relaxed text-zinc-700"
      >
        <h2 className="text-2xl font-bold text-violet-900">
          Build Emotional Awareness Through Reflection
        </h2>
        <p>
          <strong>MoodHabits</strong> helps you understand how your emotions
          shift throughout daily life by combining mood journaling, reflection
          prompts, and habit connection. Instead of relying on charts or
          statistics, the system uses calm visualizations and soft feedback
          loops that guide you toward mindfulness. By logging how you feel and
          what you do, you gradually learn what supports emotional stability and
          what drains it. This awareness leads to healthier routines, improved
          self-regulation, and deeper clarity.
        </p>
        <p>
          Most people underestimate how much daily behaviors, sleep, meals,
          focus, social time, shape emotional rhythm. <strong>MoodHabits</strong>{" "}
          bridges that gap by showing subtle relationships between habits and
          mood balance. You might notice that journaling or morning sunlight
          correlates with calm, while late screens or skipped meals create
          stress. These gentle patterns form the foundation for emotional
          literacy: the ability to understand and describe how you feel with
          compassion and context.
        </p>

        <h3 className="text-xl font-semibold text-violet-900">
          From Mood Tracking to Self-Understanding
        </h3>
        <p>
          Traditional mood trackers often feel mechanical. They reduce emotions
          to numbers or bar graphs, which can feel impersonal.{" "}
          <strong>MoodHabits</strong> replaces those analytics with a warm,
          reflective experience. Each check-in feels like a small conversation
          with yourself. You can choose a mood color, write a few lines, or add
          quick habit tags like “journaling,” “focus session,” or “morning
          walk.” The goal is not to measure emotions but to notice them, to let
          your inner life unfold without judgment.
        </p>
        <p>
          Over time, these reflections become a personal map of your inner
          world. You’ll start to see connections between activity and emotion:
          what days bring joy, what routines bring calm, what moments bring
          overwhelm. Instead of overanalyzing, you observe and adjust naturally.
          That’s the heart of mindful progress, changing through awareness, not
          pressure.
        </p>

        <h3 className="text-xl font-semibold text-violet-900">
          The Science of Emotional Patterns and Habits
        </h3>
        <p>
          Research in behavioral psychology shows that habits form the baseline
          of mental health. When routines are consistent, emotions stabilize.
          When they fragment, stress compounds. <strong>MoodHabits</strong>{" "}
          gently reinforces these findings in an approachable way: track
          emotions, connect them to lifestyle factors, and notice what works for
          you. No advice, no medical claims, just observation turned into
          insight.
        </p>
        <p>
          For example, you might see that your calmest days follow consistent
          sleep or that social connections improve your motivation. Seeing that
          pattern in a visual, friendly way encourages positive reinforcement.
          You start repeating what feels good instead of forcing discipline.
          MoodHabits turns growth into a self-guided feedback loop rooted in
          reflection rather than comparison.
        </p>

        <h3 className="text-xl font-semibold text-violet-900">
          Gentle Journaling Prompts That Encourage Awareness
        </h3>
        <p>
          MoodHabits includes short, flexible journaling prompts inspired by
          cognitive reflection practices. You might be asked:
        </p>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li>“What moment brought you calm today?”</li>
          <li>“What drained your focus or energy?”</li>
          <li>“What emotion stayed with you this morning?”</li>
          <li>“How did your body feel during your routine?”</li>
        </ul>
        <p>
          These questions guide mindfulness without therapy language or
          diagnostic framing. They’re designed to make you pause, breathe, and
          observe your internal state with curiosity. Over time, these
          micro-reflections develop emotional granularity, the skill of
          identifying feelings precisely rather than defaulting to “good” or
          “bad.”
        </p>

        <h3 className="text-xl font-semibold text-violet-900">
          Privacy, Safety, and Mindful Design
        </h3>
        <p>
          Emotional tracking requires trust. <strong>MoodHabits</strong>{" "}
          protects your reflections with secure local storage and encryption
          during sync. No third-party analytics, no intrusive tracking, and no
          data selling. It’s designed as a personal companion, not a social app.
          This privacy-first structure ensures you can write honestly, knowing
          that your emotions stay yours.
        </p>
        <p>
          The user interface is built around sensory calm: soft lavender
          gradients, rounded edges, slow transitions, and plenty of white space.
          You can reflect in a visually peaceful environment that feels like a
          digital notebook, not a dashboard. This is intentional, every pixel
          invites rest.
        </p>

        <h3 className="text-xl font-semibold text-violet-900">
          Connecting MoodHabits with iLoveHabits
        </h3>
        <p>
          MoodHabits is part of the{" "}
          <a
            href="https://ilovehabits.com"
            className="text-violet-900 font-medium hover:underline"
          >
            iLoveHabits
          </a>{" "}
          ecosystem, which focuses on mindful productivity and consistency.
          Together, they form a feedback loop between behavior and emotion.
          iLoveHabits tracks what you do; MoodHabits tracks how you feel while
          doing it. When you combine both, you get a complete picture of
          wellbeing, actions plus awareness.
        </p>
        <p>
          For example, you might realize your motivation dips on days when
          hydration and sleep habits are off balance. Or you may discover that
          journaling before sleep leads to calmer mornings. This integrated
          insight encourages small, sustainable changes that improve both
          emotional and physical rhythms.
        </p>

        <h3 className="text-xl font-semibold text-violet-900">
          Why Emotional Awareness Matters
        </h3>
        <p>
          Emotional awareness improves focus, decision-making, and
          relationships. When you understand your moods, you react with more
          control and empathy. You become aware of what triggers tension or
          calm, and you learn how to respond intentionally. MoodHabits
          cultivates this self-understanding through daily repetition. Over
          time, emotional awareness transforms stress into insight, helping you
          navigate life’s ups and downs with steadiness.
        </p>
        <p>
          For many users, reflection becomes a ritual. A few minutes in the
          evening replace doom-scrolling or worry loops. You open the app,
          record your day, and breathe. It becomes a small anchor for
          self-kindness, a moment of clarity in an overstimulated world.
        </p>

        <h3 className="text-xl font-semibold text-violet-900">
          Designed for Calm Growth
        </h3>
        <p>
          MoodHabits isn’t about “fixing” emotions; it’s about listening to
          them. The design reinforces calm growth, no loud notifications, no
          gamified stress, no judgmental streaks. Instead, it celebrates
          consistency with subtle feedback: soft hues, quiet affirmations, and
          the visual satisfaction of seeing your emotional garden evolve over
          time.
        </p>
        <p>
          Progress in MoodHabits is emotional literacy, not metrics. You learn
          to name emotions more accurately, to recognize subtle shifts, and to
          connect small actions with big feelings. That’s real progress, one
          reflection at a time.
        </p>

        <h3 className="text-xl font-semibold text-violet-900">
          Daily Calm Through Reflection
        </h3>
        <p>
          Taking just 60 seconds a day for emotional check-ins can improve your
          sense of control and wellbeing. Reflective writing is scientifically
          linked to reduced anxiety and improved clarity. MoodHabits simplifies
          this by making reflection light, visual, and enjoyable. You can choose
          pastel colors to represent emotions, making your journal look like an
          art piece of your mental state.
        </p>
        <p>
          As the journal grows, your “mood palette” becomes a personalized
          fingerprint of emotional life, a visual story of growth, awareness, and
          recovery. You can scroll through months and see patterns emerge: the
          hues of balance, the gradients of change. It’s mindfulness you can
          see.
        </p>

        <h3 className="text-xl font-semibold text-violet-900">
          Looking Ahead: Future Features and Emotional Tools
        </h3>
        <p>
          Planned features include guided reflections, gratitude trackers, and
          emotion-based focus timers. The goal is to create a single ecosystem
          for self-awareness: a calm space where your emotional history, daily
          habits, and reflective writing all coexist. By the time the full{" "}
          <a
            href="https://ilovehabits.com"
            className="text-violet-900 font-medium hover:underline"
          >
            iLoveHabits
          </a>{" "}
          integration launches, users will be able to see how lifestyle
          improvements directly support emotional stability.
        </p>
        <p>
          This roadmap maintains a commitment to privacy and simplicity.
          MoodHabits will never become a performance tracker, it will remain a
          digital reflection journal built for kindness.
        </p>

        <h3 className="text-xl font-semibold text-violet-900">
          A Closing Thought on Awareness
        </h3>
        <p>
          MoodHabits exists because awareness heals. Not by forcing happiness
          but by allowing you to notice truth without fear. When you see your
          own patterns, compassion grows. When you understand how your habits
          shape your emotions, resilience grows. And when you reflect regularly,
          peace grows naturally.
        </p>
        <p>
          Whether you’re exploring emotional reflection for the first time or
          building a deeper self-awareness practice, MoodHabits offers a gentle
          starting point. It’s not about tracking perfection, it’s about honoring
          how you feel and learning from it, one day at a time.
        </p>
      </section>
      {/* ====================== END SEO SECTION ====================== */}

      {/* FAQ (static, not mapped from JSON) */}
      <section
        id="faq"
        className="mx-auto max-w-7xl px-4 py-8 space-y-6 leading-relaxed text-zinc-700"
      >
        <h2 className="text-2xl font-bold text-violet-900">
          Frequently Asked Questions
        </h2>

        <dl className="mt-4 space-y-6">
          <div>
            <dt className="font-semibold text-violet-900">
              What is MoodHabits?
            </dt>
            <dd className="mt-1 text-sm">
              MoodHabits is a gentle mood tracker and journaling space that
              helps you notice how daily habits relate to how you feel, without
              pressure.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-violet-900">
              Is it mental health advice?
            </dt>
            <dd className="mt-1 text-sm">
              No. MoodHabits is for education and self-reflection only and is
              not a substitute for professional care or crisis support.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-violet-900">
              What can I connect to my mood?
            </dt>
            <dd className="mt-1 text-sm">
              Anything that matters to you, sleep, hydration, steps, journaling,
              sunlight, social time, breaks, focus sessions, or custom rituals.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-violet-900">
              How often should I check in?
            </dt>
            <dd className="mt-1 text-sm">
              Once a day is plenty. You can do a quick morning intention and/or
              an evening reflection if you like routine.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-violet-900">
              Does MoodHabits have reminders?
            </dt>
            <dd className="mt-1 text-sm">
              Yes, optional, gentle reminders so you can keep a steady rhythm
              without streak anxiety.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-violet-900">
              Can I export my data?
            </dt>
            <dd className="mt-1 text-sm">
              Export is planned so you can keep a local copy or bring entries
              into a personal knowledge base or journal app.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-violet-900">
              Will there be insights?
            </dt>
            <dd className="mt-1 text-sm">
              Yes, friendly, human-readable insights that highlight gentle
              patterns, not rules or grades.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-violet-900">
              Does MoodHabits integrate with steps/sleep apps?
            </dt>
            <dd className="mt-1 text-sm">
              Direct integrations are being explored. For now, you can tag
              entries manually with quick habit tags.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-violet-900">
              Is MoodHabits free?
            </dt>
            <dd className="mt-1 text-sm">
              Core features are free. A future premium tier may add custom
              themes, deep insights, and cross-device sync.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-violet-900">
              How is my privacy protected?
            </dt>
            <dd className="mt-1 text-sm">
              Your reflections are stored securely and never sold. We don’t use
              third-party trackers. You’re in control of your data.
            </dd>
          </div>
        </dl>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-violet-100 bg-white/60 py-6 text-zinc-700">
        <div className="mx-auto max-w-7xl px-4 text-center text-xs">
          © {new Date().getFullYear()} MoodHabits • A kinder way to track how
          you feel
        </div>
      </footer>
    </main>
  );
}
