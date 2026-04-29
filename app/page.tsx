import { Projects } from "@/components/Projects";
import { ScrollyCanvas } from "@/components/ScrollyCanvas";

export default function Home() {
  return (
    <main className="min-h-screen bg-ink text-porcelain">
      <ScrollyCanvas />
      <Projects />
    </main>
  );
}
