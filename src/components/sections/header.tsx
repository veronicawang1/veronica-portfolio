"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { MovingElement } from "../navbar";
import { AsciiFont, BLOCK, SMALL } from "./ascii-font";
import { CollageBoard } from "./collage-board";

const LETTER_STAGGER = 0.03;
const TEXT_START = 0.15;

// Drops text in one letter at a time with CSS, so it plays as soon as the page paints.
// Each letter is drawn as ASCII art; characters the font lacks show as themselves. The art is
// spaced for the system monospace font, whose box-drawing characters join up without gaps.
function LetterDrop({ text, font, start }: { text: string; font: AsciiFont; start: number }) {
  return (
    <span aria-label={text} className="inline-flex items-start [font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] leading-none whitespace-pre">
      {Array.from(text).map((ch, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="letter-drop"
          style={{ animationDelay: `${(start + i * LETTER_STAGGER).toFixed(3)}s` }}
        >
          {font.glyphs[ch] ?? (
            <span className="inline-flex items-center px-[0.5ch]" style={{ height: `${font.rows}em` }}>
              <span className="font-outfit" style={{ fontSize: `${font.rows * 0.6}em` }}>
                {ch}
              </span>
            </span>
          )}
        </span>
      ))}
    </span>
  );
}

// Lucide has no brand icons, so this draws Spotify's mark in the same stroke style, drawn a little larger.
function SpotifyIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M5 9.2c4.5-1.5 9.8-1.1 13.8 1.3" />
      <path d="M6 12.8c3.8-1.1 8-.7 11 1.1" />
      <path d="M7.2 16.2c2.9-.8 5.8-.5 8.3.9" />
    </svg>
  );
}

const GREETING = "hi there! i'm";
const NAME = "veronica";

export function Header({ data }: { data: Record<string, string> }) {
  const handleChange = (url: string) => {
    window.open(url, "_blank");
  };

  const nameStart = TEXT_START + Array.from(GREETING).length * LETTER_STAGGER;
  const buttonsStart = nameStart + NAME.length * LETTER_STAGGER + 0.1;

  const buttons = [
    <MovingElement
      key="resume"
      className="inline-flex justify-center items-center bg-primary betterhover:hover:bg-primary/90 disabled:opacity-50 shadow px-4 py-2 rounded-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring h-9 font-medium text-primary-foreground text-sm whitespace-nowrap transition-colors disabled:pointer-events-none"
      change={() => handleChange(data.RESUME)}
      toChange={false}
      ariaLabel="Resume"
    >
      Resume
    </MovingElement>,
    <MovingElement key="email" change={() => handleChange(data.EMAIL)} ariaLabel="Email">
      <Mail />
    </MovingElement>,
    <MovingElement key="github" change={() => handleChange(data.GITHUB)} ariaLabel="Github">
      <Github />
    </MovingElement>,
    <MovingElement key="linkedin" change={() => handleChange(data.LINKEDIN)} ariaLabel="Linkedin">
      <Linkedin />
    </MovingElement>,
    <MovingElement key="spotify" change={() => handleChange(data.SPOTIFY)} ariaLabel="Spotify">
      <SpotifyIcon />
    </MovingElement>,
  ];

  return (
    // Spans the full window width and clips sideways, so photos flying in from
    // off screen never make the page scroll horizontally.
    <section className="left-1/2 relative flex justify-center pt-[23px] w-screen overflow-x-clip -translate-x-1/2">
      {/* Grows past the page column on wide windows, but stays within the window's width and height. 
          On phones it keeps the same side padding as the text below it. */}
      <div className="relative w-[min(1240px,calc(100vw-32px),max(640px,calc((100svh-150px)*1.5)))] max-sm:w-[calc(100vw-64px)] shrink-0">
        <CollageBoard />

        {/* Greeting and links sit in the clearing at the middle of the wall from the very first
            paint; a soft dark glow keeps them readable where a print laps into it. */}
        <div className="absolute inset-0 flex flex-col justify-center items-center gap-2 px-4 text-center pointer-events-none [text-shadow:0_2px_18px_rgba(0,0,0,0.55)]">
          <div
            aria-hidden="true"
            className="-z-10 absolute w-[min(560px,90%)] h-[min(300px,36%)]"
            style={{ background: "radial-gradient(ellipse at center, rgba(8,8,14,0.85) 0%, rgba(8,8,14,0.6) 45%, transparent 72%)" }}
          />
          <p className="text-[min(10px,1.75vw)] text-primary/85 pointer-events-auto select-text">
            <LetterDrop text={GREETING} font={SMALL} start={TEXT_START} />
          </p>

          <h1 className="mt-[5px] text-[min(14px,2.3vw)] pointer-events-auto select-text">
            <LetterDrop text={NAME} font={BLOCK} start={nameStart} />
          </h1>
          {data.HEADLINE && (
            <h2 className="mt-2 font-mono font-normal text-[#c9b8ff] text-xs sm:text-sm pointer-events-auto select-text">{data.HEADLINE}</h2>
          )}

          <div className="flex items-center gap-2 pt-2 text-sm pointer-events-auto">
            {buttons.map((button, i) => (
              <div key={i} className="drop-in" style={{ animationDelay: `${(buttonsStart + i * 0.06).toFixed(2)}s` }}>
                {button}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
