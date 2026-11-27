import type { Metadata } from "next";
import { Quiz } from "@/components/Quiz";

export const metadata: Metadata = {
  title: "Burnout or low iron?",
  description: "A 60-second quiz about your days that ends with a starting point, not a diagnosis.",
};

export default function QuizPage() {
  return (
    <section
      className="min-h-[760px] gutter pb-24 pt-32  lg:pt-44"
      style={{ background: "radial-gradient(ellipse 50% 60% at 50% 100%, rgba(246,212,138,0.55), rgba(246,212,138,0) 70%), var(--cream)" }}
    >
      <div className="mx-auto max-w-[760px]">
        <Quiz />
      </div>
    </section>
  );
}
