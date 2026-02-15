export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0f0a] to-[#0d150d] text-neutral-300 flex flex-col items-center justify-center p-8">
      <header className="text-center mb-8">
        <h1 className="text-[clamp(2rem,6vw,3rem)] font-extrabold tracking-[0.15em] text-white">
          SPORTS
        </h1>
        <p className="mt-2 text-sm tracking-[0.2em] text-white/60">
          Welcome to the game
        </p>
      </header>
      <main className="text-center text-white/70">
        <p>Your sports website content goes here.</p>
      </main>
    </div>
  );
}
