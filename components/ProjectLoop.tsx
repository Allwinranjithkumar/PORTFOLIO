"use client";

import { useRef, type ReactNode } from "react";
import type { Project } from "@/data/projects";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { colors } from "@/lib/theme";

const { accent: orange, accentSoft: gold, accentDeep: plum, text: cream, ink } = colors;
const skin = "#A9683F";
const green = "#4E8F5B";
const red = "#D93A2B";

type Timeline = gsap.core.Timeline;
/** Finds parts of one scene by their data-p name. */
type Parts = (name: string) => Element[];

interface Scene {
  art: ReactNode;
  play: (tl: Timeline, p: Parts) => void;
}

const line = { stroke: ink, strokeWidth: 8, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const word = {
  fontFamily: "var(--font-antonio)",
  fontWeight: 700,
  textAnchor: "middle",
  stroke: "none",
} as const;

/** The same student in every scene. The origin is the middle of the head. */
function Student({ shirt, children }: { shirt: string; children?: ReactNode }) {
  return (
    <>
      <path d="M-78 175V130Q-78 78 0 78T78 130V175Z" fill={shirt} />
      <g data-p="head">
        <circle r="74" fill={skin} />
        <path data-p="hair" d="M-77 6C-100 -56 -66 -104 -22 -104L-14 -122 6 -106C62 -110 104 -66 78 8 72 -16 66 -32 54 -46 28 -22 -16 -18 -46 -38 -58 -26 -70 -14 -77 6Z" fill={ink} />
        <g data-p="eyes">
          <circle cx="-27" cy="4" r="19" fill="#fff" strokeWidth="5" />
          <circle cx="27" cy="4" r="19" fill="#fff" strokeWidth="5" />
          <g data-p="pupils" fill={ink} stroke="none">
            <circle cx="-27" cy="4" r="8" />
            <circle cx="27" cy="4" r="8" />
          </g>
        </g>
        {children}
      </g>
    </>
  );
}

const scenes: Record<string, Scene> = {
  // Peeks at a phone in the contest, and the camera sees it.
  codeitanywhere: {
    art: (
      <>
        <g transform="translate(330 215)">
          <Student shirt={orange}>
            <path data-p="mouth" d="M-14 44Q0 52 14 44" fill="none" strokeWidth="6" />
            <g data-p="sweat" fill="#7CC4E8" strokeWidth="4">
              <path d="M-92 -30q-14 20 0 26 14 -6 0 -26ZM94 -34q-14 20 0 26 14 -6 0 -26Z" />
            </g>
          </Student>
        </g>
        <g data-p="phone">
          <rect x="452" y="300" width="62" height="104" rx="12" fill={plum} />
          <path d="M470 330h26M470 350h26M470 370h14" stroke={cream} strokeWidth="6" />
          <circle cx="462" cy="386" r="20" fill={skin} />
        </g>
        <path d="M60 395H740V520H60Z" fill={gold} />
        <path d="M205 395 225 290H395L415 395Z" fill="#5B5560" />
        <path d="m292 325-18 17 18 17m36-34 18 17-18 17" fill="none" stroke={cream} />
        <path d="M660 0V62" />
        <g data-p="camera">
          <path data-p="beam" d="M600 100 300 60 250 330 590 130Z" fill={red} stroke="none" opacity="0" />
          <rect x="596" y="62" width="130" height="72" rx="18" fill={cream} />
          <circle cx="612" cy="98" r="28" fill={ink} />
          <circle data-p="lens" cx="606" cy="98" r="11" fill={gold} stroke="none" />
        </g>
        <g data-p="alert">
          <path d="M470 176H752V262H470Z" fill={red} />
          <text {...word} x="611" y="238" fontSize="54" fill={cream}>
            CAUGHT YOU!
          </text>
        </g>
      </>
    ),
    play(tl, p) {
      gsap.set(p("alert"), { scale: 0, transformOrigin: "50% 50%" });
      gsap.set(p("sweat"), { opacity: 0 });
      gsap.set(p("phone"), { y: 130 });
      gsap.set(p("camera"), { rotation: 28, svgOrigin: "660 62" });
      tl.to(p("pupils"), { x: -9, duration: 0.2 }, 0.5)
        .to(p("pupils"), { x: 9, duration: 0.2 }, 1)
        .to(p("phone"), { y: 0, duration: 0.5, ease: "back.out(1.6)" }, 1.3)
        .to(p("pupils"), { x: 9, y: 8, duration: 0.2 }, 1.6)
        .to(p("head"), { rotation: 9, x: 8, duration: 0.4 }, 1.6)
        .to(p("camera"), { rotation: 0, duration: 0.35, ease: "back.out(3)" }, 2.6)
        .set(p("lens"), { fill: red }, 2.8)
        .to(p("beam"), { opacity: 0.35, duration: 0.1, repeat: 7, yoyo: true }, 2.8)
        .to(p("alert"), { scale: 1, rotation: -4, duration: 0.4, ease: "back.out(3)" }, 2.9)
        .to(p("phone"), { y: 150, rotation: 40, duration: 0.3, ease: "power2.in" }, 3)
        .to(p("head"), { rotation: 0, x: 0, y: -16, duration: 0.15, ease: "power4.out" }, 3)
        .to(p("eyes"), { scale: 1.3, transformOrigin: "50% 50%", duration: 0.15 }, 3)
        .to(p("pupils"), { x: 0, y: 0, duration: 0.1 }, 3)
        .to(p("sweat"), { opacity: 1, duration: 0.1 }, 3.1)
        .fromTo(p("sweat"), { y: 0 }, { y: 34, duration: 0.55, repeat: 2, ease: "power1.in" }, 3.1)
        .to(p("head"), { x: 5, duration: 0.05, repeat: 25, yoyo: true }, 3.2)
        .to(p("pupils"), { y: -10, duration: 0.2 }, 4.4)
        .to(p("alert"), { scale: 0, duration: 0.25, ease: "back.in(2)" }, 5)
        .to(p("eyes"), { scale: 1, duration: 0.3 }, 5)
        .to(p("sweat"), { opacity: 0, duration: 0.2 }, 5)
        .to(p("head"), { x: 0, y: 0, duration: 0.3 }, 5)
        .set(p("lens"), { fill: gold }, 5.2)
        .to(p("camera"), { rotation: 28, duration: 0.6 }, 5.3)
        .to(p("pupils"), { x: 0, y: 0, duration: 0.2 }, 5.6);
    },
  },

  // The self-driving car brakes for a family of ducks.
  "team-fusionfleet": {
    art: (
      <>
        <circle cx="660" cy="96" r="46" fill={gold} />
        <g data-p="hills">
          {[0, 800].map((x) => (
            <path key={x} d={`M${x} 320q90 -130 200 -40 90 -120 210 -20 100 -100 210 0 90 -60 180 60Z`} fill="#B9C7A8" />
          ))}
        </g>
        <path d="M-20 320H820V520H-20Z" fill="#5B5560" />
        <g data-p="dashes" stroke={cream} strokeWidth="12">
          <path d="M-20 440H1700" strokeDasharray="80 80" />
        </g>
        <g data-p="car">
          <g data-p="body">
            <path d="M60 372V312Q62 290 92 286L130 216Q138 202 158 202H262Q280 202 290 216L332 284Q382 290 384 326V372Z" fill={orange} />
            <path d="M150 280 172 236H214V280ZM234 280V236H262L292 280Z" fill="#CFE6F2" />
            <path d="M196 202V176" />
            <g data-p="lidar">
              <rect x="166" y="146" width="60" height="32" rx="10" fill={plum} />
              <path d="M180 162h8" stroke={gold} />
            </g>
            <circle cx="356" cy="316" r="19" fill="#fff" strokeWidth="6" />
            <circle data-p="look" cx="361" cy="316" r="8" fill={ink} stroke="none" />
            <path data-p="grin" d="M330 350q24 14 48 0" fill="none" strokeWidth="6" />
          </g>
          {[136, 314].map((x) => (
            <g key={x} data-p="wheel">
              <circle cx={x} cy="372" r="38" fill={ink} />
              <circle cx={x} cy="372" r="15" fill={cream} />
              <path d={`M${x} 342v14M${x} 388v14`} stroke={cream} strokeWidth="5" />
            </g>
          ))}
        </g>
        <g data-p="ducks">
          {[
            [500, 1],
            [610, 0.55],
            [676, 0.55],
            [742, 0.55],
          ].map(([x, s]) => (
            <g key={x} transform={`translate(${x} 410) scale(${s})`}>
              <g data-p="duck">
                <path d="M-14 0V26h-16M22 0V26H6" fill="none" stroke={orange} />
                <path d="M-46 -84C-46 -116 4 -122 10 -84 12 -62 40 -58 66 -70 72 -20 44 4 6 4-36 4-44 -26-34 -50-42 -58-46 -68-46 -84Z" fill={s === 1 ? "#fff" : gold} />
                <path d="M-46 -88-76 -78-44 -68Z" fill={orange} />
                <circle cx="-22" cy="-90" r="6" fill={ink} stroke="none" />
              </g>
            </g>
          ))}
        </g>
        <g data-p="quack">
          <path d="M440 170H620V244H520L494 272V244H440Z" fill="#fff" />
          <text {...word} x="530" y="224" fontSize="44" fill={ink}>
            QUACK.
          </text>
        </g>
      </>
    ),
    play(tl, p) {
      const [wheels, dashes] = [p("wheel"), p("dashes")];
      gsap.set(p("quack"), { scale: 0, transformOrigin: "30% 100%" });
      gsap.set(p("ducks"), { x: 420 });
      gsap.set(wheels, { transformOrigin: "50% 50%" });
      tl.to(p("body"), { y: -5, duration: 0.12, repeat: 11, yoyo: true }, 0)
        .to(p("lidar"), { scaleX: 0.55, transformOrigin: "50% 50%", duration: 0.2, repeat: 27, yoyo: true }, 0)
        .to(wheels, { rotation: 1080, duration: 1.7, ease: "power1.out" }, 0)
        .to(dashes, { x: -640, duration: 1.7, ease: "power1.out" }, 0)
        .to(p("hills"), { x: -120, duration: 1.7, ease: "power1.out" }, 0)
        // Brakes: the nose dips and the back lifts.
        .to(p("body"), { rotation: 7, y: 0, svgOrigin: "314 372", duration: 0.2, ease: "power3.out" }, 1.45)
        .to(p("body"), { rotation: 0, duration: 0.7, ease: "elastic.out(1, 0.35)" }, 1.75)
        .to(p("ducks"), { x: -60, duration: 2.1, ease: "none" }, 1.2)
        .to(p("duck"), { rotation: 9, svgOrigin: "0 0", duration: 0.13, repeat: 15, yoyo: true, ease: "sine.inOut" }, 1.2)
        .to(p("look"), { x: 5, y: 6, duration: 0.2 }, 1.7)
        .to(p("quack"), { scale: 1, duration: 0.3, ease: "back.out(3)" }, 3.4)
        .to(p("look"), { x: -4, y: -4, duration: 0.15 }, 3.7)
        .to(p("body"), { scaleY: 0.93, transformOrigin: "50% 100%", duration: 0.15, repeat: 1, yoyo: true }, 3.8)
        .to(p("quack"), { scale: 0, duration: 0.2 }, 4.5)
        .to(p("ducks"), { y: 210, duration: 0.9, ease: "power1.in" }, 4.6)
        .to(p("duck"), { rotation: -9, duration: 0.13, repeat: 6, yoyo: true }, 4.6)
        .to(p("look"), { x: 0, y: 0, duration: 0.2 }, 5.3)
        .to(wheels, { rotation: 1620, duration: 1.1, ease: "power2.in" }, 5.4)
        .to(dashes, { x: -960, duration: 1.1, ease: "power2.in" }, 5.4)
        .to(p("hills"), { x: 0, duration: 1.1, ease: "power1.inOut" }, 5.4);
    },
  },

  // The robot teacher wakes the student. It does not last.
  "ai-integrated-lms": {
    art: (
      <>
        <rect x="330" y="40" width="430" height="230" rx="14" fill={green} />
        <text {...word} x="600" y="120" fontSize="54" fill={cream}>
          LESSON 247
        </text>
        <path d="M500 160H700M500 196H660M500 232H690" stroke={cream} strokeWidth="6" opacity=".7" />
        <g data-p="robot">
          <path d="M392 178V150M392 270V290" />
          <circle data-p="bulb" cx="392" cy="140" r="13" fill={gold} />
          <rect x="330" y="178" width="124" height="96" rx="24" fill={cream} />
          <rect x="348" y="200" width="88" height="42" rx="18" fill={ink} />
          <g data-p="robotEyes" fill={gold} stroke="none">
            <circle cx="372" cy="221" r="9" />
            <circle cx="412" cy="221" r="9" />
          </g>
          <rect x="342" y="282" width="100" height="120" rx="18" fill={plum} />
          <g data-p="arm">
            <path d="M350 312 292 330" strokeWidth="22" />
            <path d="M296 328 214 300" stroke={orange} strokeWidth="10" />
          </g>
        </g>
        <g data-p="student" transform="translate(140 262)">
          <Student shirt={gold}>
            <g data-p="lids" fill={skin} strokeWidth="5">
              <path d="M-46 4a19 19 0 0 1 38 0ZM8 4a19 19 0 0 1 38 0Z" />
              <path d="M-46 4a19 19 0 0 0 38 0ZM8 4a19 19 0 0 0 38 0Z" />
            </g>
            <ellipse data-p="snore" cx="2" cy="46" rx="11" ry="9" fill={ink} stroke="none" />
          </Student>
        </g>
        <path d="M20 400H470V520H20Z" fill={orange} />
        <g {...word} fill={plum}>
          {[
            [226, 190, 46],
            [258, 136, 62],
            [286, 70, 78],
          ].map(([x, y, size]) => (
            <text key={x} data-p="z" x={x} y={y} fontSize={size}>
              Z
            </text>
          ))}
        </g>
        <text {...word} data-p="wow" x="140" y="120" fontSize="110" fill={red}>
          !
        </text>
      </>
    ),
    play(tl, p) {
      const head = p("head");
      gsap.set(p("wow"), { opacity: 0 });
      gsap.set(p("lids"), { transformOrigin: "50% 50%" });
      gsap.set(head, { rotation: -14, y: 34, transformOrigin: "50% 100%" });
      gsap.set(p("arm"), { rotation: 42, svgOrigin: "350 312" });
      gsap.set(p("z"), { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" });
      tl.to(head, { y: 44, duration: 0.8, repeat: 3, yoyo: true, ease: "sine.inOut" }, 0)
        .to(p("snore"), { scale: 1.7, transformOrigin: "50% 50%", duration: 0.8, repeat: 3, yoyo: true, ease: "sine.inOut" }, 0)
        .to(p("z"), { opacity: 1, scale: 1, duration: 0.5, stagger: 0.45, ease: "back.out(2)" }, 0.2)
        .to(p("robotEyes"), { x: -8, duration: 0.2 }, 1.5)
        .to(p("robotEyes"), { scaleY: 0.35, transformOrigin: "50% 50%", duration: 0.2 }, 1.9)
        .to(p("bulb"), { fill: red, duration: 0.1 }, 2)
        .to(p("robot"), { x: -14, duration: 0.3 }, 2.4)
        .to(p("arm"), { rotation: 0, duration: 0.14, repeat: 3, yoyo: true, ease: "power2.in" }, 2.7)
        .to(p("z"), { opacity: 0, y: -40, duration: 0.2 }, 3.2)
        .to(head, { y: -44, rotation: 0, duration: 0.18, ease: "power4.out" }, 3.25)
        .to(p("hair"), { y: -26, scaleY: 1.2, transformOrigin: "50% 100%", duration: 0.18, ease: "power4.out" }, 3.25)
        .set(p("lids"), { opacity: 0 }, 3.25)
        .to(p("eyes"), { scale: 1.35, transformOrigin: "50% 50%", duration: 0.12 }, 3.25)
        .set(p("wow"), { opacity: 1 }, 3.3)
        .from(p("wow"), { scale: 0.2, transformOrigin: "50% 100%", y: 30, duration: 0.3, ease: "back.out(3)", immediateRender: false }, 3.3)
        .to(head, { y: 0, duration: 0.5, ease: "bounce.out" }, 3.5)
        .to(p("hair"), { y: 0, scaleY: 1, duration: 0.4, ease: "bounce.out" }, 3.6)
        .to(p("robotEyes"), { scaleY: 1, x: 0, duration: 0.2 }, 4)
        .to(p("bulb"), { fill: gold, duration: 0.1 }, 4)
        .to(p("robot"), { x: 0, duration: 0.4 }, 4)
        .to(p("arm"), { rotation: 42, duration: 0.4 }, 4)
        .to(p("wow"), { opacity: 0, duration: 0.2 }, 4.4)
        .to(p("eyes"), { scale: 1, duration: 0.4 }, 4.5)
        // Back to sleep.
        .set(p("lids"), { opacity: 1, scaleY: 0.1 }, 5)
        .to(p("lids"), { scaleY: 1, duration: 0.9, ease: "power1.in" }, 5)
        .to(head, { rotation: -14, y: 34, duration: 0.9, ease: "power2.in" }, 5.1);
    },
  },

  // Waits so long for the approval that a beard grows, then runs.
  outpass: {
    art: (
      <>
        <path d="M-20 430H820V520H-20Z" fill="#B9C7A8" />
        <path d="M640 430V170M780 430V170" strokeWidth="22" />
        <path d="M612 160H808V96H612Z" fill={plum} />
        <text {...word} x="710" y="144" fontSize="42" fill={cream}>
          HOSTEL
        </text>
        <g data-p="gate">
          <path d="M640 300H780M640 370H780" stroke={orange} strokeWidth="16" />
          <path d="M675 250V420M710 250V420M745 250V420" stroke={orange} strokeWidth="12" />
        </g>
        <g transform="translate(-4 0)">
          <rect x="60" y="70" width="190" height="320" rx="28" fill={ink} />
          <rect x="78" y="98" width="154" height="262" rx="12" fill={cream} />
          <text {...word} x="155" y="152" fontSize="38" fill={ink}>
            OUTPASS
          </text>
          <path d="M100 178H210M100 204H180" strokeWidth="7" opacity=".3" />
          <g data-p="waiting">
            <circle cx="155" cy="282" r="42" fill="#fff" />
            <path data-p="hand" d="M155 282V254" />
            <path d="M155 282H172" />
          </g>
          <g data-p="stamp">
            <rect x="66" y="246" width="178" height="66" rx="12" fill={green} />
            <text {...word} x="155" y="294" fontSize="42" fill={cream}>
              APPROVED
            </text>
          </g>
        </g>
        <g data-p="runner">
          <g transform="translate(430 240)">
            <path d="M-108 96Q-116 88-108 80H-60V166H-96Q-108 166-108 150Z" fill={gold} />
            <path data-p="legs" d="M-30 172V190M30 172V190" strokeWidth="22" />
            <Student shirt={plum}>
              <g data-p="beard">
                <path d="M-62 28Q-40 44-22 34 0 24 22 34 40 44 62 28 66 120 0 158-66 120-62 28Z" fill="#CFC8BE" />
              </g>
              <path data-p="mouth" d="M-14 48H14" fill="none" strokeWidth="6" />
            </Student>
          </g>
        </g>
        <g data-p="dust" fill="#fff">
          <circle cx="360" cy="404" r="30" />
          <circle cx="410" cy="386" r="38" />
          <circle cx="466" cy="406" r="28" />
        </g>
      </>
    ),
    play(tl, p) {
      gsap.set(p("beard"), { scaleY: 0, opacity: 0, transformOrigin: "50% 0%" });
      gsap.set(p("stamp"), { opacity: 0, scale: 2.6, rotation: -10, transformOrigin: "50% 50%" });
      gsap.set(p("dust"), { opacity: 0 });
      tl.to(p("hand"), { rotation: 2160, svgOrigin: "155 282", duration: 3, ease: "none" }, 0)
        .to(p("pupils"), { x: -10, y: 3, duration: 0.2 }, 0.2)
        .to(p("head"), { rotation: -5, transformOrigin: "50% 100%", duration: 0.5, repeat: 5, yoyo: true, ease: "sine.inOut" }, 0)
        .set(p("beard"), { opacity: 1 }, 0.6)
        .to(p("beard"), { scaleY: 1, duration: 2.3, ease: "none" }, 0.6)
        .to(p("eyes"), { scaleY: 0.6, transformOrigin: "50% 50%", duration: 1.5 }, 1.2)
        .set(p("stamp"), { opacity: 1 }, 3.1)
        .to(p("stamp"), { scale: 1, duration: 0.18, ease: "power3.in" }, 3.1)
        .to(p("eyes"), { scaleY: 1.3, scaleX: 1.3, duration: 0.12 }, 3.35)
        .to(p("runner"), { y: -34, duration: 0.18, repeat: 1, yoyo: true, ease: "power2.out" }, 3.35)
        .to(p("beard"), { y: 260, rotation: 50, opacity: 0, duration: 0.5, ease: "power2.in" }, 3.5)
        .to(p("gate"), { scaleX: 0.08, transformOrigin: "100% 50%", duration: 0.35 }, 3.6)
        .to(p("pupils"), { x: 10, y: 0, duration: 0.1 }, 3.7)
        .to(p("runner"), { x: -34, skewX: 8, transformOrigin: "50% 100%", duration: 0.3, ease: "power2.out" }, 3.8)
        .set(p("dust"), { opacity: 1 }, 4.1)
        .to(p("runner"), { x: 560, skewX: -20, duration: 0.4, ease: "power2.in" }, 4.1)
        .from(p("dust"), { scale: 0.2, transformOrigin: "50% 100%", duration: 0.35, ease: "power2.out", immediateRender: false }, 4.1)
        .to(p("dust"), { opacity: 0, y: -30, scale: 1.3, duration: 0.8 }, 4.6)
        .to(p("gate"), { scaleX: 1, duration: 0.5, ease: "bounce.out" }, 4.8)
        .to(p("stamp"), { opacity: 0, duration: 0.3 }, 5.5)
        // Back for the next weekend.
        .set(p("beard"), { y: 0, rotation: 0, scaleY: 0 }, 5.5)
        .set(p("eyes"), { scaleX: 1, scaleY: 1 }, 5.5)
        .set(p("runner"), { x: -640, skewX: 0 }, 5.5)
        .set(p("pupils"), { x: 0 }, 5.5)
        .to(p("runner"), { x: 0, duration: 0.8, ease: "power2.out" }, 5.6)
        .to(p("runner"), { y: -14, duration: 0.13, repeat: 5, yoyo: true }, 5.6);
    },
  },

  // The machine eats a matrix and burps out a chip that walks away.
  "matlab-to-embedded-c": {
    art: (
      <>
        <path d="M-20 430H820V520H-20Z" fill={plum} />
        <g data-p="chip">
          <g transform="translate(610 352)">
            <path data-p="legA" d="M-22 42V74H-8" fill="none" />
            <path data-p="legB" d="M22 42V74H36" fill="none" />
            <path d="M-46 -22H-64M-46 6H-64M46 -22H64M46 6H64" />
            <rect x="-46" y="-46" width="92" height="90" rx="12" fill={green} />
            <text {...word} x="0" y="28" fontSize="44" fill={cream}>
              C
            </text>
            <circle cx="-16" cy="-24" r="10" fill="#fff" strokeWidth="4" />
            <circle cx="16" cy="-24" r="10" fill="#fff" strokeWidth="4" />
            <path d="M-13 -24h1M19 -24h1" strokeWidth="8" />
          </g>
        </g>
        <g data-p="machine">
          <path d="M300 430V400M500 430V400" strokeWidth="26" />
          <rect x="262" y="160" width="276" height="250" rx="40" fill={orange} />
          <g data-p="gauge">
            <circle cx="400" cy="126" r="34" fill={cream} />
            <path data-p="needle" d="M400 126 384 108" strokeWidth="6" />
          </g>
          <circle cx="346" cy="226" r="26" fill="#fff" />
          <circle cx="454" cy="226" r="26" fill="#fff" />
          <g data-p="look" fill={ink} stroke="none">
            <circle cx="346" cy="226" r="11" />
            <circle cx="454" cy="226" r="11" />
          </g>
          <path d="M318 292H482V330Q482 372 400 372T318 330Z" fill={ink} />
          <g data-p="jaw">
            <path d="M318 330Q318 372 400 372T482 330V318H318Z" fill={gold} />
          </g>
          <path d="M326 292h24v16h-24zM366 292h24v16h-24zM406 292h24v16h-24zM446 292h24v16h-24z" fill={cream} strokeWidth="4" />
        </g>
        <g data-p="matrix">
          <path d="M96 176H78V286H96M192 176H210V286H192" fill="none" />
          <text {...word} x="144" y="222" fontSize="46" fill={ink}>
            1 0
          </text>
          <text {...word} x="144" y="276" fontSize="46" fill={ink}>
            0 1
          </text>
        </g>
        <g data-p="burp">
          <path d="M566 176Q560 110 650 112T738 172 650 228L590 244 600 216Q568 206 566 176Z" fill="#fff" />
          <text {...word} x="652" y="188" fontSize="46" fill={ink}>
            BURP
          </text>
        </g>
      </>
    ),
    play(tl, p) {
      const jaw = p("jaw");
      const machine = p("machine");
      gsap.set(p("burp"), { scale: 0, transformOrigin: "0% 100%" });
      gsap.set(p("chip"), { x: -210, y: -20, scale: 0.2, opacity: 0, transformOrigin: "50% 50%" });
      gsap.set(p("matrix"), { x: -260 });
      tl.to(p("matrix"), { x: 0, duration: 0.6, ease: "back.out(1.4)" }, 0)
        .to(p("look"), { x: -12, y: 4, duration: 0.2 }, 0.3)
        .to(jaw, { y: 40, duration: 0.25, ease: "back.out(2)" }, 0.9)
        .to(p("matrix"), { x: 256, duration: 0.6, ease: "power1.in" }, 1.1)
        .to(p("matrix"), { y: -90, duration: 0.3, ease: "power2.out" }, 1.1)
        .to(p("matrix"), { y: 100, duration: 0.3, ease: "power2.in" }, 1.4)
        .to(p("matrix"), { scale: 0.2, rotation: 200, transformOrigin: "50% 50%", duration: 0.6, ease: "power2.in" }, 1.1)
        .set(p("matrix"), { opacity: 0 }, 1.7)
        .to(jaw, { y: 0, duration: 0.1 }, 1.7)
        // Chews.
        .to(jaw, { y: 14, duration: 0.14, repeat: 9, yoyo: true }, 1.85)
        .to(machine, { scaleY: 0.94, scaleX: 1.04, transformOrigin: "50% 100%", duration: 0.14, repeat: 9, yoyo: true }, 1.85)
        .to(p("look"), { x: 8, y: -8, duration: 0.3 }, 1.9)
        .to(p("needle"), { rotation: 250, svgOrigin: "400 126", duration: 1.5, ease: "power1.in" }, 1.8)
        // Holds it in, then lets go.
        .to(machine, { scaleY: 1.1, scaleX: 0.93, duration: 0.4 }, 3.35)
        .to(p("look"), { x: 0, y: 0, duration: 0.1 }, 3.4)
        .to(machine, { scaleY: 0.86, scaleX: 1.1, duration: 0.12, ease: "power3.in" }, 3.8)
        .to(jaw, { y: 40, duration: 0.1 }, 3.85)
        .to(p("burp"), { scale: 1, duration: 0.3, ease: "back.out(3)" }, 3.9)
        .set(p("chip"), { opacity: 1 }, 3.9)
        .to(p("chip"), { x: 0, scale: 1, rotation: 360, duration: 0.5, ease: "power2.out" }, 3.9)
        .to(p("chip"), { y: 0, duration: 0.5, ease: "bounce.out" }, 3.95)
        .to(machine, { scaleY: 1, scaleX: 1, duration: 0.8, ease: "elastic.out(1, 0.35)" }, 3.95)
        .to(jaw, { y: 0, duration: 0.3 }, 4.4)
        .to(p("needle"), { rotation: 0, duration: 0.8 }, 4.4)
        .to(p("look"), { x: 11, y: 6, duration: 0.2 }, 4.5)
        .to(p("legA"), { y: -14, duration: 0.12, repeat: 11, yoyo: true }, 4.8)
        .fromTo(p("legB"), { y: -14 }, { y: 0, duration: 0.12, repeat: 11, yoyo: true, immediateRender: false }, 4.8)
        .to(p("chip"), { x: 290, duration: 1.4, ease: "power1.in" }, 4.8)
        .to(p("burp"), { scale: 0, duration: 0.2 }, 5.2)
        .to(p("look"), { x: 0, y: 0, duration: 0.3 }, 6.1);
    },
  },
};

export const hasLoop = (project: Project) => project.slug in scenes;

/**
 * A short, silly cartoon about the project, drawn in code and played like a GIF.
 * It only runs on screen, and holds still with reduced motion.
 */
export default function ProjectLoop({ project }: { project: Project }) {
  const root = useRef<SVGSVGElement>(null);
  const { art, play } = scenes[project.slug];

  useGSAP(
    () => {
      gsap.matchMedia().add(MQ.motion, () => {
        const svg = root.current!;
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.5, paused: true, defaults: { ease: "power2.out" } });
        play(tl, (name) => [...svg.querySelectorAll(`[data-p="${name}"]`)]);
        const observer = new IntersectionObserver(([entry]) => tl.paused(!entry.isIntersecting));
        observer.observe(svg);
        return () => observer.disconnect();
      });
    },
    { scope: root },
  );

  return (
    <svg
      ref={root}
      aria-hidden
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className="size-full bg-text"
      {...line}
    >
      {art}
    </svg>
  );
}
