import { createFileRoute } from "@tanstack/react-router";
import { StageBackground } from "@/components/StageBackground";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Rules } from "@/components/Rules";
import { RegistrationForm } from "@/components/RegistrationForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Who Wants To Be The Next Code Millionaire — Tech Quiz Competition" },
      { name: "description", content: "Register your team for the ultimate college coding & tech quiz inspired by the iconic millionaire format. 15 questions. ₹5,00,000 prize ladder. Become the Code Millionaire." },
      { property: "og:title", content: "Who Wants To Be The Next Code Millionaire" },
      { property: "og:description", content: "A college tech quiz competition. Register your 3-member team and compete for the title of Code Millionaire." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Index() {
  return (
    <main className="relative min-h-screen">
      <StageBackground />
      <Hero onScrollTo={scrollTo} />
      <About />
      <Rules onApply={() => scrollTo("register")} />
      <RegistrationForm />
      <footer className="border-t border-[oklch(0.82_0.16_85/0.15)] py-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Code Millionaire · A college tech quiz event
      </footer>
    </main>
  );
}
