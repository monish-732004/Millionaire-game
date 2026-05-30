import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const departments = ["CSE", "IT", "ECE", "EEE", "Mechanical", "Civil", "Other"] as const;

const schema = z.object({
  teamName: z.string().trim().min(2, "Team name is required").max(80),
  leaderName: z.string().trim().min(2, "Leader name is required").max(80),
  department: z.enum(departments, { message: "Select a department" }),
  contact: z.string().trim().regex(/^[0-9+\-\s()]{7,15}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email").max(255),
  member2: z.string().trim().min(2, "Member name is required").max(80),
  member3: z.string().trim().min(2, "Member name is required").max(80),
  d1: z.literal(true, { message: "Required" }),
  d2: z.literal(true, { message: "Required" }),
  d3: z.literal(true, { message: "Required" }),
});

type FormValues = z.infer<typeof schema>;

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gold">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}

const inputCls =
  "w-full rounded-xl border border-[oklch(0.82_0.16_85/0.25)] bg-[oklch(0.13_0.08_270/0.4)] px-4 py-3 text-foreground placeholder:text-muted-foreground/60 backdrop-blur-md transition-all focus:border-[oklch(0.82_0.16_85/0.7)] focus:outline-none focus:ring-2 focus:ring-[oklch(0.82_0.16_85/0.3)]";

export function RegistrationForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const onSubmit = async (_data: FormValues) => {
    // Simulate submission (ready for backend integration)
    await new Promise((r) => setTimeout(r, 700));
    setSubmitted(true);
    reset();
  };

  return (
    <section id="register" className="relative px-4 py-24">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.4em] text-gold">🏆 Enter the Hot Seat</p>
          <h2 className="text-4xl font-black uppercase sm:text-5xl">
            <span className="text-gradient-gold">Team Registration Form</span>
          </h2>
          <p className="mt-4 text-muted-foreground">Each team must consist of exactly 3 members.</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="glass-gold mt-10 rounded-3xl p-10 text-center"
            >
              <div className="text-6xl">🎉</div>
              <h3 className="mt-4 text-3xl font-black text-gradient-gold">Registration Successful!</h3>
              <p className="mt-4 text-foreground/90">Thank you for registering for:</p>
              <p className="mt-2 text-xl font-bold uppercase tracking-wide text-gold text-glow">
                Who Wants To Be The Next Code Millionaire
              </p>
              <p className="mt-4 text-muted-foreground">We look forward to seeing your team compete.</p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-8 rounded-full glass px-6 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-[oklch(0.82_0.16_85/0.12)]"
              >
                Register Another Team
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit(onSubmit)}
              className="glass mt-10 space-y-8 rounded-3xl p-6 sm:p-10"
              noValidate
            >
              <div>
                <h3 className="mb-4 text-lg font-bold uppercase tracking-wide text-gold">Team Information</h3>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Team Name *" error={errors.teamName?.message}>
                    <input className={inputCls} {...register("teamName")} placeholder="The Debuggers" />
                  </Field>
                  <Field label="Team Leader Name *" error={errors.leaderName?.message}>
                    <input className={inputCls} {...register("leaderName")} placeholder="Full name" />
                  </Field>
                  <Field label="Department *" error={errors.department?.message}>
                    <select className={inputCls} {...register("department")} defaultValue="">
                      <option value="" disabled>Select department</option>
                      {departments.map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </Field>
                </div>
              </div>

              <div>
                <h3 className="mb-4 text-lg font-bold uppercase tracking-wide text-gold">Contact Information</h3>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Contact Number *" error={errors.contact?.message}>
                    <input type="tel" className={inputCls} {...register("contact")} placeholder="+91 98765 43210" />
                  </Field>
                  <Field label="Email ID *" error={errors.email?.message}>
                    <input type="email" className={inputCls} {...register("email")} placeholder="team@college.edu" />
                  </Field>
                </div>
              </div>

              <div>
                <h3 className="mb-4 text-lg font-bold uppercase tracking-wide text-gold">Team Members</h3>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Team Member 2 Name *" error={errors.member2?.message}>
                    <input className={inputCls} {...register("member2")} placeholder="Full name" />
                  </Field>
                  <Field label="Team Member 3 Name *" error={errors.member3?.message}>
                    <input className={inputCls} {...register("member3")} placeholder="Full name" />
                  </Field>
                </div>
              </div>

              <div>
                <h3 className="mb-4 text-lg font-bold uppercase tracking-wide text-gold">Declaration</h3>
                <div className="space-y-3">
                  {[
                    { id: "d1" as const, text: "We confirm that our team consists of exactly 3 members." },
                    { id: "d2" as const, text: "We agree to abide by all event rules and regulations." },
                    { id: "d3" as const, text: "We understand that the organizers' decision will be final." },
                  ].map(({ id, text }) => (
                    <label key={id} className="flex cursor-pointer items-start gap-3 rounded-xl bg-[oklch(0.32_0.18_285/0.12)] p-4 transition hover:bg-[oklch(0.32_0.18_285/0.2)]">
                      <input
                        type="checkbox"
                        {...register(id)}
                        className="mt-0.5 h-5 w-5 cursor-pointer accent-[oklch(0.82_0.16_85)]"
                      />
                      <span className="text-sm text-foreground/90">
                        {text}
                        {errors[id] && <span className="mt-1 block text-xs text-destructive">Required</span>}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative w-full overflow-hidden rounded-full bg-[image:var(--gradient-gold)] py-5 text-lg font-black uppercase tracking-widest text-primary-foreground shadow-[var(--shadow-gold)] disabled:opacity-60"
              >
                {isSubmitting ? "Submitting…" : "Register Team"}
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
