import { motion } from "framer-motion";

const topics = [
  "Programming Fundamentals", "Python", "Java", "C++",
  "Web Development", "Databases", "Operating Systems", "Networking",
  "Cloud Computing", "Artificial Intelligence", "Machine Learning",
  "Cybersecurity", "Data Structures & Algorithms", "Tech History",
  "Current Tech Trends",
];

export function About() {
  return (
    <section id="about" className="relative px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.4em] text-gold">
            About the Event
          </p>
          <h2 className="text-4xl font-black uppercase sm:text-5xl">
            <span className="text-gradient-gold">About the Competition</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1 }}
          className="glass mt-12 rounded-3xl p-8 sm:p-12"
        >
          <p className="text-lg leading-relaxed text-foreground/90">
            <span className="font-bold text-gold">Who Wants to Be the Next Code Millionaire</span> is
            a coding and technology quiz competition inspired by the iconic quiz format.
            Contestants answer increasingly difficult multiple-choice questions covering a broad
            spectrum of computer science and technology.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {topics.map((t, i) => (
              <motion.div
                key={t}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="glass-gold rounded-xl px-3 py-3 text-center text-xs font-medium sm:text-sm"
              >
                {t}
              </motion.div>
            ))}
          </div>

          <p className="mt-10 text-center text-lg text-foreground/85">
            The ultimate goal is to answer all 15 questions correctly and earn the prestigious title:
          </p>
          <p className="mt-4 text-center text-3xl font-black sm:text-4xl">
            🏆 <span className="text-gradient-gold text-glow">CODE MILLIONAIRE</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
