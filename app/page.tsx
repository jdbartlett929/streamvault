"use client";

import { useMemo, useState } from "react";

type Movie = {
  id: number;
  title: string;
  genre: string;
  year: number;
  rating: string;
  duration: string;
  match: number;
  tag: string;
  description: string;
  accent: string;
  poster: string;
};

const movies: Movie[] = [
  {
    id: 1,
    title: "Shadow Protocol",
    genre: "Action",
    year: 2026,
    rating: "PG-13",
    duration: "2h 08m",
    match: 98,
    tag: "Featured",
    description:
      "A former intelligence analyst uncovers a hidden cyber operation before it shuts down an entire city.",
    accent: "from-red-600 via-rose-500 to-orange-400",
    poster:
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "Neon District",
    genre: "Sci-Fi",
    year: 2025,
    rating: "PG-13",
    duration: "1h 55m",
    match: 94,
    tag: "Trending",
    description:
      "In a futuristic city powered by artificial intelligence, one programmer discovers the system is watching everyone.",
    accent: "from-cyan-500 via-blue-600 to-violet-700",
    poster:
      "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    title: "Final Signal",
    genre: "Thriller",
    year: 2024,
    rating: "R",
    duration: "1h 48m",
    match: 91,
    tag: "New",
    description:
      "A mysterious emergency broadcast sends a group of strangers on a race to stop a national disaster.",
    accent: "from-yellow-400 via-orange-500 to-red-700",
    poster:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    title: "The Last Colony",
    genre: "Sci-Fi",
    year: 2026,
    rating: "PG-13",
    duration: "2h 15m",
    match: 96,
    tag: "Popular",
    description:
      "A crew on Mars must survive after their base loses contact with Earth during a solar storm.",
    accent: "from-purple-500 via-fuchsia-600 to-pink-600",
    poster:
      "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    title: "Code Black",
    genre: "Cybersecurity",
    year: 2025,
    rating: "PG-13",
    duration: "1h 52m",
    match: 97,
    tag: "Top Pick",
    description:
      "A young developer traces a ransomware attack and finds a threat larger than anyone expected.",
    accent: "from-emerald-400 via-teal-500 to-cyan-600",
    poster:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    title: "Night Run",
    genre: "Action",
    year: 2023,
    rating: "PG-13",
    duration: "1h 44m",
    match: 89,
    tag: "Watch Again",
    description:
      "A getaway driver has one night to clear his name before the city closes in around him.",
    accent: "from-zinc-500 via-neutral-700 to-black",
    poster:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 7,
    title: "Deep Orbit",
    genre: "Adventure",
    year: 2026,
    rating: "PG",
    duration: "2h 04m",
    match: 93,
    tag: "New Release",
    description:
      "A rescue pilot travels beyond the moon to recover a lost research crew.",
    accent: "from-indigo-500 via-blue-700 to-slate-950",
    poster:
      "https://images.unsplash.com/photo-1517602302552-471fe67acf66?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 8,
    title: "Zero Hour",
    genre: "Thriller",
    year: 2024,
    rating: "PG-13",
    duration: "1h 39m",
    match: 90,
    tag: "Suspense",
    description:
      "A security team has sixty minutes to stop a breach that could expose millions of people.",
    accent: "from-red-700 via-black to-zinc-900",
    poster:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80",
  },
];

const genres = ["All", "Action", "Sci-Fi", "Thriller", "Cybersecurity", "Adventure"];

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [watchlist, setWatchlist] = useState<number[]>([1, 5]);

  const featured = movies[0];

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesGenre = selectedGenre === "All" || movie.genre === selectedGenre;
      const matchesSearch =
        movie.title.toLowerCase().includes(search.toLowerCase()) ||
        movie.genre.toLowerCase().includes(search.toLowerCase()) ||
        movie.description.toLowerCase().includes(search.toLowerCase());

      return matchesGenre && matchesSearch;
    });
  }, [search, selectedGenre]);

  function toggleWatchlist(id: number) {
    setWatchlist((current) =>
      current.includes(id)
        ? current.filter((movieId) => movieId !== id)
        : [...current, id]
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-black/70 px-6 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-black tracking-tight text-red-600">
              StreamVault
            </h1>

            <div className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
              <a className="hover:text-white" href="#home">Home</a>
              <a className="hover:text-white" href="#trending">Trending</a>
              <a className="hover:text-white" href="#watchlist">Watchlist</a>
              <a className="hover:text-white" href="#search">Browse</a>
            </div>
          </div>

          <div className="hidden items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 sm:flex">
            <span className="h-2 w-2 rounded-full bg-green-400"></span>
            Portfolio Demo
          </div>
        </div>
      </nav>

      <section
        id="home"
        className={`relative flex min-h-[760px] items-center overflow-hidden bg-gradient-to-br ${featured.accent}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.22),transparent_28%),linear-gradient(to_right,rgba(0,0,0,0.95),rgba(0,0,0,0.55),rgba(0,0,0,0.2))]" />
        <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#050505] to-transparent" />

        <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-6 pt-28 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex rounded-full border border-red-500/40 bg-red-600/20 px-4 py-2 text-sm font-bold text-red-100">
              Now Streaming
            </div>

            <h2 className="max-w-3xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
              {featured.title}
            </h2>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm font-semibold text-zinc-200">
              <span className="text-green-400">{featured.match}% Match</span>
              <span>{featured.year}</span>
              <span className="rounded border border-white/30 px-2 py-0.5">
                {featured.rating}
              </span>
              <span>{featured.duration}</span>
              <span className="rounded-full bg-white/15 px-3 py-1">
                {featured.genre}
              </span>
            </div>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-200">
              {featured.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-md bg-white px-8 py-3 font-bold text-black transition hover:bg-zinc-200">
                ▶ Play Demo
              </button>

              <button
                onClick={() => toggleWatchlist(featured.id)}
                className="rounded-md bg-zinc-700/80 px-8 py-3 font-bold text-white transition hover:bg-zinc-600"
              >
                {watchlist.includes(featured.id) ? "✓ In Watchlist" : "+ My List"}
              </button>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative rounded-[2rem] border border-white/20 bg-black/35 p-5 shadow-2xl backdrop-blur-xl">
              <div className="relative h-[430px] overflow-hidden rounded-[1.5rem] p-8">
                <img
                  src={featured.poster}
                  alt={`${featured.title} cover`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div className="flex justify-between">
                    <span className="rounded-full bg-black/40 px-4 py-2 text-sm font-bold">
                      {featured.tag}
                    </span>
                    <span className="rounded-full bg-red-600 px-4 py-2 text-sm font-bold">
                      HD
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.35em] text-white/70">
                      Original Film
                    </p>
                    <h3 className="mt-2 text-5xl font-black">{featured.title}</h3>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-8 -left-8 rounded-2xl border border-white/10 bg-black/80 p-5 shadow-xl backdrop-blur-xl">
                <p className="text-sm text-zinc-400">Current Risk Theme</p>
                <p className="text-2xl font-black text-red-500">Cyber Thriller</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="search" className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-red-500">
              Browse Library
            </p>
            <h2 className="mt-2 text-3xl font-black">Find something to watch</h2>
          </div>

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search movies, genres, or keywords..."
            className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-red-500 md:max-w-md"
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                selectedGenre === genre
                  ? "bg-red-600 text-white"
                  : "bg-white/10 text-zinc-300 hover:bg-white/20"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </section>

      <MovieRow
        title="Trending Now"
        movies={filteredMovies}
        watchlist={watchlist}
        toggleWatchlist={toggleWatchlist}
      />

      <MovieRow
        title="Cybersecurity Picks"
        movies={movies.filter((movie) =>
          ["Cybersecurity", "Thriller", "Sci-Fi"].includes(movie.genre)
        )}
        watchlist={watchlist}
        toggleWatchlist={toggleWatchlist}
      />

      <section id="watchlist" className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-red-500">
              Saved Titles
            </p>
            <h2 className="mt-2 text-3xl font-black">My Watchlist</h2>
          </div>
          <p className="text-sm text-zinc-400">{watchlist.length} saved</p>
        </div>

        {watchlist.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-zinc-400">
            Your watchlist is empty. Add a movie from the library.
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {movies
              .filter((movie) => watchlist.includes(movie.id))
              .map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  saved={watchlist.includes(movie.id)}
                  onToggle={() => toggleWatchlist(movie.id)}
                />
              ))}
          </div>
        )}
      </section>

      <footer className="border-t border-white/10 px-6 py-10 text-center text-sm text-zinc-500">
        StreamVault — Next.js, TypeScript, Tailwind CSS portfolio streaming dashboard.
      </footer>
    </main>
  );
}

function MovieRow({
  title,
  movies,
  watchlist,
  toggleWatchlist,
}: {
  title: string;
  movies: Movie[];
  watchlist: number[];
  toggleWatchlist: (id: number) => void;
}) {
  return (
    <section id="trending" className="mx-auto max-w-7xl px-6 py-8">
      <div className="mb-5 flex items-end justify-between">
        <h2 className="text-3xl font-black">{title}</h2>
        <p className="text-sm text-zinc-500">{movies.length} titles</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            saved={watchlist.includes(movie.id)}
            onToggle={() => toggleWatchlist(movie.id)}
          />
        ))}
      </div>
    </section>
  );
}

function MovieCard({
  movie,
  saved,
  onToggle,
}: {
  movie: Movie;
  saved: boolean;
  onToggle: () => void;
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-xl transition duration-300 hover:-translate-y-2 hover:border-red-500/60">
      <div className="relative h-72 overflow-hidden bg-zinc-900">
        <img
          src={movie.poster}
          alt={`${movie.title} cover`}
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

        <div className="relative z-10 flex h-full flex-col justify-between p-5">
          <div className="flex justify-between">
            <span className="rounded-full bg-black/45 px-3 py-1 text-xs font-bold">
              {movie.tag}
            </span>
            <button
              onClick={onToggle}
              className="rounded-full bg-black/55 px-3 py-1 text-sm font-black transition hover:bg-black"
            >
              {saved ? "✓" : "+"}
            </button>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/70">
              {movie.genre}
            </p>
            <h3 className="mt-2 text-3xl font-black leading-tight">{movie.title}</h3>
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-zinc-400">
          <span className="text-green-400">{movie.match}% Match</span>
          <span>{movie.year}</span>
          <span className="rounded border border-white/20 px-1.5">{movie.rating}</span>
          <span>{movie.duration}</span>
        </div>

        <p className="mt-3 line-clamp-3 text-sm leading-6 text-zinc-400">
          {movie.description}
        </p>

        <button className="mt-5 w-full rounded-lg bg-white px-4 py-2.5 text-sm font-black text-black transition hover:bg-red-600 hover:text-white">
          View Details
        </button>
      </div>
    </article>
  );
}