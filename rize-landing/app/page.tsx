import type { CSSProperties } from "react";
import { Phone } from "./_components/Phone";
import { RevealOnScroll } from "./_components/RevealOnScroll";
import { SiteFooter } from "./_components/SiteFooter";
import { SiteHeader } from "./_components/SiteHeader";
import { WaitlistCount } from "./_components/WaitlistCount";
import { WaitlistForm } from "./_components/WaitlistForm";

const TRIO_SIZES = "(max-width: 640px) 46vw, (max-width: 1240px) 27vw, 330px";
const STEP_SIZES = "(max-width: 640px) 62vw, 300px";

const BECOMING_ALT =
  "Who are you becoming? Disciplined, Focused and Healthy picked";
const COMPOSE_ALT =
  "Writing your first proof: Workout for 2 hours, tagged Disciplined, with a gym photo added";
const FEED_ALT =
  "The community feed: Sam proved Workout for 2 hours with a gym photo, 12 fires and 4 comments";
const CLIMBER_ALT =
  "Your climber: a custom avatar in a parka and helmet, with body, skin and hair options";
const MAP_ALT = "Your worlds: floating islands, The Meadow, you are here, day 1 of 7";

const STRUCK = [
  { text: "Chud 🥀", i: "0s", d: ".75s" },
  { text: "Loser 💔", i: ".12s", d: ".95s" },
  { text: "Bum 😭", i: ".24s", d: "1.15s" },
];

const FACES = [
  { emoji: "👩🏽", c: "#F3D9C2", d: "0s", y: "14px" },
  { emoji: "👱‍♀️", c: "#DCE7F2", d: "-.5s", y: "6px" },
  { emoji: "👩🏻‍🦰", c: "#EBD9EA", d: "-1s", y: "-2px" },
  { emoji: "✦", you: true, d: "-1.5s", y: "-12px" },
  { emoji: "🧔🏾", c: "#DDEBD3", d: "-2s", y: "-2px" },
  { emoji: "👩🏿", c: "#F6DCCF", d: "-2.5s", y: "6px" },
  { emoji: "👦🏻", c: "#D3E9EA", d: "-3s", y: "14px" },
];

export default function Home() {
  return (
    <div className="home">
      <SiteHeader />

      <section className="hero" id="top">
        <div className="rays" aria-hidden="true" />

        <div className="herotxt wrap">
          <p className="betabar">
            <span className="tag">
              <i aria-hidden="true" />
              Beta open
            </span>
            <span className="msg">
              Testing is live on iPhone.{" "}
              <b>We&rsquo;re letting people in a few at a time.</b>
            </span>
            <span className="new" aria-hidden="true">
              New
            </span>
          </p>

          <ul
            className="struck"
            aria-label="Not a chud, not a loser, not a bum"
          >
            {STRUCK.map((item) => (
              <li
                key={item.text}
                style={{ "--i": item.i, "--d": item.d } as CSSProperties}
              >
                <s>{item.text}</s>
              </li>
            ))}
          </ul>

          <h1>
            <span className="l1">No More Excuses…</span>{" "}
            <span className="l2">Lock The F—k In</span>
          </h1>

          <p className="sub">
            It&rsquo;s <b>not</b> over. Join the rest of Gen Z and rise up
            together.
          </p>

          <div className="signup">
            <WaitlistCount />
            <WaitlistForm id="waitlist-form" />
          </div>

          <p className="fine">
            Launching soon on iPhone. Early members get first access.
          </p>
        </div>

        <div className="trio" aria-label="RiZe app screens">
          <div className="tp a">
            <div className="bob">
              <Phone src="/app/becoming.jpg" alt={BECOMING_ALT} sizes={TRIO_SIZES} />
            </div>
          </div>
          <div className="tp c">
            <div className="bob">
              <Phone src="/app/feed.jpg" alt={FEED_ALT} sizes={TRIO_SIZES} />
            </div>
          </div>
          <div className="tp b">
            <div className="bob">
              <Phone
                src="/app/compose.jpg"
                alt={COMPOSE_ALT}
                sizes={TRIO_SIZES}
                priority
              />
            </div>
          </div>
          <div className="fade" aria-hidden="true" />
        </div>
      </section>

      <section className="how" aria-labelledby="howh">
        <div className="wrap">
          <div className="secthead reveal">
            <p className="eyebrow">How RiZe works</p>
            <h2 id="howh">
              <span>One proof a day.</span>{" "}
              <span>
                <em>Everyone climbing.</em>
              </span>
            </h2>
          </div>

          <div className="steps">
            <article className="step reveal">
              <div className="txt">
                <span className="big" aria-hidden="true">
                  01
                </span>
                <h3>Decide who you&rsquo;re becoming.</h3>
                <p>Visualize the ideal version of yourself.</p>
              </div>
              <Phone src="/app/becoming.jpg" alt={BECOMING_ALT} sizes={STEP_SIZES} />
            </article>

            <article className="step flip reveal">
              <div className="txt">
                <span className="big" aria-hidden="true">
                  02
                </span>
                <h3>Take action every day.</h3>
                <p>
                  Write what you&rsquo;ll prove today, then go do it. Each proof
                  takes you 1% closer to becoming who you want to be.
                </p>
              </div>
              <Phone src="/app/compose.jpg" alt={COMPOSE_ALT} sizes={STEP_SIZES} />
            </article>

            <article className="step reveal">
              <div className="txt">
                <span className="big" aria-hidden="true">
                  03
                </span>
                <h3>
                  Rise up <em>together.</em>
                </h3>
                <p>
                  Post your wins, keep yourself accountable, grow with your
                  generation.
                </p>
              </div>
              <Phone src="/app/feed.jpg" alt={FEED_ALT} sizes={STEP_SIZES} />
            </article>

            <article className="step flip reveal">
              <div className="txt">
                <span className="big" aria-hidden="true">
                  04
                </span>
                <h3>Make them look like you.</h3>
                <p>
                  Build your own climber. Every world you finish unlocks new
                  gear, from a scarf at the top of the Mesa all the way to a
                  summit flag.
                </p>
              </div>
              <Phone src="/app/climber.jpg" alt={CLIMBER_ALT} sizes={STEP_SIZES} />
            </article>

            <article className="step reveal">
              <div className="txt">
                <span className="big" aria-hidden="true">
                  05
                </span>
                <h3>
                  Level up in real life <em>and</em> in RiZe.
                </h3>
                <p>
                  Every proof you keep moves you up the mountain. Watch your
                  world grow as you do, and climb it with the whole community.
                </p>
              </div>
              <Phone src="/app/map.jpg" alt={MAP_ALT} sizes={STEP_SIZES} />
            </article>
          </div>
        </div>
      </section>

      <section className="join" id="join" aria-labelledby="joinh">
        <div className="rays" aria-hidden="true" />
        <div className="wrap reveal">
          <ul className="faces" aria-label="People climbing together">
            {FACES.map((face, index) => (
              <li
                key={index}
                className={face.you ? "you" : undefined}
                aria-label={face.you ? "You" : undefined}
                style={
                  {
                    ...(face.c ? { "--c": face.c } : {}),
                    "--d": face.d,
                    "--y": face.y,
                  } as CSSProperties
                }
              >
                {face.emoji}
              </li>
            ))}
          </ul>

          <h2 id="joinh">
            Join the community <em>now.</em>
          </h2>
          <p className="sub">See you at the top.</p>

          <div className="signup">
            <WaitlistCount />
            <WaitlistForm id="waitlist-form-2" />
          </div>

          <p className="fine">
            Launching soon on iPhone. Early members get first access.
          </p>
        </div>
      </section>

      <SiteFooter />
      <RevealOnScroll />
    </div>
  );
}
