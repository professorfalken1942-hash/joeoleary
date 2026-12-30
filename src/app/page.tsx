import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DemoVideo from "@/components/DemoVideo";
import { DEFAULT_DESCRIPTION, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ description: DEFAULT_DESCRIPTION, path: "/" });

const evidence = [
  "20+ years in design",
  "12 years in financial services at AXA and Equitable",
  "WCAG 2.1 AA accessibility practice",
  "A designer who ships production code",
];

const CALCULATOR_URL = "https://equitable.com/individuals/retirement-savings-plans/retirement-planning-calculator";

const calculatorFeatures = [
  { title: "One question at a time", body: "Four short steps replace a paragraph of blanks people had to decode up front." },
  { title: "Visible progress", body: "A step tracker shows how little is left, so people keep going." },
  { title: "Explains the why", body: "Each step says in plain language why it asks for that number." },
  { title: "Guardrails, not dead ends", body: "IRS contribution limits are checked inline, with guidance instead of an error." },
  { title: "A plan you can adjust", body: "Results show projected income against the goal, with sliders to close the gap." },
  { title: "Works on a phone", body: "The same flow, one question per screen, at any size." },
];

const altamereFeatures = [
  { title: "No passwords for agents", body: "Your agent acts as itself, with a mandate you granted. It never signs in as you." },
  { title: "Risk-tiered requests", body: "A premium payment just completes. Moving money out waits for you." },
  { title: "Approval on your phone", body: "Risky requests are confirmed on your own device. The agent can\u2019t approve itself." },
  { title: "Disclosures word for word", body: "Fine print comes from the company, so the agent can explain it but can\u2019t paraphrase it away." },
  { title: "Address-change safeguards", body: "A notice to the old address and a 10-day pause on money out." },
  { title: "Works with real agents", body: "An MCP connection lets assistants like Claude make requests on your behalf." },
];

const trootoneFeatures = [
  { title: "One tap to start", body: "No sign-up, no download, no settings to work through." },
  { title: "Automatic string detection", body: "Play any string. Nothing to tap between strings." },
  { title: "Analog-style needle", body: "Spring physics settle the reading instead of flickering." },
  { title: "Plain-language direction", body: "\u201cTune up \u00b7 14\u00a2 flat,\u201d then a chime when it\u2019s in tune." },
  { title: "Five tunings", body: "Standard, Half Step Down, Drop D, Open G, and DADGAD." },
  { title: "Private and offline", body: "Audio never leaves the phone. Installs to the home screen." },
];

const trootoneShots = [
  { src: "/case-studies/trootone/splash.jpg", alt: "Trootone splash screen: the glowing neon Trootone wordmark above a small tuning needle" },
  { src: "/case-studies/trootone/intune.jpg", alt: "Trootone with the A string in tune: the needle is centered and green" },
];

const dashboardFeatures = [
  { title: "Chores that age", body: "Each chore has an interval, and its bar drifts from green to red as it goes stale." },
  { title: "Tap to finish, tap to undo", body: "One tap logs it. A mis-tap on the wall costs nothing." },
  { title: "Family calendar", body: "Fills itself from a shared Google Calendar feed." },
  { title: "Groceries and lists", body: "Check items off, then clear the cart in one tap." },
  { title: "Weather and a news brief", body: "Open-Meteo and RSS feeds. No paid APIs." },
  { title: "Built for the wall", body: "One household passcode keeps a tablet signed in for a year. Works on phones too." },
];

const snowDayFeatures = [
  { title: "From spade to plow rig", body: "Eight tools, and each one changes how you clear: scoop, push, throw, then plow." },
  { title: "Bigger jobs as you grow", body: "Single driveways up to church and strip-mall lots, paid by size and snow depth." },
  { title: "A street that\u2019s alive", body: "Traffic, pedestrians, and a loose dog. Hit a car and the snow leaves with it. Kids throw it back." },
  { title: "Beat the clock for a tip", body: "Every customer has a time to beat, so routing your passes matters." },
  { title: "Drawn and voiced in code", body: "Every sprite is canvas or SVG and every sound is synthesized. No image or audio files." },
  { title: "Plays anywhere", body: "Keyboard on a laptop, an on-screen stick on phones. Progress saves in the browser." },
];

const blockBallFeatures = [
  { title: "Real motion capture", body: "Players run, dribble, and shoot with retargeted motion capture, and their feet and hands adjust to stay planted and on the ball." },
  { title: "Timing is the skill", body: "Release a jump shot in the green window. It narrows the farther out you are, and a defender\u2019s hand still counts." },
  { title: "Five dunks", body: "Where you take off picks the dunk: two-hand jam, tomahawk, hammer, windmill, or a 360." },
  { title: "City Tour", body: "Beat challengers and a championship team in Brooklyn, Chicago, Los Angeles, and Miami to unlock gear." },
  { title: "Create your player", body: "Choose skin tone, hair, jersey, and shoes, and buy premium gear with prize money from wins. Add a selfie to play as yourself." },
  { title: "Plays anywhere", body: "1v1 or 2v2 against three CPU levels. Touch controls on phones, keyboard on a laptop. Your career saves in the browser." },
];

type TrackLink = { label: string; href: string; external?: boolean };

const tracks: { number: string; label: string; summary: string; links: TrackLink[] }[] = [
  {
    number: "01",
    label: "Solving complexity",
    summary: "A decade of authenticated financial-services experiences at AXA and Equitable. Most of it is confidential, so I share it responsibly.",
    links: [
      { label: "Enterprise work", href: "/projects#enterprise" },
      { label: "Request a walkthrough", href: "/contact?re=portfolio-access" },
    ],
  },
  {
    number: "02",
    label: "Connecting design and engineering",
    summary: "I designed and built the front end of Equitable's public retirement calculator, replacing a form people abandoned.",
    links: [
      { label: "Try the live calculator", href: "https://equitable.com/individuals/retirement-savings-plans/retirement-planning-calculator", external: true },
      { label: "Case study (password)", href: "/case-studies/equitable-retirement-calculator" },
    ],
  },
  {
    number: "03",
    label: "Building what I believe in",
    summary: "Products I noticed a need for, then designed, built, and shipped on my own.",
    links: [
      { label: "Altamere Agent Gateway", href: "/case-studies/altamere" },
      { label: "Enough", href: "/case-studies/enough" },
      { label: "UIpen", href: "/case-studies/uipen" },
      { label: "Trootone", href: "/case-studies/trootone" },
      { label: "Snow Day", href: "https://snow-day-game.vercel.app", external: true },
      { label: "Block Ball", href: "https://block-ball.vercel.app", external: true },
    ],
  },
];

export default function Home() {
  return (
    <>
      <section className="home-hero page-section">
        <div className="content-wrap">
          <p className="eyebrow">Joe O&apos;Leary · Product Designer</p>
          <h1 className="hero-title">
            I understand problems, question complexity, and build better ways forward.
          </h1>
          <div className="hero-copy">
            <p>
              I don&apos;t just design interfaces. I combine UX strategy, systems thinking, and hands-on engineering to turn complicated problems into experiences that make sense.
            </p>
            <div className="cta-row" aria-label="Primary actions">
              <Link className="button button-primary" href="#selected-work">
                View Selected Work
              </Link>
              <Link className="button button-secondary" href="/about">
                About Joe
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="evidence-strip" aria-label="Experience at a glance">
        <div className="content-wrap evidence-grid">
          {evidence.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      </section>

      <section className="page-section featured" aria-labelledby="calculator-heading">
        <div className="content-wrap featured-grid featured-even">
          <div>
            <p className="eyebrow">Featured Project · Live on equitable.com</p>
            <h2 id="calculator-heading" className="featured-title">Equitable Retirement Calculator</h2>
            <p className="featured-lede">
              Equitable&apos;s public retirement calculator opened with a madlib-style form: a paragraph of blanks that most visitors abandoned. I designed and built the front end of its replacement, four short questions that lead straight to a projection you can adjust.
            </p>
            <ul className="feature-list">
              {calculatorFeatures.map((feature) => (
                <li key={feature.title}>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </li>
              ))}
            </ul>
            <div className="cta-row">
              <a className="button button-primary" href={CALCULATOR_URL} target="_blank" rel="noopener noreferrer">
                Try the Live Calculator <span className="sr-only">(opens in a new tab)</span>
              </a>
              <Link className="button button-secondary" href="/case-studies/equitable-retirement-calculator">
                Case Study (Password)
              </Link>
            </div>
          </div>
          <div className="calc-shots">
            <div className="calc-desktop">
              <Image src="/case-studies/equitable-calculator/5-results.jpg" alt="Calculator results: a retirement goal planner with sliders beside a projected retirement income gauge" fill sizes="(max-width: 900px) 100vw, 560px" className="object-cover object-top" />
            </div>
            <div className="calc-phone">
              <Image src="/case-studies/equitable-calculator/mobile.jpg" alt="The calculator's first step on a phone" fill sizes="160px" className="object-cover object-top" />
            </div>
          </div>
        </div>
      </section>

      <section className="page-section featured featured-alt" aria-labelledby="altamere-heading">
        <div className="content-wrap">
          <div className="altamere-intro">
            <div>
              <p className="eyebrow">Featured Project · AI Agents in Financial Services</p>
              <h2 id="altamere-heading" className="featured-title">Altamere Agent Gateway</h2>
              <p className="featured-lede">
                Personal AI agents will soon handle our financial chores. Today their only option is to sign in as you. I designed and built a working prototype for a fictional financial services company that shows a better way: you delegate, the agent asks, and the company decides.
              </p>
              <div className="cta-row">
                <Link className="button button-primary" href="/case-studies/altamere">
                  Read the Case Study
                </Link>
                <a className="button button-secondary" href="https://altamere-gateway.vercel.app" target="_blank" rel="noopener noreferrer">
                  Try the Prototype <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
            <ul className="feature-list">
              {altamereFeatures.map((feature) => (
                <li key={feature.title}>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <figure className="demo-figure">
            <DemoVideo
              className="demo-video"
              src="/case-studies/altamere/altamere-demo.mp4"
              poster="/case-studies/altamere/demo-poster.jpg"
              label="Demo of the Altamere prototype: an AI agent pays a premium on its own, an address change waits for the owner to approve on their phone, and a $20,000 withdrawal right after the move is held"
            />
            <figcaption>A short run through the live prototype. The agent&apos;s messages are scripted; the gateway&apos;s decisions and the phone are real.</figcaption>
          </figure>
        </div>
      </section>

      <section className="page-section featured" aria-labelledby="featured-heading">
        <div className="content-wrap featured-grid">
          <div>
            <p className="eyebrow">Featured Project</p>
            <h2 id="featured-heading" className="featured-title">Trootone</h2>
            <p className="featured-lede">
              A free guitar tuner that runs in your phone&apos;s browser. I designed and built all of it, from the interaction model to the pitch detection, to get ads, settings, and jittery readouts out of the way.
            </p>
            <ul className="feature-list">
              {trootoneFeatures.map((feature) => (
                <li key={feature.title}>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </li>
              ))}
            </ul>
            <div className="cta-row">
              <Link className="button button-primary" href="/case-studies/trootone">
                Read the Case Study
              </Link>
              <a className="button button-secondary" href="https://trootone.vercel.app" target="_blank" rel="noopener noreferrer">
                Try Trootone <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
          <div className="featured-shots">
            {trootoneShots.map((shot) => (
              <div key={shot.src} className="featured-phone">
                <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 620px) 45vw, 240px" className="object-cover object-top" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section featured featured-alt" aria-labelledby="dashboard-heading">
        <div className="content-wrap featured-grid featured-reverse">
          <div className="dashboard-shots">
            <div className="dashboard-tablet">
              <Image src="/case-studies/home-dashboard/tablet-home.jpg" alt="Home dashboard on a wall tablet: clock, chores that need doing with colored freshness bars, weather forecast, grocery count, and upcoming events (demo data)" fill sizes="(max-width: 900px) 100vw, 560px" className="object-cover object-top" />
            </div>
            <div className="dashboard-phone">
              <Image src="/case-studies/home-dashboard/phone-home.jpg" alt="The same dashboard on a phone, with chores stacked and a bottom tab bar (demo data)" fill sizes="160px" className="object-cover object-top" />
            </div>
          </div>
          <div>
            <p className="eyebrow">Featured Project</p>
            <h2 id="dashboard-heading" className="featured-title">Home Dashboard</h2>
            <p className="featured-lede">
              A touchscreen display for the wall at home: chores, the family calendar, groceries, weather, and a short news brief, readable at a glance. I designed and built it with Next.js and Postgres.
            </p>
            <ul className="feature-list">
              {dashboardFeatures.map((feature) => (
                <li key={feature.title}>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </li>
              ))}
            </ul>
            <div className="cta-row">
              <Link className="button button-secondary" href="/contact">
                Ask for a Walkthrough
              </Link>
              <p className="muted-copy">It runs our household, so it&apos;s passcode-protected. Screenshots use demo data.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section featured" aria-labelledby="snow-day-heading">
        <div className="content-wrap featured-grid featured-even">
          <div>
            <p className="eyebrow">Featured Project · Browser Game</p>
            <h2 id="snow-day-heading" className="featured-title">Snow Day</h2>
            <p className="featured-lede">
              A top-down arcade game about shoveling the neighborhood for cash. You start with a bent garden spade and work up to a heavy-duty plow rig. I designed, illustrated, and built all of it in plain JavaScript, with no game engine.
            </p>
            <ul className="feature-list">
              {snowDayFeatures.map((feature) => (
                <li key={feature.title}>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </li>
              ))}
            </ul>
            <div className="cta-row">
              <a className="button button-primary" href="https://snow-day-game.vercel.app" target="_blank" rel="noopener noreferrer">
                Play Snow Day <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
          <div className="game-shots">
            <div className="game-screen">
              <Image src="/case-studies/snow-day/play.jpg" alt="Snow Day mid-job: the shoveler pushes snow off a half-cleared driveway while a car passes on the road and two neighbors walk the sidewalk" fill sizes="(max-width: 900px) 100vw, 560px" className="object-cover" />
            </div>
            <div className="game-inset">
              <Image src="/case-studies/snow-day/title.jpg" alt="Snow Day title screen: a snow-capped Snow Day logo over a house, a snowman, and a kid tossing a shovelful onto a pile" fill sizes="240px" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="page-section featured featured-alt" aria-labelledby="block-ball-heading">
        <div className="content-wrap featured-grid featured-reverse">
          <div className="game-shots game-shots-right">
            <div className="game-screen">
              <Image src="/case-studies/block-ball/play.jpg" alt="Block Ball 2v2 on the Brooklyn rooftop at sunset: orange and blue players at center court, a backboard on the left, and the Manhattan skyline beyond the fence" fill sizes="(max-width: 900px) 100vw, 560px" className="object-cover" />
            </div>
            <div className="game-inset">
              <Image src="/case-studies/block-ball/title.jpg" alt="Block Ball main menu: the Block Ball logo beside a player rising for a dunk, with 1v1, 2v2, Play Now, City Tour, and Shootaround buttons" fill sizes="240px" className="object-cover" />
            </div>
          </div>
          <div>
            <p className="eyebrow">Featured Project · 3D Browser Game</p>
            <h2 id="block-ball-heading" className="featured-title">Block Ball</h2>
            <p className="featured-lede">
              A 3D rooftop basketball game for phones and desktops. Play 60-second games of 1v1 or 2v2 against the computer, from Brooklyn to Miami. I designed and built it in JavaScript with Three.js.
            </p>
            <ul className="feature-list">
              {blockBallFeatures.map((feature) => (
                <li key={feature.title}>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </li>
              ))}
            </ul>
            <div className="cta-row">
              <a className="button button-primary" href="https://block-ball.vercel.app" target="_blank" rel="noopener noreferrer">
                Play Block Ball <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="selected-work" className="page-section" aria-labelledby="selected-work-heading">
        <div className="content-wrap">
          <h2 id="selected-work-heading" className="eyebrow">Selected Work</h2>
          <div className="track-grid">
            {tracks.map((track) => (
              <article key={track.number} className="track">
                <p className="eyebrow"><span className="track-number">{track.number}</span> {track.label}</p>
                <p className="track-summary">{track.summary}</p>
                <ul className="track-links">
                  {track.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a href={link.href} target="_blank" rel="noopener noreferrer">
                          {link.label} <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      ) : (
                        <Link href={link.href}>{link.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
