import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ChevronRight,
  Cpu,
  Gamepad2,
  Github,
  HardDrive,
  MemoryStick,
  Monitor,
  Search,
  Shield,
  Star,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Variant_A_AA_AAA } from "./backend.d";
import type { Game, Tier } from "./backend.d";
import { GAME_SEEDS } from "./data/games";
import { useActor } from "./hooks/useActor";

const FEATURED_SKELETON_KEYS = ["fs1", "fs2", "fs3", "fs4", "fs5"];
const GRID_SKELETON_KEYS = ["gs1", "gs2", "gs3", "gs4", "gs5", "gs6"];

// ─── Helpers ────────────────────────────────────────────────────────────────
function CategoryBadge({ cat }: { cat: Variant_A_AA_AAA }) {
  const cls =
    cat === Variant_A_AA_AAA.AAA
      ? "badge-aaa"
      : cat === Variant_A_AA_AAA.AA
        ? "badge-aa"
        : "badge-a";
  return (
    <span
      className={`${cls} text-xs font-orbitron font-bold px-2 py-0.5 rounded`}
    >
      {cat}
    </span>
  );
}

function TierBadge({ tier }: { tier: "low" | "medium" | "high" | null }) {
  if (!tier)
    return (
      <span className="text-muted-foreground text-xs">Not Compatible</span>
    );
  const cls =
    tier === "high"
      ? "tier-high"
      : tier === "medium"
        ? "tier-medium"
        : "tier-low";
  const label =
    tier === "high" ? "HIGH END" : tier === "medium" ? "MEDIUM END" : "LOW END";
  return (
    <span
      className={`${cls} text-xs font-orbitron font-bold px-2 py-0.5 rounded`}
    >
      {label}
    </span>
  );
}

function SpecRow({
  icon: Icon,
  label,
  value,
}: { icon: React.FC<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2 py-1.5 border-b border-border last:border-0">
      <Icon className="w-3.5 h-3.5 mt-0.5 text-[#00D7FF] shrink-0" />
      <div className="min-w-0">
        <span className="text-muted-foreground text-xs uppercase tracking-wider">
          {label}
        </span>
        <p className="text-foreground text-xs font-medium truncate">{value}</p>
      </div>
    </div>
  );
}

// ─── GameCard ────────────────────────────────────────────────────────────────
function GameCard({ game, index }: { game: Game; index: number }) {
  const [activeTier, setActiveTier] = useState<"low" | "medium" | "high">(
    "low",
  );
  const specs = game[activeTier];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className="card-gaming rounded-lg p-4 flex flex-col gap-3"
      data-ocid={`games.item.${index + 1}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-orbitron font-bold text-sm text-foreground leading-tight truncate">
            {game.name}
          </h3>
        </div>
        <CategoryBadge cat={game.category} />
      </div>

      <div className="flex gap-1">
        {(["low", "medium", "high"] as const).map((tier) => (
          <button
            key={tier}
            type="button"
            onClick={() => setActiveTier(tier)}
            data-ocid="games.tab"
            className={`flex-1 text-xs font-rajdhani font-semibold py-1 rounded transition-all uppercase tracking-wide ${
              activeTier === tier
                ? tier === "high"
                  ? "tier-high"
                  : tier === "medium"
                    ? "tier-medium"
                    : "tier-low"
                : "text-muted-foreground bg-muted/30 border border-border hover:border-primary/40"
            }`}
          >
            {tier}
          </button>
        ))}
      </div>

      <div className="space-y-0">
        <SpecRow icon={Monitor} label="GPU" value={specs.gpu} />
        <SpecRow icon={Cpu} label="CPU" value={specs.cpu} />
        <SpecRow
          icon={MemoryStick}
          label="RAM"
          value={`${specs.ram.toString()} GB`}
        />
        <SpecRow
          icon={HardDrive}
          label="Storage"
          value={`${specs.storage.toString()} GB`}
        />
      </div>
    </motion.div>
  );
}

// ─── FeaturedCard ──────────────────────────────────────────────────────────
const FEATURED_GAMES = [
  "GTA V",
  "Red Dead Redemption 2",
  "Cyberpunk 2077",
  "Forza Horizon 5",
  "Elden Ring",
];

const GAME_COLORS: Record<string, string> = {
  "GTA V": "from-yellow-900/40 to-yellow-800/20",
  "Red Dead Redemption 2": "from-red-900/40 to-red-800/20",
  "Cyberpunk 2077": "from-yellow-600/40 to-pink-900/20",
  "Forza Horizon 5": "from-blue-900/40 to-cyan-900/20",
  "Elden Ring": "from-amber-900/40 to-amber-800/20",
};

function FeaturedCard({
  game,
  onViewSpecs,
}: { game: Game; onViewSpecs: (name: string) => void }) {
  const gradient =
    GAME_COLORS[game.name] ?? "from-slate-900/40 to-slate-800/20";
  return (
    <button
      type="button"
      className={`card-gaming rounded-xl p-5 flex flex-col gap-3 min-w-[220px] bg-gradient-to-br ${gradient} cursor-pointer text-left`}
      onClick={() => onViewSpecs(game.name)}
      data-ocid="featured.button"
    >
      <div className="flex items-center gap-2">
        <Gamepad2 className="w-5 h-5 text-[#00D7FF]" />
        <CategoryBadge cat={game.category} />
      </div>
      <h3 className="font-orbitron font-bold text-base text-foreground leading-tight">
        {game.name}
      </h3>
      <div className="text-xs text-muted-foreground font-rajdhani">
        Min RAM: {game.low.ram.toString()} GB · Storage:{" "}
        {game.low.storage.toString()} GB
      </div>
      <span className="btn-cyan text-xs font-orbitron py-1.5 px-3 rounded flex items-center gap-1 w-fit">
        View Specs <ChevronRight className="w-3 h-3" />
      </span>
    </button>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────
export default function App() {
  const { actor, isFetching: actorFetching } = useActor();
  const queryClient = useQueryClient();
  const actorReady = !!actor && !actorFetching;

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Game[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [filterCat, setFilterCat] = useState<"All" | "AAA" | "AA" | "A">("All");
  const [searchDebounce, setSearchDebounce] = useState("");

  // Rig check form
  const [gpu, setGpu] = useState("");
  const [cpu, setCpu] = useState("");
  const [ramInput, setRamInput] = useState("");
  const [storageInput, setStorageInput] = useState("");
  const [rigResults, setRigResults] = useState<Array<
    [Game, Tier | null]
  > | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const [seeded, setSeeded] = useState(false);

  const gamesRef = useRef<HTMLElement>(null);
  const rigRef = useRef<HTMLElement>(null);

  // Seed mutation
  const seedMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      const existing = await actor.getAllGames();
      if (existing.length > 0) return;
      await Promise.all(
        GAME_SEEDS.map((g) =>
          actor.addGame(g.name, g.category, g.low, g.medium, g.high),
        ),
      );
    },
    onSuccess: () => {
      setSeeded(true);
      queryClient.invalidateQueries({ queryKey: ["games"] });
    },
  });

  // Trigger seed once actor is ready
  useEffect(() => {
    if (actorReady && !seeded && !seedMutation.isPending) {
      seedMutation.mutate();
    }
  }, [actorReady, seeded, seedMutation]);

  // Fetch all games
  const gamesQuery = useQuery<Game[]>({
    queryKey: ["games"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllGames();
    },
    enabled: actorReady && seeded,
  });

  const games = gamesQuery.data ?? [];
  const loading = !actorReady || seedMutation.isPending || gamesQuery.isLoading;

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => setSearchDebounce(searchQuery), 300);
    return () => clearTimeout(t);
  }, [searchQuery]);

  useEffect(() => {
    if (!searchDebounce.trim() || !actor) {
      setSearchResults([]);
      return;
    }
    actor.searchGames(searchDebounce).then(setSearchResults);
  }, [searchDebounce, actor]);

  const filtered = games.filter(
    (g) => filterCat === "All" || g.category === filterCat,
  );

  const featured = games.filter((g) => FEATURED_GAMES.includes(g.name));

  function handleViewSpecs(name: string) {
    setHighlighted(name);
    setFilterCat("All");
    gamesRef.current?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => setHighlighted(null), 3000);
  }

  async function handleAnalyze() {
    if (!ramInput || !storageInput || !actor) return;
    setAnalyzing(true);
    try {
      const results = await actor.checkCompatibility(
        BigInt(ramInput),
        BigInt(storageInput),
      );
      setRigResults(results);
    } finally {
      setAnalyzing(false);
    }
  }

  return (
    <div className="min-h-screen bg-background hex-bg circuit-bg">
      {/* ─── Navbar ─────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-border backdrop-blur-md bg-background/80">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <Gamepad2 className="w-6 h-6 text-[#00D7FF] shrink-0" />
            <div className="flex flex-col leading-none">
              <span className="font-orbitron font-bold text-base text-foreground tracking-wider">
                Game{" "}
                <span className="text-[#00D7FF] glow-cyan-text">
                  Specifications
                </span>
              </span>
              <span className="font-rajdhani text-[10px] text-muted-foreground tracking-[0.2em] uppercase">
                by ANMOL
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {["Home", "Games", "About"].map((link) => (
              <button
                key={link}
                type="button"
                onClick={() => {
                  if (link === "Games")
                    gamesRef.current?.scrollIntoView({ behavior: "smooth" });
                  else if (link === "Home")
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  else rigRef.current?.scrollIntoView({ behavior: "smooth" });
                }}
                data-ocid="nav.link"
                className="font-rajdhani font-semibold text-sm text-muted-foreground hover:text-[#00D7FF] transition-colors tracking-wide uppercase"
              >
                {link}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn-cyan font-orbitron text-xs px-4 py-2 rounded"
            data-ocid="nav.primary_button"
            onClick={() =>
              rigRef.current?.scrollIntoView({ behavior: "smooth" })
            }
          >
            CHECK RIG
          </button>
        </nav>
      </header>

      <main>
        {/* ─── Hero ──────────────────────────────────────────── */}
        <section
          className="relative overflow-hidden py-24 sm:py-32"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(7,12,18,0.6) 0%, rgba(7,12,18,0.95) 100%), url('/assets/generated/gaming-hero-bg.dim_1920x600.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="max-w-4xl mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 border border-[#00D7FF]/30 rounded-full px-4 py-1.5 mb-6 bg-[#00D7FF]/5">
                <Zap className="w-3.5 h-3.5 text-[#00D7FF]" />
                <span className="font-rajdhani text-sm text-[#00D7FF] font-semibold tracking-wider uppercase">
                  PC Gaming Requirements
                </span>
              </div>
            </motion.div>

            {/* App name & author credit in hero */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mb-5"
            >
              <p className="font-orbitron font-bold text-lg sm:text-xl tracking-widest text-[#00D7FF] glow-cyan-text uppercase">
                Game Specifications
              </p>
              <p className="font-rajdhani text-sm text-muted-foreground tracking-[0.25em] uppercase mt-0.5">
                by ANMOL
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-orbitron font-black text-4xl sm:text-6xl lg:text-7xl text-foreground leading-none mb-4"
            >
              CAN YOUR PC
              <br />
              <span className="text-[#00D7FF] glow-cyan-text">RUN IT?</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-rajdhani text-lg text-muted-foreground mb-10 max-w-xl mx-auto"
            >
              Check system requirements for 15+ AAA, AA, and indie games. Find
              out if your rig can handle Low, Medium, or High-end graphics.
            </motion.p>

            {/* Search */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative max-w-xl mx-auto"
            >
              <div className="relative flex items-center">
                <Search className="absolute left-4 w-5 h-5 text-[#00D7FF] pointer-events-none" />
                <Input
                  id="hero-search"
                  placeholder="Search games... (e.g. Cyberpunk, Valorant)"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => setSearchOpen(true)}
                  onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
                  data-ocid="hero.search_input"
                  className="pl-12 pr-4 py-4 h-14 bg-card/80 border-[#00D7FF]/30 text-foreground placeholder:text-muted-foreground focus:border-[#00D7FF] focus:ring-[#00D7FF] font-rajdhani text-base rounded-xl"
                  style={{
                    boxShadow: searchQuery
                      ? "0 0 20px rgba(0,215,255,0.25)"
                      : undefined,
                  }}
                />
              </div>

              <AnimatePresence>
                {searchOpen && searchResults.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute top-full mt-2 w-full bg-popover border border-[#00D7FF]/20 rounded-xl overflow-hidden z-50 shadow-cyan-glow"
                  >
                    {searchResults.map((g) => (
                      <button
                        key={g.name}
                        type="button"
                        className="w-full px-4 py-3 flex items-center gap-3 hover:bg-[#00D7FF]/10 transition-colors text-left"
                        onClick={() => {
                          setSearchQuery("");
                          setSearchOpen(false);
                          handleViewSpecs(g.name);
                        }}
                      >
                        <Gamepad2 className="w-4 h-4 text-[#00D7FF]" />
                        <span className="font-rajdhani font-semibold text-foreground">
                          {g.name}
                        </span>
                        <CategoryBadge cat={g.category} />
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* ─── Featured Strip ─────────────────────────────────── */}
        <section className="py-12 border-b border-border">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center gap-3 mb-6">
              <Star className="w-5 h-5 text-[#00D7FF]" />
              <h2 className="font-orbitron font-bold text-xl text-foreground tracking-wider uppercase">
                Featured Games
              </h2>
            </div>
            {loading ? (
              <div className="flex gap-4 overflow-x-auto pb-2">
                {FEATURED_SKELETON_KEYS.map((k) => (
                  <Skeleton key={k} className="h-44 w-56 shrink-0 rounded-xl" />
                ))}
              </div>
            ) : (
              <div className="flex gap-4 overflow-x-auto pb-4">
                {featured.length > 0
                  ? featured.map((g) => (
                      <FeaturedCard
                        key={g.name}
                        game={g}
                        onViewSpecs={handleViewSpecs}
                      />
                    ))
                  : FEATURED_GAMES.map((name) => (
                      <div
                        key={name}
                        className="card-gaming rounded-xl p-5 min-w-[220px] flex flex-col gap-3 animate-pulse"
                      >
                        <div className="h-4 bg-muted rounded w-3/4" />
                        <div className="h-3 bg-muted rounded w-1/2" />
                      </div>
                    ))}
              </div>
            )}
          </div>
        </section>

        {/* ─── Check Your Rig ─────────────────────────────────── */}
        <section
          ref={rigRef as React.RefObject<HTMLElement>}
          className="py-16 border-b border-border"
        >
          <div className="max-w-3xl mx-auto px-4">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 mb-3">
                <Shield className="w-5 h-5 text-[#00D7FF]" />
                <h2 className="font-orbitron font-bold text-2xl sm:text-3xl text-foreground tracking-wider uppercase">
                  Check Your Rig
                </h2>
              </div>
              <p className="font-rajdhani text-muted-foreground">
                Enter your PC specs to see which games and graphics tiers you
                can run.
              </p>
            </div>

            <div className="card-gaming rounded-2xl p-6 sm:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label
                    htmlFor="rig-gpu"
                    className="font-orbitron text-xs text-[#00D7FF] uppercase tracking-wider mb-2 block"
                  >
                    GPU Model
                  </label>
                  <Input
                    id="rig-gpu"
                    placeholder="e.g. RTX 3070, GTX 1060"
                    value={gpu}
                    onChange={(e) => setGpu(e.target.value)}
                    data-ocid="rig.input"
                    className="bg-input border-border text-foreground placeholder:text-muted-foreground font-rajdhani"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rig-cpu"
                    className="font-orbitron text-xs text-[#00D7FF] uppercase tracking-wider mb-2 block"
                  >
                    Intel / Ryzen CPU
                  </label>
                  <Input
                    id="rig-cpu"
                    placeholder="e.g. Intel i7-9700 / Ryzen 5 5600"
                    value={cpu}
                    onChange={(e) => setCpu(e.target.value)}
                    data-ocid="rig.input"
                    className="bg-input border-border text-foreground placeholder:text-muted-foreground font-rajdhani"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rig-ram"
                    className="font-orbitron text-xs text-[#00D7FF] uppercase tracking-wider mb-2 block"
                  >
                    RAM (GB)
                  </label>
                  <Input
                    id="rig-ram"
                    type="number"
                    placeholder="e.g. 16"
                    value={ramInput}
                    onChange={(e) => setRamInput(e.target.value)}
                    data-ocid="rig.input"
                    className="bg-input border-border text-foreground placeholder:text-muted-foreground font-rajdhani"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rig-storage"
                    className="font-orbitron text-xs text-[#00D7FF] uppercase tracking-wider mb-2 block"
                  >
                    Storage (GB)
                  </label>
                  <Input
                    id="rig-storage"
                    type="number"
                    placeholder="e.g. 500"
                    value={storageInput}
                    onChange={(e) => setStorageInput(e.target.value)}
                    data-ocid="rig.input"
                    className="bg-input border-border text-foreground placeholder:text-muted-foreground font-rajdhani"
                  />
                </div>
              </div>

              <Button
                className="w-full btn-cyan font-orbitron text-sm py-3 h-auto rounded-lg tracking-wider"
                onClick={handleAnalyze}
                disabled={analyzing || !ramInput || !storageInput || !actor}
                data-ocid="rig.submit_button"
              >
                {analyzing ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    ANALYZING...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Zap className="w-4 h-4" /> ANALYZE MY PC
                  </span>
                )}
              </Button>

              <AnimatePresence>
                {rigResults !== null && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 overflow-hidden"
                    data-ocid="rig.success_state"
                  >
                    <h3 className="font-orbitron text-sm font-bold text-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-[#00D7FF]" /> Compatibility
                      Results
                    </h3>
                    <div className="space-y-2">
                      {rigResults.map(([game, tier], i) => (
                        <div
                          key={game.name}
                          className="flex items-center justify-between p-3 rounded-lg bg-muted/20 border border-border"
                          data-ocid={`rig.item.${i + 1}`}
                        >
                          <div className="flex items-center gap-2">
                            <Gamepad2 className="w-3.5 h-3.5 text-[#00D7FF]" />
                            <span className="font-rajdhani font-semibold text-sm text-foreground">
                              {game.name}
                            </span>
                            <CategoryBadge cat={game.category} />
                          </div>
                          <TierBadge tier={tier} />
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* ─── Games Grid ─────────────────────────────────────── */}
        <section
          ref={gamesRef as React.RefObject<HTMLElement>}
          className="py-16"
        >
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="font-orbitron font-black text-2xl sm:text-4xl text-foreground tracking-wider uppercase mb-2">
                Game Requirements
                <span className="text-[#00D7FF] glow-cyan-text"> Database</span>
              </h2>
              <p className="font-rajdhani text-muted-foreground">
                Browse Low / Medium / High end specs for all games
              </p>
            </div>

            <div className="flex justify-center gap-2 mb-8 flex-wrap">
              {(["All", "AAA", "AA", "A"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilterCat(cat)}
                  data-ocid="games.tab"
                  className={`font-orbitron text-xs font-bold px-5 py-2 rounded-full transition-all uppercase tracking-wider border ${
                    filterCat === cat
                      ? "btn-cyan border-transparent"
                      : "border-[#00D7FF]/20 text-muted-foreground hover:border-[#00D7FF]/40 hover:text-foreground"
                  }`}
                >
                  {cat === "All" ? "All Games" : `${cat} Games`}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {GRID_SKELETON_KEYS.map((k) => (
                  <Skeleton
                    key={k}
                    className="h-64 rounded-lg"
                    data-ocid="games.loading_state"
                  />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div
                className="text-center py-16 text-muted-foreground font-rajdhani"
                data-ocid="games.empty_state"
              >
                No games found.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((g, i) => (
                  <div
                    key={g.name}
                    className={
                      highlighted === g.name
                        ? "ring-2 ring-[#00D7FF] rounded-lg"
                        : ""
                    }
                  >
                    <GameCard game={g} index={i} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* ─── Footer ─────────────────────────────────────────── */}
      <footer className="border-t border-border py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <Gamepad2 className="w-5 h-5 text-[#00D7FF] shrink-0" />
            <div className="flex flex-col leading-none">
              <span className="font-orbitron font-bold text-sm text-foreground tracking-wider">
                Game <span className="text-[#00D7FF]">Specifications</span>
              </span>
              <span className="font-rajdhani text-[10px] text-muted-foreground tracking-[0.2em] uppercase">
                by ANMOL
              </span>
            </div>
          </div>

          <p className="font-rajdhani text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00D7FF] hover:underline"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex items-center gap-1 text-xs text-muted-foreground font-rajdhani">
            <Github className="w-3.5 h-3.5" />
            <span>15+ Games · PC Requirements</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
