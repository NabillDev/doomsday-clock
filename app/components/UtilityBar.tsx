"use client";

import { useEffect, useState } from "react";
import { getAudio, switchTrack, AUDIO_TRACKS, getCurrentTrack, isTargetReached } from "./Countdown";
import { setWillReturnEnabled } from "./WillReturn";
import { getParticleCount, setParticleCount } from "./ParticleCanvas";
import {
  getNowShowingPreview,
  setNowShowingPreview,
  subscribeNowShowingPreview,
} from "./NowShowing";

// Audio states: 0 = Track 1 (theme), 1 = Track 2 (tick), 2 = Muted
type AudioState = 0 | 1 | 2;

interface UtilityButtonProps {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  href?: string;
}

function UtilityButton({ icon, label, onClick, href }: UtilityButtonProps) {
  const baseClass =
    "min-w-[44px] min-h-[44px] flex items-center justify-center p-2.5 rounded-md text-white/60 hover:bg-white/10 hover:text-white active:scale-[0.97] transition-[background-color,color,transform] duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400";

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        title={label}
        className={baseClass}
      >
        {icon}
      </a>
    );
  }

  return (
    <button onClick={onClick} aria-label={label} title={label} className={baseClass}>
      {icon}
    </button>
  );
}

// Doctor Doom Mask Icon
const DoomIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
    {/* Hood outline */}
    <path d="M12 2C7 2 4 6 4 10v8c0 2 2 4 4 4h8c2 0 4-2 4-4v-8c0-4-3-8-8-8z" fill="none" stroke="currentColor" strokeWidth="1.5"/>
    {/* Face plate */}
    <path d="M7 8h10v10c0 1-1 2-2 2H9c-1 0-2-1-2-2V8z" opacity="0.3"/>
    {/* Eye slits */}
    <rect x="8" y="10" width="2.5" height="1" rx="0.5"/>
    <rect x="13.5" y="10" width="2.5" height="1" rx="0.5"/>
    {/* Mouth grill lines */}
    <line x1="9" y1="14" x2="15" y2="14" stroke="currentColor" strokeWidth="0.75"/>
    <line x1="9" y1="15.5" x2="15" y2="15.5" stroke="currentColor" strokeWidth="0.75"/>
    <line x1="9" y1="17" x2="15" y2="17" stroke="currentColor" strokeWidth="0.75"/>
    {/* Rivets */}
    <circle cx="7" cy="12" r="0.5"/>
    <circle cx="17" cy="12" r="0.5"/>
  </svg>
);

const VolumeOnIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072M17.95 6.05a8 8 0 010 11.9M6 9H4a1 1 0 00-1 1v4a1 1 0 001 1h2l4 4V5L6 9z" />
  </svg>
);

const VolumeOffIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707A1 1 0 0112 5v14a1 1 0 01-1.707.707L5.586 15zM17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
  </svg>
);

// Speaker with track number 1 (Theme song)
const SpeakerTrack1Icon = () => (
  <div className="relative w-5 h-5">
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9H4a1 1 0 00-1 1v4a1 1 0 001 1h2l4 4V5L6 9z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072" />
    </svg>
    <span className="absolute -top-1 -right-1 text-[10px] font-bold bg-white/20 rounded-full w-3.5 h-3.5 flex items-center justify-center">1</span>
  </div>
);

// Speaker with track number 2 (Tick tock)
const SpeakerTrack2Icon = () => (
  <div className="relative w-5 h-5">
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9H4a1 1 0 00-1 1v4a1 1 0 001 1h2l4 4V5L6 9z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072" />
    </svg>
    <span className="absolute -top-1 -right-1 text-[10px] font-bold bg-white/20 rounded-full w-3.5 h-3.5 flex items-center justify-center">2</span>
  </div>
);

const GitHubIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const GitHubEditedIcon = () => (
  <div className="relative w-5 h-5">
    <GitHubIcon />
    <span className="absolute -top-1 -right-1.5 text-[8px] font-bold bg-white/25 text-white rounded-sm px-0.5 leading-tight">
      ID
    </span>
  </div>
);

const CloseIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const TextOnIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

const TextOffIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
  </svg>
);

const FilmIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
  </svg>
);

const ParticleIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <circle cx="4" cy="4" r="2" opacity="0.6"/>
    <circle cx="12" cy="6" r="1.5" opacity="0.8"/>
    <circle cx="20" cy="4" r="1" opacity="0.5"/>
    <circle cx="6" cy="12" r="1.5" opacity="0.7"/>
    <circle cx="12" cy="12" r="2" opacity="0.9"/>
    <circle cx="18" cy="10" r="1" opacity="0.6"/>
    <circle cx="4" cy="18" r="1" opacity="0.5"/>
    <circle cx="10" cy="18" r="1.5" opacity="0.7"/>
    <circle cx="16" cy="20" r="2" opacity="0.8"/>
    <circle cx="20" cy="16" r="1" opacity="0.6"/>
  </svg>
);

export default function UtilityBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [audioState, setAudioState] = useState<AudioState>(0); // 0 = Track 1, 1 = Track 2, 2 = Muted
  const [textEnabled, setTextEnabled] = useState(true);
  const [nowShowingPreview, setLocalPreview] = useState(getNowShowingPreview);
  const [targetReached, setTargetReached] = useState(false);
  const [showParticlePopup, setShowParticlePopup] = useState(false);
  const [particleInput, setParticleInput] = useState(getParticleCount().toString());

  useEffect(() => {
    setTargetReached(isTargetReached());
    return subscribeNowShowingPreview(setLocalPreview);
  }, []);

  const cycleAudio = () => {
    const audio = getAudio();
    if (!audio) return;

    const nextState = ((audioState + 1) % 3) as AudioState;
    setAudioState(nextState);

    switch (nextState) {
      case 0: // Track 1 (Theme)
        audio.muted = false;
        switchTrack(AUDIO_TRACKS.THEME);
        break;
      case 1: // Track 2 (Tick tock)
        audio.muted = false;
        switchTrack(AUDIO_TRACKS.TICK);
        break;
      case 2: // Muted
        audio.muted = true;
        break;
    }
  };

  const getAudioIcon = () => {
    switch (audioState) {
      case 0:
        return <SpeakerTrack1Icon />;
      case 1:
        return <SpeakerTrack2Icon />;
      case 2:
        return <VolumeOffIcon />;
    }
  };

  const getAudioLabel = () => {
    switch (audioState) {
      case 0:
        return "Playing: Theme Song";
      case 1:
        return "Playing: Tick Tock";
      case 2:
        return "Muted";
    }
  };

  const toggleText = () => {
    const newState = !textEnabled;
    setTextEnabled(newState);
    setWillReturnEnabled(newState);
  };

  const toggleNowShowing = () => {
    setNowShowingPreview(!nowShowingPreview);
  };

  const handleParticleSubmit = () => {
    const count = parseInt(particleInput, 10);
    if (!isNaN(count)) {
      setParticleCount(count);
      setParticleInput(getParticleCount().toString()); // Update with clamped value
    }
    setShowParticlePopup(false);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col items-end gap-2">
      {/* Particle Count Popup */}
      {showParticlePopup && (
        <div className="absolute bottom-0 right-20 bg-black/70 backdrop-blur-md rounded-lg p-4 shadow-lg border border-white/10 min-w-[200px]">
          <div className="text-white/80 text-sm mb-2">Particle Count</div>
          <div className="text-white/50 text-xs mb-3">Less = better performance (10-1000)</div>
          <input
            type="number"
            min="10"
            max="1000"
            value={particleInput}
            onChange={(e) => setParticleInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleParticleSubmit();
              if (e.key === "Escape") setShowParticlePopup(false);
            }}
            className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-emerald-400"
            autoFocus
          />
          <div className="flex gap-2 mt-3">
            <button
              onClick={() => setShowParticlePopup(false)}
              className="flex-1 px-3 py-1.5 text-sm text-white/60 hover:text-white/80 bg-white/5 hover:bg-white/10 rounded transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleParticleSubmit}
              className="flex-1 px-3 py-1.5 text-sm text-white bg-white/20 hover:bg-white/30 rounded transition-colors"
            >
              Apply
            </button>
          </div>
        </div>
      )}

      {/* Expandable Menu */}
      <div
        className={`flex flex-col gap-1 rounded-lg bg-black/30 backdrop-blur-sm p-1 transition-all duration-300 overflow-hidden ${
          isOpen ? "opacity-100 translate-y-0 max-h-[400px]" : "opacity-0 translate-y-4 max-h-0 p-0"
        }`}
      >
        <UtilityButton
          icon={getAudioIcon()}
          label={getAudioLabel()}
          onClick={cycleAudio}
        />
        <UtilityButton
          icon={<ParticleIcon />}
          label="Particle Settings"
          onClick={() => {
            setParticleInput(getParticleCount().toString());
            setShowParticlePopup(!showParticlePopup);
          }}
        />
        <UtilityButton
          icon={textEnabled ? <TextOnIcon /> : <TextOffIcon />}
          label={textEnabled ? "Hide Text" : "Show Text"}
          onClick={toggleText}
        />
        {!targetReached && (
          <UtilityButton
            icon={<FilmIcon />}
            label={nowShowingPreview ? "Show Countdown" : "Preview Now Showing"}
            onClick={toggleNowShowing}
          />
        )}
        <UtilityButton
          icon={<GitHubIcon />}
          label="Original Repo (SudoKMaar)"
          href="https://github.com/SudoKMaar/mcu-doomsday-clock"
        />
        <UtilityButton
          icon={<GitHubEditedIcon />}
          label="Indonesia Edition Repo (NabillDev)"
          href="https://github.com/NabillDev/doomsday-clock"
        />
      </div>

      {/* Doom Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        className={`p-3 rounded-full bg-black/50 backdrop-blur-sm text-white/60 hover:text-white hover:bg-black/70 active:scale-[0.96] transition-[background-color,color,transform] duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
          isOpen ? "rotate-180" : ""
        }`}
      >
        {isOpen ? <CloseIcon /> : <DoomIcon />}
      </button>
    </div>
  );
}
