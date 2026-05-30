import { motion } from "framer-motion";

const prizeLadder = [
  { q: 1, r: "₹100" }, { q: 2, r: "₹200" }, { q: 3, r: "₹300" },
  { q: 4, r: "₹500" }, { q: 5, r: "₹1,000", safe: true },
  { q: 6, r: "₹2,000" }, { q: 7, r: "₹4,000" }, { q: 8, r: "₹8,000" },
  { q: 9, r: "₹16,000" }, { q: 10, r: "₹32,000", safe: true },
  { q: 11, r: "₹64,000" }, { q: 12, r: "₹1,25,000" },
  { q: 13, r: "₹2,50,000" }, { q: 14, r: "₹5,00,000" },
  { q: 15, r: "🏆 Code Millionaire", final: true },
];

const lifelines = [
  { name: "50:50", desc: "Removes two incorrect options." },
  { name: "Ask the Audience", desc: "Audience votes on the answer." },
  { name: "Mentor Call", desc: "Consult a mentor/team member for 30 seconds." },
];

const disqualifications = [
  "Using mobile phones", "Opening IDEs", "Using Google",
  "Using ChatGPT or AI assistants", "Using search engines",
  "Receiving outside assistance", "Sharing answers", "Unsportsmanlike conduct",
];

interface Props { onApply: () => void; }

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      className={`glass rounded-2xl p-6 sm:p-8 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-4 text-xl font-bold uppercase tracking-wide text-gold sm:text-2xl">{children}</h3>;
}

export function Rules({ onApply }: Props) {
  return (
    <section id="rules" className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.4em] text-gold">📜 The Fine Print</p>
          <h2 className="text-4xl font-black uppercase sm:text-5xl">
            <span className="text-gradient-gold">Rules & Regulations</span>
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Card>
            <CardTitle>Question Structure</CardTitle>
            <ul className="space-y-2 text-foreground/85">
              <li>• Total Questions: <b>15</b></li>
              <li>• Each question has <b>4 options</b></li>
              <li>• Only one correct answer</li>
              <li>• Difficulty increases progressively</li>
            </ul>
          </Card>

          <Card>
            <CardTitle>Time Limits</CardTitle>
            <ul className="space-y-2 text-foreground/85">
              <li>• Questions 1–5 → <b>30 seconds</b></li>
              <li>• Questions 6–10 → <b>45 seconds</b></li>
              <li>• Questions 11–15 → <b>60 seconds</b></li>
              <li className="text-sm text-muted-foreground">If time expires, the answer is automatically considered incorrect.</li>
            </ul>
          </Card>

          <Card className="md:col-span-2">
            <CardTitle>Prize Ladder</CardTitle>
            <div className="overflow-hidden rounded-xl border border-[oklch(0.82_0.16_85/0.25)]">
              <table className="w-full text-left">
                <thead className="bg-[oklch(0.82_0.16_85/0.12)] text-gold uppercase text-xs tracking-wider">
                  <tr>
                    <th className="px-4 py-3">Question</th>
                    <th className="px-4 py-3">Reward</th>
                  </tr>
                </thead>
                <tbody>
                  {prizeLadder.map((row) => (
                    <tr
                      key={row.q}
                      className={`border-t border-[oklch(0.82_0.16_85/0.1)] ${row.final ? "bg-[oklch(0.82_0.16_85/0.18)]" : row.safe ? "bg-[oklch(0.45_0.22_285/0.18)]" : ""}`}
                    >
                      <td className="px-4 py-3 font-mono font-semibold">
                        Q{row.q}
                        {row.safe && <span className="ml-2 rounded-full bg-[oklch(0.45_0.22_285/0.4)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-foreground">Safe</span>}
                      </td>
                      <td className={`px-4 py-3 font-bold ${row.final ? "text-gradient-gold text-lg" : "text-foreground/90"}`}>
                        {row.r}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card className="md:col-span-2">
            <CardTitle>Lifelines</CardTitle>
            <div className="grid gap-4 sm:grid-cols-3">
              {lifelines.map((l, i) => (
                <motion.div
                  key={l.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="glass-gold rounded-xl p-5 text-center"
                >
                  <div className="text-2xl font-black text-gradient-gold">{l.name}</div>
                  <p className="mt-2 text-sm text-foreground/80">{l.desc}</p>
                </motion.div>
              ))}
            </div>
          </Card>

          <Card>
            <CardTitle>Final Answer Rule</CardTitle>
            <p className="text-foreground/85">
              Once a contestant says <span className="font-bold text-gold">"Final Answer"</span> the
              answer becomes locked and cannot be changed.
            </p>
          </Card>

          <Card>
            <CardTitle>Safe Levels</CardTitle>
            <ul className="space-y-2 text-foreground/85">
              <li>• Q5 → Guaranteed <b className="text-gold">₹1,000</b></li>
              <li>• Q10 → Guaranteed <b className="text-gold">₹32,000</b></li>
              <li>• Incorrect before Q5 → leaves with ₹0</li>
              <li>• Incorrect between Q5–Q10 → leaves with ₹1,000</li>
              <li>• Incorrect after Q10 → leaves with ₹32,000</li>
            </ul>
          </Card>

          <Card className="md:col-span-2">
            <CardTitle>Disqualification Rules</CardTitle>
            <p className="mb-3 text-sm text-muted-foreground">Contestants may be disqualified for:</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {disqualifications.map((d) => (
                <div key={d} className="flex items-center gap-2 rounded-lg bg-[oklch(0.60_0.24_25/0.08)] px-3 py-2 text-sm text-foreground/90">
                  <span className="text-destructive">✕</span> {d}
                </div>
              ))}
            </div>
          </Card>

          <Card className="md:col-span-2 text-center">
            <CardTitle>Winning Condition</CardTitle>
            <p className="text-foreground/85">
              To become the Next Code Millionaire, a contestant must answer all 15 questions correctly.
            </p>
            <p className="mt-6 text-xl font-bold sm:text-2xl">
              🎉 <span className="text-gradient-gold text-glow">Congratulations! You are officially the Next Code Millionaire! 💻</span>
            </p>
          </Card>
        </div>

        <div className="mt-14 flex justify-center">
          <motion.button
            onClick={onApply}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="relative overflow-hidden rounded-full bg-[image:var(--gradient-gold)] px-12 py-5 text-lg font-black uppercase tracking-widest text-primary-foreground animate-pulse-glow"
          >
            Apply Now
          </motion.button>
        </div>
      </div>
    </section>
  );
}
