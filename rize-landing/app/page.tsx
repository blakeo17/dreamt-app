import type { CSSProperties } from "react";
import { HeroFire } from "./_components/HeroFire";
import { LockerTabs } from "./_components/LockerTabs";
import { Phone } from "./_components/Phone";
import { RevealOnScroll } from "./_components/RevealOnScroll";
import { SiteFooter } from "./_components/SiteFooter";
import { SiteHeader } from "./_components/SiteHeader";
import { WaitlistCount } from "./_components/WaitlistCount";
import { WaitlistForm } from "./_components/WaitlistForm";
import { WorldMap } from "./_components/WorldMap";

const FAN_MID_SIZES = "(max-width: 640px) 56vw, (max-width: 1260px) 27vw, 340px";
const FAN_SIDE_SIZES = "(max-width: 640px) 46vw, (max-width: 1305px) 23vw, 300px";
const STEP_SIZES = "(max-width: 460px) 50vw, (max-width: 820px) 230px, 300px";

// --i slides each word in, --d fires its strike-through. Same values the
// production hero used.
const STRUCK = [
  { text: "Chud 🧌", i: "0s", d: ".75s" },
  { text: "Loser 💔", i: ".12s", d: ".95s" },
  { text: "Bum 😭", i: ".24s", d: "1.15s" },
];

export default function Home() {
  return (
    <div className="home">
      <SiteHeader />

      <header className="hero" id="top">
        <div className="wrap">
          <div className="pill">
            <b>RIZE 1.0</b>January 1 on iPhone
          </div>

          <div className="struck">
            {STRUCK.map((item) => (
              <span
                key={item.text}
                style={{ "--i": item.i, "--d": item.d } as CSSProperties}
              >
                {item.text}
              </span>
            ))}
          </div>

          <h1>
            <span className="l1">No More Excuses…</span>
            <span className="lock">Lock The F—k In</span>
          </h1>

          <p className="sub">
            It&rsquo;s not over. Join the rest of Gen Z and rise up together.
          </p>

          <WaitlistCount />
          <WaitlistForm id="join" />
        </div>

        <div className="fan">
          <div className="rays" aria-hidden="true" />
          <Phone
            className="l"
            src="/app/sherpa_chat.jpg"
            alt="Texting your Sherpa about your goal"
            sizes={FAN_SIDE_SIZES}
          />
          <Phone
            className="mid"
            src="/app/lobby_inaction.jpg"
            alt="Your habit in action at the White Peak"
            sizes={FAN_MID_SIZES}
            priority
          >
            <HeroFire />
          </Phone>
          <Phone
            className="r"
            src="/app/pick_habit.jpg"
            alt="Picking today's habit"
            sizes={FAN_SIDE_SIZES}
          />
        </div>
      </header>

      <section className="how" id="how">
        <div className="wrap">
          <div className="head rv">
            <div className="eyebrow">How RiZe works</div>
            <h2>
              Set your goal,
              <br />
              <em>climb to the peak</em>
            </h2>
          </div>

          <div className="steps">
            <article className="step rv">
              <div className="txt">
                <div className="num">01</div>
                <h3>
                  Your own <em>Sherpa</em>
                </h3>
                <p>
                  Your Sherpa is your guide up the mountain. Tell him your goal
                  and he builds your plan, with checkpoints and daily habits
                </p>
              </div>
              <Phone
                className="glow"
                src="/app/sherpa_1_3.jpg"
                alt="Telling the Sherpa your goal"
                sizes={STEP_SIZES}
              />
            </article>

            <article className="step rv flip">
              <div className="txt">
                <div className="num">02</div>
                <h3>
                  One habit. <em>That&rsquo;s it</em>
                </h3>
                <p>
                  Each day, pick one of your habits and go do it. Tap &ldquo;I
                  proved it&rdquo; when you&rsquo;re done and your streak keeps
                  climbing
                </p>
              </div>
              <Phone
                className="glow"
                src="/app/pick_habit.jpg"
                alt="Pick one habit for today"
                sizes={STEP_SIZES}
              />
            </article>

            <article className="step rv">
              <div className="txt">
                <div className="num">03</div>
                <h3>
                  Every 7 days, <em>a new world</em>
                </h3>
                <p>Every 7 days you keep your streak, you reach a new world</p>
              </div>
              <WorldMap />
            </article>

            <article className="step rv flip">
              <div className="txt">
                <div className="num">04</div>
                <h3>
                  Nobody <em>climbs alone</em>
                </h3>
                <p>
                  Team up with your friends, keep each other accountable, and
                  climb the worlds together
                </p>
              </div>
              <Phone
                className="glow"
                src="/app/team_sakura.jpg"
                alt="Your squad climbing Sakura together"
                sizes={STEP_SIZES}
              >
                <div className="moonglow" aria-hidden="true" />
              </Phone>
            </article>

            <article className="step rv">
              <div className="txt">
                <div className="num">05</div>
                <h3>
                  Build your <em>character</em>
                </h3>
                <p>
                  Make a climber that looks like you. Keep your streak going to
                  unlock new gear and outfits
                </p>
              </div>
              <LockerTabs />
            </article>
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <h2 className="rv">
            Join the community <em>now</em>
          </h2>
          <div className="see rv">See you at the top</div>

          <WaitlistCount />
          <WaitlistForm id="join-final" />
        </div>
      </section>

      <SiteFooter />
      <RevealOnScroll />
    </div>
  );
}
