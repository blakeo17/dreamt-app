import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "../_components/LegalShell";

export const metadata: Metadata = {
  title: "RiZe Terms of Service",
  description: "The terms for using RiZe and tryrize.app.",
};

export default function TermsPage() {
  return (
    <LegalShell current="terms">
      <div className="top">
        <p className="eyebrow">Legal</p>
        <h1>
          Terms of <em>Service</em>
        </h1>
        <p className="date">Last updated October 2026</p>
      </div>

      <div className="doc">
        <section>
          <p className="intro">
            These terms are the deal between you and Newbury AI LLC, the team
            behind RiZe, for using the RiZe app and tryrize.app. By using RiZe,
            you agree to them and to our <Link href="/privacy">Privacy Policy</Link>.
          </p>
        </section>

        <section>
          <h2>Using RiZe</h2>
          <p>
            You need to be 13 or older to use RiZe, and if you&rsquo;re under
            18, a parent or guardian needs to be okay with it. Keep your login
            safe. You&rsquo;re responsible for what happens on your account.
          </p>
        </section>

        <section>
          <h2>Look after yourself</h2>
          <p>
            RiZe is here to keep you motivated. It isn&rsquo;t medical, fitness,
            or nutrition advice. You choose your proofs, so do them safely.
            Never risk your health or anyone else&rsquo;s to keep a streak.
            Anything you do is at your own risk.
          </p>
        </section>

        <section>
          <h2>Subscriptions</h2>
          <p>
            Some features need a subscription, which you buy through Apple. A
            free trial turns into a paid plan when it ends, and plans renew
            automatically, unless you cancel at least 24 hours before. You can
            manage or cancel anytime in your iPhone&rsquo;s Settings, under your
            name → Subscriptions. Deleting the app doesn&rsquo;t cancel it.
            Refunds are handled by Apple.
          </p>
        </section>

        <section>
          <h2>Your content</h2>
          <p>
            What you post is yours. You let us store it and show it where needed
            to run RiZe. Private proofs are just for you. Community proofs can
            be seen and commented on by other users, and anyone can copy the
            goal for themselves. Only post things you have the right to share.
          </p>
        </section>

        <section>
          <h2>Community rules</h2>
          <p>
            We have zero tolerance for abuse. No sexual content, harassment,
            hate, threats, promoting self-harm or dangerous challenges, illegal
            stuff, spam, or pretending to be someone else. You can report or
            block anyone from the ••• menu. We review reports quickly, and we
            remove content and accounts that break these rules.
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
            <a href="mailto:support@tryrize.app">support@tryrize.app</a>.
          </p>
        </section>
      </div>
    </LegalShell>
  );
}
