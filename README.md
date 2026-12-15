# MCU Doomsday Clock (Indonesia Edition)

An immersive countdown and theatrical release experience for *Avengers: Doomsday*, configured for **Indonesia (GMT+7 / WIB, Asia/Jakarta)** releasing **December 16, 2026**.

> **Original Repository & Credit**
>
> This project is a lightly customized version of [SudoKMaar/mcu-doomsday-clock](https://github.com/SudoKMaar/mcu-doomsday-clock) created by **Abhishek Kumar (KMaar)**. All core visual effects, lighting, particle system, and original architecture belong to the original author.

## What Was Customized

- **Indonesia Release Timezone (GMT+7):** Target date set to **December 16, 2026 at 00:00:00 GMT+7 (Jakarta / WIB)** using fixed UTC+7 calendar calculation so the countdown stays accurate regardless of the visitor's local timezone.
- **Automatic "Now Showing" Transition for Indonesian Cinemas:** Once the countdown reaches zero (or when previewed), the page transitions to a **Now Showing In Theaters** showcase featuring posters, formats, and official logos from Indonesian cinema chains:
  - **Cinema XXI** (`21cineplex.com`)
  - **CGV Cinemas** (`cgv.id`)
  - **Cinépolis** (`cinepolis.co.id`)
  - **KCM / Kota Cinema Mall** (`bioskopkcm.com`)
- **Marvel-Inspired Display Typography:** Self-hosted `Anton` and `Barlow Condensed` fonts paired with `Cooper Hewitt` for the theatrical title lockup and end-credit style footer.
- **Customizable "Will Return" Text:** Defaults to `NabiilDev Will Return In Avengers: Doomsday` and can be customized via `?name=YourName`.
- **Preview Mode:** Preview the Now Showing cinema gallery before release day via the film icon in the bottom-right utility bar or by adding `?preview=now-showing` to the URL.

## Features

- Cinematic countdown with shuffle reveal and tabular numerals
- Mouse-reactive lighting (specular highlights, shadows, bloom)
- Rotating god rays and fog effects
- Floating particle system with adjustable count for performance
- Background music with track switching (theme song / tick-tock sound / mute)
- "X Will Return" animation with customizable name via URL parameter
- Automatic transition to Indonesian cinema posters & logos upon release
- Utility bar with audio, particle, text visibility, and preview controls
- Responsive layout across mobile and desktop viewports

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Self-hosted Web Fonts (`Anton`, `Barlow Condensed`, `Cooper Hewitt`)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to view it, or [http://localhost:3000/?preview=now-showing](http://localhost:3000/?preview=now-showing) to preview the Indonesian cinema showcase.

## Project Structure

```text
app/
├── components/
│   ├── Countdown.tsx      # GMT+7 Jakarta countdown timer & audio controller
│   ├── DoomsdayClock.tsx  # Main scene with visual layers & state orchestration
│   ├── NowShowing.tsx     # Indonesian cinema posters & logos showcase
│   ├── ParticleCanvas.tsx # Floating dust particles (adjustable count)
│   ├── UtilityBar.tsx     # Audio, particle, text, and preview controls
│   └── WillReturn.tsx     # "X Will Return" text animation
├── globals.css            # Keyframes, font-face rules & visual layer styles
├── layout.tsx             # Metadata & Google Fonts setup
└── page.tsx               # Entry point
public/
├── fonts/                 # Self-hosted Anton & Barlow Condensed woff2 files
├── logos/                 # Official XXI, CGV, Cinépolis & KCM SVG logos
└── posters/               # Avengers: Doomsday Indonesian theatrical posters
```

## Disclaimer

This project is an independent creation for artistic and technical demonstration purposes. It is not associated, affiliated, authorized, or endorsed by Marvel Entertainment, LLC, The Walt Disney Company, Cinema XXI, CGV Cinemas, Cinépolis, or Kota Cinema Mall.

## Credits

- **Original Author:** **Abhishek Kumar (KMaar)** — [SudoKMaar/mcu-doomsday-clock](https://github.com/SudoKMaar/mcu-doomsday-clock)
  - Portfolio: [kmaar.vercel.app](https://kmaar.vercel.app)
  - GitHub: [@SudoKMaar](https://github.com/SudoKMaar)
  - LinkedIn: [AbhishekKMaar](https://www.linkedin.com/in/AbhishekKMaar)
- **Indonesia Customization:** **NabiilDev**

## License

This project is licensed under the GNU General Public License v3.0 — see the [LICENSE.txt](LICENSE.txt) file for details.
