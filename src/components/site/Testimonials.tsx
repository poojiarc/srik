import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Send, Quote } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { waLink } from "@/lib/site";

const questions = [
  {
    q: "మా ఫోటోగ్రఫీ మరియు వీడియో క్వాలిటీ మీకు ఎలా అనిపించింది?",
    hint: "ముఖ్యంగా క్యాండిడ్ మరియు సినిమాటిక్ వీడియోల గురించి",
  },
  {
    q: "మీ పెళ్లిలోని ముఖ్యమైన క్షణాలను మా టీమ్ ఎంతవరకు చక్కగా క్యాప్చర్ చేసింది?",
    hint: "టైమింగ్ మరియు అవుట్‌పుట్ మీద మీ సంతృప్తి",
  },
  {
    q: "మా ఫోటోగ్రాఫర్ల ప్రవర్తన మరియు అంకితభావం (Professionalism) ఎలా ఉంది?",
    hint: "ఫంక్షన్‌లో స్టాఫ్ సహకారం",
  },
  {
    q: "మేము అందించిన ఆల్బమ్ డిజైన్ మరియు వీడియో ఎడిటింగ్ మీకు నచ్చిందా?",
    hint: "ఫైనల్ ప్రొడక్ట్ క్వాలిటీ",
  },
  {
    q: "మా సర్వీస్‌ని మీ స్నేహితులకు లేదా బంధువులకు సిఫార్సు చేస్తారా?",
    hint: "మొత్తం ఓవరాల్ రేటింగ్",
  },
];

const emojis = ["☹️", "😐", "🙂", "😊", "😍"];
const quickTags = ["Creative", "Fast Delivery", "Reasonable Price", "Professional", "Friendly", "On Time"];

const reviews = [
  {
    name: "రాజేష్ & ప్రియాంక",
    role: "వెడ్డింగ్ క్లయింట్",
    text: "మా పెళ్లి ఫోటోలు అద్భుతంగా వచ్చాయి! సినిమాటిక్ వీడియో చూసిన ప్రతి ఒక్కరూ మెచ్చుకున్నారు. టీమ్ చాలా ప్రొఫెషనల్‌గా పనిచేశారు.",
    rating: 5,
    avatar: "couple" as const,
  },
  {
    name: "లక్ష్మి దేవి",
    role: "బేబీ షూట్",
    text: "మా బాబు మొదటి బర్త్‌డే ఫోటోలు చాలా ముద్దుగా వచ్చాయి. ప్రతి క్షణాన్ని అందంగా బంధించారు. ధన్యవాదాలు శ్రీకాంత్ గారు!",
    rating: 5,
    avatar: "girl" as const,
  },
  {
    name: "వెంకటేశ్వర్లు",
    role: "హౌస్ వార్మింగ్",
    text: "గృహప్రవేశ ఫంక్షన్ ఆల్బమ్ చాలా గ్రాండ్‌గా ఉంది. తక్కువ ధరలో నాణ్యమైన సర్వీస్. రెపల్లెలో బెస్ట్ స్టూడియో!",
    rating: 5,
    avatar: "boy" as const,
  },
];

function AnimatedAvatar({ kind }: { kind: "boy" | "girl" | "couple" }) {
  const faces = {
    boy: { bg: "from-sky-400 to-indigo-500", emoji: "👦" },
    girl: { bg: "from-pink-400 to-rose-500", emoji: "👧" },
    couple: { bg: "from-amber-400 to-rose-500", emoji: "💑" },
  } as const;
  const f = faces[kind];
  return (
    <motion.div
      animate={{ y: [0, -3, 0], rotate: [0, -3, 3, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${f.bg} text-2xl shadow-elegant`}
    >
      <span aria-hidden>{f.emoji}</span>
    </motion.div>
  );
}

export function Testimonials() {
  const [ratings, setRatings] = useState<number[]>(Array(questions.length).fill(0));
  const [tags, setTags] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");

  const toggleTag = (t: string) =>
    setTags((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  const setRating = (qi: number, v: number) =>
    setRatings((p) => p.map((r, i) => (i === qi ? (r === v ? 0 : v) : r)));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `*Sri Kanth Photo Studio - Feedback*`,
      `Name: ${name || "—"}`,
      ...questions.map((q, i) => `Q${i + 1}: ${"⭐".repeat(ratings[i])} (${ratings[i]}/5)`),
      tags.length ? `Tags: ${tags.join(", ")}` : "",
      comment ? `Comment: ${comment}` : "",
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank");
  };

  return (
    <section id="feedback" className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        {/* Existing testimonials */}
        <Reveal className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            కస్టమర్ రివ్యూస్
          </span>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">మా క్లయింట్స్ ఏమంటున్నారు</h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                className="relative h-full rounded-2xl border border-border bg-background p-6 shadow-card"
              >
                <Quote className="absolute right-5 top-5 h-8 w-8 text-primary/20" />
                <div className="flex items-center gap-3">
                  <AnimatedAvatar kind={r.avatar} />
                  <div>
                    <p className="font-telugu font-semibold text-foreground">{r.name}</p>
                    <p className="font-telugu text-xs text-muted-foreground">{r.role}</p>
                  </div>
                </div>
                <div className="mt-3 flex gap-0.5">
                  {Array.from({ length: r.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="font-telugu mt-4 text-sm leading-relaxed text-muted-foreground">
                  "{r.text}"
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* Feedback form */}
        <Reveal className="mt-20">
          <div className="rounded-3xl border border-border bg-background p-6 md:p-10 shadow-elegant">
            <div className="text-center">
              <span className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
                Feedback
              </span>
              <h3 className="font-telugu mt-3 font-serif text-3xl md:text-4xl text-foreground">
                మీ అమూల్యమైన అభిప్రాయం తెలియజేయండి
              </h3>
              <p className="font-telugu mt-2 text-sm text-muted-foreground">
                మీ ఫీడ్‌బ్యాక్ మాకు చాలా ముఖ్యం — దయచేసి కొద్ది క్షణాలు కేటాయించండి
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-10 space-y-8">
              {questions.map((qq, qi) => (
                <div key={qi} className="rounded-2xl border border-border bg-card p-5">
                  <p className="font-telugu text-base md:text-lg font-semibold text-foreground">
                    <span className="mr-2 text-primary">{qi + 1}.</span>
                    {qq.q}
                  </p>
                  <p className="font-telugu mt-1 text-xs text-muted-foreground">{qq.hint}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    {[1, 2, 3, 4, 5].map((v) => (
                      <button
                        type="button"
                        key={v}
                        onClick={() => setRating(qi, v)}
                        className={`group flex flex-col items-center gap-1 rounded-xl px-3 py-2 transition ${
                          ratings[qi] >= v
                            ? "bg-primary/10"
                            : "hover:bg-muted/40"
                        }`}
                        aria-label={`Rate ${v}`}
                      >
                        <Star
                          className={`h-7 w-7 transition ${
                            ratings[qi] >= v
                              ? "fill-primary text-primary"
                              : "text-muted-foreground"
                          }`}
                        />
                        <span className="text-lg leading-none">{emojis[v - 1]}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <div>
                <p className="font-telugu text-sm font-semibold text-foreground">
                  మీకు ఏది బాగా నచ్చింది? (Quick Tags)
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {quickTags.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => toggleTag(t)}
                      className={`rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition ${
                        tags.includes(t)
                          ? "border-primary bg-gradient-red text-primary-foreground shadow-elegant"
                          : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value.slice(0, 100))}
                  placeholder="మీ పేరు / Your name"
                  className="font-telugu w-full rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none focus:border-primary"
                />
                <input
                  value={comment}
                  onChange={(e) => setComment(e.target.value.slice(0, 300))}
                  placeholder="అదనపు వ్యాఖ్యలు / Additional comments"
                  className="font-telugu w-full rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <div className="flex justify-center">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-red px-8 py-3 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-elegant transition hover:opacity-95"
                >
                  <Send className="h-4 w-4" /> Submit Feedback
                </button>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
