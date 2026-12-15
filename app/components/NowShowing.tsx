"use client";

import WillReturn from "./WillReturn";

let nowShowingPreview = false;
let previewListeners: ((preview: boolean) => void)[] = [];

export function setNowShowingPreview(preview: boolean) {
  nowShowingPreview = preview;
  previewListeners.forEach((fn) => fn(preview));
}

export function getNowShowingPreview() {
  return nowShowingPreview;
}

export function subscribeNowShowingPreview(fn: (preview: boolean) => void) {
  previewListeners.push(fn);
  return () => {
    previewListeners = previewListeners.filter((l) => l !== fn);
  };
}

interface CinemaRelease {
  id: string;
  name: string;
  poster: string;
  logo: string;
  logoAlt: string;
  logoPlateClass: string;
  logoImgClass: string;
  formats: string;
  url: string;
}

const INDONESIAN_CINEMAS: CinemaRelease[] = [
  {
    id: "xxi",
    name: "Cinema XXI",
    poster: "/posters/tixid-doomsday.webp",
    logo: "/logos/xxi.svg",
    logoAlt: "Cinema XXI",
    logoPlateClass: "bg-transparent px-0 py-0.5",
    logoImgClass: "h-4 sm:h-[18px] w-auto",
    formats: "Infinity Vision · 2D · The Premiere",
    url: "https://21cineplex.com",
  },
  {
    id: "cgv",
    name: "CGV Cinemas",
    poster: "/posters/cgv-fs.jpg",
    logo: "/logos/cgv.svg",
    logoAlt: "CGV Cinemas Indonesia",
    logoPlateClass: "bg-white rounded px-2 py-1",
    logoImgClass: "h-4 sm:h-[18px] w-auto",
    formats: "ScreenX · Infinity Vision · 4DX",
    url: "https://www.cgv.id/en/movies/info/26082500",
  },
  {
    id: "cinepolis",
    name: "Cinépolis",
    poster: "/posters/cgv-infinity.jpg",
    logo: "/logos/cinepolis.svg",
    logoAlt: "Cinépolis Indonesia",
    logoPlateClass: "bg-white rounded px-2 py-1",
    logoImgClass: "h-3.5 sm:h-4 w-auto",
    formats: "Macro XE · VIP · 2D",
    url: "https://cinepolis.co.id",
  },
  {
    id: "kcm",
    name: "KCM (Kota Cinema Mall)",
    poster: "/posters/official-ver41.jpg",
    logo: "/logos/kcm.svg",
    logoAlt: "Kota Cinema Mall (KCM)",
    logoPlateClass: "bg-white rounded px-2 py-1",
    logoImgClass: "h-4 sm:h-[18px] w-auto",
    formats: "2D · Regular",
    url: "https://bioskopkcm.com/",
  },
];

export default function NowShowing() {
  return (
    <div className="now-showing-scroll absolute inset-0 z-20 overflow-y-auto px-4 py-8 sm:px-6 sm:py-10 flex flex-col items-center justify-start sm:justify-center bg-[radial-gradient(ellipse_at_center,rgba(5,7,6,0.78)_0%,rgba(5,7,6,0.48)_70%,rgba(5,7,6,0.65)_100%)]">
      {/* Marvel Studios Theatrical Title Lockup */}
      <header className="text-center mb-6 sm:mb-8 max-w-3xl">
        <div className="inline-flex items-center justify-center gap-2 mb-2.5 select-none">
          <span className="font-marvel bg-[#ED1D24] text-white text-sm sm:text-base leading-none tracking-[0.06em] px-2 py-1 uppercase">
            MARVEL
          </span>
          <span className="font-condensed text-sm sm:text-base font-semibold tracking-[0.28em] text-[#F3F6F4] uppercase">
            STUDIOS
          </span>
        </div>

        <h1
          className="font-marvel text-[clamp(2rem,5.2vw,3.75rem)] leading-[0.98] text-[#F3F6F4] tracking-[0.06em] uppercase [text-wrap:balance]"
          style={{ textShadow: "0 4px 20px rgba(0, 0, 0, 0.9)" }}
        >
          Avengers: Doomsday
          <span className="block text-[0.58em] tracking-[0.14em] text-emerald-200 mt-1.5">
            Now Showing In Theaters
          </span>
        </h1>

        <p
          className="font-condensed mt-2.5 text-sm sm:text-base font-semibold tracking-[0.2em] uppercase text-[#DCE5DF]"
          style={{ textShadow: "0 2px 10px rgba(0, 0, 0, 0.95)" }}
        >
          Bioskop Indonesia · Tayang Mulai 16 Desember 2026
        </p>
      </header>

      {/* Indonesian Cinema Poster Gallery */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 w-full max-w-5xl">
        {INDONESIAN_CINEMAS.map((cinema, index) => (
          <a
            key={cinema.id}
            href={cinema.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ animationDelay: `${index * 45}ms` }}
            className="cinema-card cinema-card-enter group flex flex-col rounded-xl overflow-hidden bg-[#0A0E0C] border border-white/15 transition-[transform,border-color] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            {/* Unobstructed Official Poster */}
            <div className="relative aspect-[2/3] w-full overflow-hidden bg-zinc-950">
              <img
                src={cinema.poster}
                alt={`Poster Avengers: Doomsday di ${cinema.name}`}
                className="cinema-poster w-full h-full object-cover transition-transform duration-300 ease-out"
              />
            </div>

            {/* Dedicated Cinema Brand & Format Plate */}
            <div className="px-3 py-3 sm:px-3.5 sm:py-3.5 flex flex-col items-start gap-2 bg-[#0A0E0C] border-t border-white/10">
              <div className={`inline-flex items-center ${cinema.logoPlateClass}`}>
                <img
                  src={cinema.logo}
                  alt={cinema.logoAlt}
                  className={`object-contain ${cinema.logoImgClass}`}
                />
              </div>

              <div className="w-full flex flex-col gap-0.5">
                <span className="font-condensed text-sm sm:text-[15px] font-bold text-[#F3F6F4] tracking-[0.06em] uppercase leading-tight">
                  {cinema.name}
                </span>
                <span className="font-condensed text-xs font-medium text-emerald-300/90 tracking-[0.08em] uppercase truncate">
                  {cinema.formats}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Inline Will Return Credit */}
      <div className="mt-6 sm:mt-7 pb-4">
        <WillReturn inline />
      </div>
    </div>
  );
}
