import type { Metadata } from "next";
import Link from "next/link";
import { DocShell } from "../_components/DocShell";

export const metadata: Metadata = {
  title: "RiZe Terms of Service",
  description: "The terms you agree to when you use RiZe.",
};

export default function TermsPage() {
  return (
    <DocShell
      heading={
        <>
          Terms of <em>Service</em>
        </>
      }
      updated="Last updated December 2026"
      intro={
        <>
          These terms are the deal between you and Newbury AI LLC, the team
          behind RiZe, for using the RiZe app and tryrize.app. By using RiZe,
          you agree to them and to our{" "}
          <Link className="inl" href="/privacy">
            Privacy Policy
          </Link>
          .
        </>
      }
    >
      <section>
        <h2>Using RiZe</h2>
        <p>
          You need to be 13 or older to use RiZe, and if you&rsquo;re under 18,
          a parent or guardian needs to be okay with it. Keep your login safe.
          You&rsquo;re responsible for what happens on your account.
        </p>
      </section>

      <section>
        <h2>Look after yourself</h2>
        <p>
          RiZe is here to keep you motivated. It isn&rsquo;t medical, mental
          health, fitness, nutrition, financial, or legal advice. You choose
          your habits, so do them safely. Never risk your health or anyone
          else&rsquo;s to keep a streak. Anything you do is at your own risk.
        </p>
      </section>

      <section>
        <h2>Your Sherpa</h2>
        <p>
          Your Sherpa is an AI coach. He builds your plan and helps you adjust
          it, but he can get things wrong, so use your own judgment. Nothing in
          your plan changes unless you confirm it. Your Sherpa isn&rsquo;t a
          doctor, therapist, or crisis service. If you&rsquo;re struggling or
          thinking about hurting yourself, contact your local emergency number
          or a crisis line right away. <b>In the US, you can call or text 988.</b>
        </p>
      </section>

      <section>
        <h2>Subscriptions</h2>
        <p>
          RiZe needs a subscription, which you buy through Apple. You&rsquo;ll
          see the price and plan length before you buy. A free trial turns into
          a paid plan when it ends, and plans renew automatically, unless you
          cancel at least 24 hours before. You can manage or cancel anytime in
          your iPhone&rsquo;s Settings, under your name → Subscriptions.
          Deleting the app doesn&rsquo;t cancel it. Refunds are handled by
          Apple.
        </p>
      </section>

      <section>
        <h2>Your content</h2>
        <p>
          What you create is yours. You let us store it and show it where needed
          to run RiZe. Your why, your Sherpa chats, your letter, and your
          journal are just for you. Your profile, goals, and Community posts can
          be seen by other users, unless you make your account private or hide
          your goals in Settings, and your habits and notes can be seen by your
          teammates. Only post things you have the right to share.
        </p>
      </section>

      <section>
        <h2>Your one-year letter</h2>
        <p>
          Once you seal your letter, it can&rsquo;t be changed or read until its
          open date. We work hard to keep it safe, but we can&rsquo;t promise it
          will never be lost.
        </p>
      </section>

      <section>
        <h2>Community and teams</h2>
        <p>
          We have zero tolerance for abuse. No sexual content, harassment, hate
          or slurs, threats, promoting self-harm or dangerous challenges,
          illegal stuff, spam, or pretending to be someone else. You can report
          or block anyone from the ••• menu. We automatically check shared
          content for slurs and safety risks, we review reports quickly, and we
          remove content and accounts that break these rules. Team leaders can
          remove members who miss 3 days in a row.
        </p>
      </section>

      <section>
        <h2>Ending things</h2>
        <p>
          You can delete your account anytime in the app. We may suspend or
          remove accounts that break these terms.
        </p>
      </section>

      <section>
        <h2>The legal bits</h2>
        <p>
          RiZe is provided as it is. We work hard on it, but we can&rsquo;t
          promise it will always work perfectly or that your streaks or data
          will never be lost. As far as the law allows, we aren&rsquo;t liable
          for indirect losses, and our total liability is limited to what you
          paid us in the last 12 months, or $50 if that&rsquo;s more. These
          terms are governed by California law. If you got RiZe from the App
          Store, Apple&rsquo;s standard app terms apply too, and Apple
          isn&rsquo;t responsible for RiZe. We may update these terms, and
          we&rsquo;ll let you know about big changes.
        </p>
      </section>

      <section>
        <h2>Questions?</h2>
        <p>
          Email us anytime at{" "}
          <a className="inl" href="mailto:support@tryrize.app">
            support@tryrize.app
          </a>
          .
        </p>
      </section>
    </DocShell>
  );
}
