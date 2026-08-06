import heroImg from "./assets/hero.jpg";
import mapImg from "./assets/map.jpg";
import duelist from "./assets/duelist.jpg";
import controller from "./assets/controller.jpg";
import avatarLoren from "./assets/tenz.jpg";
import avatarLevi from "./assets/valorant.jpg";
import avatarLeigh from "./assets/proplayer.jpg";

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* ============ NAVBAR ============ */}
      <nav className="flex items-center justify-between px-6 py-5 md:px-16 bg-black border-b border-zinc-800 sticky top-0 z-50">
        <div className="text-2xl font-black tracking-widest uppercase">
          VALORANT
        </div>
        <ul className="hidden md:flex gap-8 text-sm font-semibold uppercase tracking-wide text-zinc-300">
          <li>
            <a className="hover:text-red-500" href="#home">
              Home
            </a>
          </li>
         
          <li>
            <a className="hover:text-red-500" href="#agents">
              Agents
            </a>
          </li>
        
          <li>
            <a className="hover:text-red-500" href="#maps">
              Maps
            </a>
          </li>
         
          <li>
            <a className="hover:text-red-500" href="#ranked">
              Ranked
            </a>
          </li>
       
          <li>
            <a className="hover:text-red-500" href="#news">
              News
            </a>
          </li>
        </ul>
        <a
          className="hidden md:inline-block bg-red-600 text-white px-6 py-2 font-bold uppercase text-sm tracking-wide hover:bg-red-700 transition"
          href="#play"
        >
          Play Now
        </a>
      </nav>

      {/* ============ HERO ============ */}
      <section
        id="home"
        className="relative bg-zinc-950 px-6 md:px-16 py-24 flex flex-col md:flex-row items-center gap-12 border-b border-zinc-800"
      >
        <div className="max-w-xl">
          <span className="inline-block bg-red-600/20 text-red-500 text-xs font-bold uppercase tracking-widest px-4 py-1 border border-red-600 mb-5">
            Free To Play Tactical Shooter
          </span>

          <h1 className="text-5xl md:text-6xl font-black uppercase leading-tight mb-6">
            Defy
            <br />
            The <span className="text-red-500">Limits</span>
          </h1>

          <p className="text-zinc-300 text-lg leading-relaxed mb-8">
            A 5v5 character-based tactical shooter. Precise gunplay meets
            unique agent abilities in every round.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              className="bg-red-600 text-white px-8 py-3 font-bold uppercase tracking-wide hover:bg-red-700 transition"
              href="#play"
            >
              Play For Free
            </a>
            <a
              className="border border-zinc-600 px-8 py-3 font-bold uppercase tracking-wide hover:border-red-500 hover:text-red-500 transition"
              href="#agents"
            >
              Watch Trailer
            </a>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-700 w-full h-72 md:h-96 backdrop-blur overflow-hidden flex items-center justify-center">
          <img src={heroImg} alt="Sentinel" className="w-full h-full object-cover" />
        </div>
      </section>

      {/* ============ STATS STRIP ============ */}
      <section className="bg-black px-6 md:px-16 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center border-b border-zinc-800">
        <div>
          <p className="text-3xl font-black text-red-500">20+</p>
          <p className="text-xs uppercase text-zinc-400">Agents</p>
        </div>
        <div>
          <p className="text-3xl font-black text-red-500">9</p>
          <p className="text-xs uppercase text-zinc-400">Maps</p>
        </div>
        <div>
          <p className="text-3xl font-black text-red-500">8</p>
          <p className="text-xs uppercase text-zinc-400">Rank Tiers</p>
        </div>
        <div>
          <p className="text-3xl font-black text-red-500">15M+</p>
          <p className="text-xs uppercase text-zinc-400">Active Players</p>
        </div>
      </section>

      {/* ============ AGENTS ============ */}
      <section id="agents" className="px-6 md:px-16 py-20 bg-zinc-950">
        <div className="text-center max-w-xl mx-auto mb-14">
          <h2 className="text-3xl font-black uppercase">Choose Your Agent</h2>
          <p className="text-zinc-300 mt-5">
            Every agent brings a unique set of abilities. Master your role and
            outplay the enemy team.
          </p>
        </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-zinc-900 border border-zinc-800 p-8 hover:border-red-600 transition">
            <div className="mb-8 h-40 w-full border border-red-600 bg-zinc-800 overflow-hidden">
              <img src={duelist} alt="Duelist" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-2xl font-black uppercase mb-4">Duelist</h3>
            <p className="text-zinc-300 leading-relaxed">
              Self-sufficient fraggers who create and take space for their team
              to advance.
            </p>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 p-8 hover:border-red-600 transition">
            <div className="mb-8 h-40 w-full border border-red-600 bg-zinc-800 overflow-hidden">
              <img src={controller} alt="Controller" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-2xl font-black uppercase mb-4">Controller</h3>
            <p className="text-zinc-300 leading-relaxed">
              Area-denial specialists who cut off sightlines and control the
              pace of engagements.
            </p>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 p-8 hover:border-red-600 transition">
            <div className="mb-8 h-40 w-full border border-red-600 bg-zinc-800 overflow-hidden">
              <img src={heroImg} alt="Sentinel" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-2xl font-black uppercase mb-4">Sentinel</h3>
            <p className="text-zinc-300 leading-relaxed">
              Defensive experts who watch flanks, plant traps, and hold down
              the fort.
            </p>
          </div>
        </div>
      </section>

      {/* ============ MAPS / ABOUT ============ */}
      <section
        id="maps"
        className="px-6 md:px-16 py-20 flex flex-col md:flex-row items-center gap-12 justify-between border-zinc-800"
      >
        <div className="bg-zinc-900 border border-zinc-700 w-full h-72 md:h-96 overflow-hidden flex items-center justify-center">
          <img src={mapImg} alt="Map" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-xl">
          <p className="text-red-500 font-bold uppercase tracking-widest mb-3">
            The Battlefield
          </p>
          <h2 className="text-3xl font-black uppercase mt-2 mb-5">
            Fight Across Iconic Maps
          </h2>
          <p className="text-zinc-300 text-lg leading-relaxed mb-8">
            From tight corridors to wide-open sightlines, every map is built
            around tactical positioning, sound cues, and split-second decisions.
          </p>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-red-600"></span>
              9 unique maps with rotating map pool
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-red-600"></span>
              Attacker vs Defender round structure
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-red-600"></span>
              Spike plant and defuse objectives
            </li>
          </ul>
        </div>
      </section>

      {/* ============ RANKED / TESTIMONIALS ============ */}
      <section
        id="ranked"
        className="px-6 md:px-16 py-20 bg-red-600 text-white"
      >
        <div className="text-center max-w-xl mx-auto mb-14">
          <h2 className="text-3xl font-black uppercase">Climb The Ranks</h2>
          <p className="mt-5">
            From Iron to Radiant. Prove yourself in competitive queue.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-black/20 backdrop-blur p-8 border border-white/20">
            <p className="leading-relaxed mb-8">
              "Every match feels different. The abilities completely change how
              you approach each round."
            </p>
            <div className="flex items-center gap-4">
              <img src={avatarLoren} alt="Loren Co" className="h-12 w-12 rounded-full object-cover" />
              <div>
                <p className="font-black uppercase">LOREN CO</p>
                <p>Diamond 2</p>
              </div>
            </div>
          </div>
          <div className="bg-black/20 backdrop-blur p-8 border border-white/20">
            <p className="leading-relaxed mb-8">
              "The gunplay is unmatched. Clean, precise, and rewards actual aim
              skill."
            </p>
            <div className="flex items-center gap-4">
              <img src={avatarLevi} alt="Levi Co" className="h-12 w-12 rounded-full object-cover" />
              <div>
                <p className="font-black uppercase">LEVI CO</p>
                <p>Immortal 1</p>
              </div>
            </div>
          </div>
          <div className="bg-black/20 backdrop-blur p-8 border border-white/20">
            <p className="leading-relaxed mb-8">
              "Best free-to-play shooter out there. The agent variety keeps it
              fresh every season."
            </p>
            <div className="flex items-center gap-4">
              <img src={avatarLeigh} alt="Leigh Co" className="h-12 w-12 rounded-full object-cover" />
              <div>
                <p className="font-black uppercase">LEIGH CO</p>
                <p>Ascendant 3</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section
        id="news"
        className="px-6 md:px-16 py-20 text-center bg-zinc-950"
      >
        <span id="play"></span>
        <h2 className="text-3xl font-black uppercase mb-6">Ready To Drop In?</h2>
        <p className="text-zinc-300 text-lg max-w-xl mx-auto mb-10">
          Download now and join millions of players in the fight for Radiant.
        </p>
        <a
          className="inline-block bg-red-600 text-white px-10 py-3 font-bold uppercase tracking-wide hover:bg-red-700 transition"
          href="#"
        >
          Download Now
        </a>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="bg-black text-zinc-400 px-6 md:px-16 py-12 border-t border-zinc-800">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white text-2xl font-black uppercase mb-4">
              Valorant
            </h3>
            <p>A 5v5 tactical shooter from Riot Games.</p>
          </div>
          <div>
            <h3 className="text-white font-black uppercase mb-4">Game</h3>
            <ul className="space-y-3">
              <li>
                <a className="hover:text-red-500" href="#agents">
                  Agents
                </a>
              </li>
              <li>
                <a className="hover:text-red-500" href="#maps">
                  Maps
                </a>
              </li>
              <li>
                <a className="hover:text-red-500" href="#ranked">
                  Ranked
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-black uppercase mb-4">Resources</h3>
            <ul className="space-y-3">
              <li>
                <a className="hover:text-red-500" href="#">
                  Patch Notes
                </a>
              </li>
              <li>
                <a className="hover:text-red-500" href="#">
                  Esports
                </a>
              </li>
              <li>
                <a className="hover:text-red-500" href="#">
                  Support
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-black uppercase mb-4">Contact</h3>
            <p className="mb-3">support@valorant.com</p>
            <p className="mb-3">Riot Games Inc.</p>
            <p>Los Angeles, CA</p>
          </div>
        </div>
        <div className="border-t border-zinc-800 pt-6 text-center text-sm text-zinc-600">
          © 2026 Riot Games, Inc. Fan-made practice project — not affiliated
          with Riot Games.
        </div>
      </footer>
    </div>
  );
}

export default App;
