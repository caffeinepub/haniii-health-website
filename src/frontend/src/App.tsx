import { Flower2, Heart, Sparkles, Star, Sun } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";

const petalConfigs = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${(i * 7 + 3) % 100}%`,
  width: `${10 + (i % 5) * 4}px`,
  height: `${14 + (i % 4) * 4}px`,
  duration: `${8 + (i % 6) * 2}s`,
  delay: `${-(i * 1.5)}s`,
  color: i % 2 === 0 ? "oklch(85% 0.1 340)" : "oklch(80% 0.08 295)",
  swayDuration: `${3 + (i % 3)}s`,
}));

const cards = [
  {
    id: "dua-sehat",
    icon: <Heart className="w-7 h-7" />,
    title: "دعائے صحت",
    text: "اللہ تعالیٰ آپ کو جلد مکمل صحت عطا فرمائے اور ہر تکلیف سے نجات دے۔ آمین",
    bg: "bg-[oklch(94%_0.06_10)]",
    border: "border-[oklch(85%_0.08_10)]",
    iconColor: "text-[oklch(55%_0.18_10)]",
  },
  {
    id: "paigham-mohabbat",
    icon: <Sparkles className="w-7 h-7" />,
    title: "پیغامِ محبت",
    text: "آپ کی مسکراہٹ ہمارے دل کا سکون ہے — جلد آئیں، ہم آپ کا انتظار کر رہے ہیں",
    bg: "bg-[oklch(93%_0.05_320)]",
    border: "border-[oklch(82%_0.08_320)]",
    iconColor: "text-[oklch(45%_0.18_315)]",
  },
  {
    id: "khas-dua",
    icon: <Star className="w-7 h-7" />,
    title: "خاص دعا",
    text: "اللہ کریم آپ کو صحت، خوشی اور لمبی عمر عطا فرمائے",
    bg: "bg-[oklch(95%_0.05_75)]",
    border: "border-[oklch(85%_0.1_75)]",
    iconColor: "text-[oklch(62%_0.15_75)]",
  },
  {
    id: "shifa-khwahish",
    icon: <Flower2 className="w-7 h-7" />,
    title: "شفا کی خواہش",
    text: "ہر صبح آپ کے لیے دعا کرتے ہیں — آپ جلد ٹھیک ہو جائیں",
    bg: "bg-[oklch(94%_0.05_150)]",
    border: "border-[oklch(82%_0.08_150)]",
    iconColor: "text-[oklch(48%_0.15_150)]",
  },
  {
    id: "mohabbat-paigham",
    icon: <Heart className="w-7 h-7" />,
    title: "محبت کا پیغام",
    text: "آپ بہت خاص ہیں — آپ کی تکلیف ہمیں بھی محسوس ہوتی ہے",
    bg: "bg-[oklch(94%_0.06_10)]",
    border: "border-[oklch(85%_0.08_10)]",
    iconColor: "text-[oklch(55%_0.18_10)]",
  },
  {
    id: "umeed-paigham",
    icon: <Sun className="w-7 h-7" />,
    title: "امید کا پیغام",
    text: "ہر رات کے بعد صبح آتی ہے — آپ کی صحت کی صبح بھی قریب ہے",
    bg: "bg-[oklch(95%_0.05_65)]",
    border: "border-[oklch(86%_0.1_65)]",
    iconColor: "text-[oklch(58%_0.14_65)]",
  },
];

const wishes = [
  { id: "w1", emoji: "🌸", text: "ہر دن آپ کے لیے بہتر ہو" },
  { id: "w2", emoji: "🌺", text: "آپ کی تکلیف جلد ختم ہو" },
  { id: "w3", emoji: "🌼", text: "آپ کی خوشی لوٹ آئے" },
  { id: "w4", emoji: "🌷", text: "آپ ہمیشہ مسکراتی رہیں" },
  { id: "w5", emoji: "🌻", text: "اللہ آپ کو شفائے کاملہ دے" },
];

export default function App() {
  useEffect(() => {
    document.title = "ہانی کے لیے — محبت اور دعا";
  }, []);

  return (
    <div
      className="min-h-screen font-urdu relative overflow-x-hidden"
      dir="rtl"
      style={{
        background:
          "linear-gradient(160deg, #F6E9E6 0%, #F0DFF5 50%, #F3E2DE 100%)",
      }}
    >
      {/* Floating Petals */}
      <div className="pointer-events-none" aria-hidden>
        {petalConfigs.map((p) => (
          <div
            key={p.id}
            className="petal"
            style={{
              right: p.left,
              width: p.width,
              height: p.height,
              background: p.color,
              animationDuration: `${p.duration}, ${p.swayDuration}`,
              animationDelay: p.delay,
              opacity: 0.7,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <header
        className="relative z-10 w-full py-4 px-6"
        style={{
          background: "oklch(96% 0.02 30 / 0.9)",
          backdropFilter: "blur(8px)",
          borderBottom: "1px solid oklch(88% 0.05 30)",
        }}
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="text-center flex-1">
            <p
              className="text-lg md:text-xl tracking-widest"
              style={{ color: "oklch(35% 0.05 30)", letterSpacing: "0.15em" }}
            >
              دعا… محبت… امید…
            </p>
          </div>
          <div className="text-right mr-4">
            <div className="ornament-line" />
            <h1
              className="text-xl md:text-2xl font-bold"
              style={{ color: "oklch(45% 0.12 55)" }}
            >
              ہانی کے لیے
            </h1>
            <div className="ornament-line" />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="relative z-10 w-full flex flex-col items-center justify-center py-20 md:py-32 px-4 text-center overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(72% 0.1 330 / 0.4) 0%, oklch(78% 0.08 295 / 0.3) 50%, oklch(88% 0.08 30 / 0.5) 100%)",
        }}
        data-ocid="hero.section"
      >
        {/* Glow halo */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
          style={{
            width: "400px",
            height: "400px",
            background:
              "radial-gradient(circle, oklch(78% 0.14 75 / 0.25) 0%, oklch(72% 0.1 330 / 0.15) 50%, transparent 70%)",
            animation: "shimmer 4s ease-in-out infinite",
          }}
          aria-hidden
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative"
        >
          <h2
            className="hani-glow font-urdu font-bold leading-none select-none"
            style={{ fontSize: "clamp(80px, 15vw, 130px)", lineHeight: 1.2 }}
          >
            ہانی
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-8 max-w-2xl"
        >
          <p
            className="text-2xl md:text-3xl font-semibold mb-4 leading-relaxed"
            style={{ color: "oklch(30% 0.1 315)", direction: "rtl" }}
          >
            اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي
          </p>
          <p
            className="text-lg md:text-xl leading-loose"
            style={{ color: "oklch(35% 0.07 30)" }}
          >
            یا اللہ، لوگوں کے رب، تکلیف دور کر، شفا دے، تو ہی شفا دینے والا ہے
          </p>
        </motion.div>
      </section>

      {/* Cards Section */}
      <section
        className="relative z-10 w-full max-w-5xl mx-auto px-4 py-16"
        data-ocid="cards.section"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold text-center mb-12"
          style={{ color: "oklch(28% 0.06 30)" }}
        >
          تازہ ترین دعائیں اور محبت
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.7 }}
              data-ocid={`cards.item.${idx + 1}`}
              className={`card-hover rounded-2xl p-6 border-2 ${card.bg} ${card.border}`}
              style={{ boxShadow: "0 4px 20px oklch(70% 0.08 330 / 0.15)" }}
            >
              <div className={`mb-4 ${card.iconColor}`}>{card.icon}</div>
              <h3
                className="text-xl md:text-2xl font-bold mb-3"
                style={{ color: "oklch(35% 0.12 315)" }}
              >
                {card.title}
              </h3>
              <p
                className="leading-loose text-base md:text-lg"
                style={{ color: "oklch(30% 0.05 30)", lineHeight: 2.2 }}
              >
                {card.text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Get Well Wishes */}
      <section
        className="relative z-10 w-full py-16 px-4"
        data-ocid="wishes.section"
        style={{ background: "oklch(90% 0.06 330 / 0.3)" }}
      >
        <div className="max-w-2xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-4xl font-bold mb-10"
            style={{ color: "oklch(28% 0.06 30)" }}
          >
            جلد صحتیاب ہوں
          </motion.h2>

          <div className="flex flex-col gap-5">
            {wishes.map((wish, idx) => (
              <motion.div
                key={wish.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.12, duration: 0.6 }}
                data-ocid={`wishes.item.${idx + 1}`}
                className="flex items-center justify-center gap-4 rounded-2xl py-4 px-6"
                style={{
                  background: "oklch(97% 0.03 30 / 0.8)",
                  border: "1px solid oklch(88% 0.06 10)",
                }}
              >
                <span className="text-3xl">{wish.emoji}</span>
                <p
                  className="text-xl md:text-2xl font-semibold"
                  style={{ color: "oklch(32% 0.08 315)" }}
                >
                  {wish.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="relative z-10 w-full py-10 px-4 text-center"
        data-ocid="footer.section"
        style={{ background: "oklch(55% 0.1 55)", color: "oklch(95% 0.02 55)" }}
      >
        <div
          className="ornament-line"
          style={{
            background:
              "linear-gradient(to left, transparent, oklch(88% 0.1 65), transparent)",
          }}
        />
        <p className="text-xl md:text-2xl font-semibold my-4">
          بنایا گیا ہانی کے لیے — محبت کے ساتھ ❤️
        </p>
        <div
          className="ornament-line"
          style={{
            background:
              "linear-gradient(to left, transparent, oklch(88% 0.1 65), transparent)",
          }}
        />
        <p className="mt-4 text-sm opacity-70">
          © {new Date().getFullYear()} &mdash;{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline opacity-80 hover:opacity-100"
          >
            Built with love using caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
