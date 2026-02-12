import Newsletter from "@/components/Newsletter";
import FluidBackground from "@/components/FluidBackground";

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col justify-between overflow-hidden selection:bg-brand-accent selection:text-brand-dark">
      {/* Intense fluid behind everything */}
      <FluidBackground />

      {/* Frosted glass overlay covering the entire viewport */}
      <div className="fixed inset-0 z-0 backdrop-blur-[60px] bg-[#022c22]/40" />

      <header className="relative z-10 w-full h-16 pointer-events-none" />

      <div className="relative z-10 w-full flex justify-center px-4">
        <Newsletter />
      </div>

      <footer className="relative z-10 w-full text-center py-6 text-brand-light/30 text-sm">
        &copy; {new Date().getFullYear()} Insights Value Hub
      </footer>
    </main>
  );
}
