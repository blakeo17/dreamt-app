import type { Metadata } from "next";
import { LegalShell } from "../_components/LegalShell";

export const metadata: Metadata = {
  title: "RiZe Privacy Policy",
  description: "How RiZe handles your information.",
};

export default function PrivacyPage() {
  return (
    <LegalShell current="privacy">
      <div className="top">
        <p className="eyebrow">Legal</p>
        <h1>
          Privacy <em>Policy</em>
        </h1>
        <p className="date">Last updated October 2026</p>
      </div>

      <div className="doc">
        <section>
          <p className="intro">
            Your privacy matters to us. Here&rsquo;s what RiZe collects, why,
            and the control you have over it, in plain English.
          </p>
        </section>

        <section>
          <h2>What we collect</h2>
          <p>
            Your account details (name, email, profile photo, and your Apple or
            Google sign-in). What you create in RiZe: your traits, your letter,
            your proofs, photos, comments, and progress. Your subscription
            status from Apple, but never your payment details. Basic device info
            and crash logs so we can fix bugs. On tryrize.app, the email you
            join the waitlist with, plus anonymous visit counts from Vercel
            Analytics.
          </p>
        </section>

        <section>
          <h2>How we use it</h2>
          <p>
            To run RiZe, send the notifications and emails you&rsquo;ve signed
            up for, keep the community safe, and make the app better.{" "}
            <strong>
              We never sell your information, and there are no ads in RiZe.
            </strong>
          </p>
        </section>

        <section>
          <h2>Who can see what</h2>
          <p>
            Other users can see your profile and the proofs you share to
            Community. Your private proofs, your traits, and your letter to next
            year are only for you.
          </p>
        </section>

        <section>
          <h2>Who we share it with</h2>
          <p>
            Only the services that run RiZe for us: Supabase (our database and
            sign-in), Apple and Google (sign-in, payments, and notifications),
            Loops (email), and Vercel (our website). We also share information
            if the law requires it.
          </p>
        </section>

        <section>
          <h2>Your choices</h2>
          <p>
            You can delete your account in the app anytime, and we&rsquo;ll
            remove your data within 30 days. You can also email us to get a copy
            of your data or fix something. You can unsubscribe from emails and
            turn off notifications whenever you want.
          </p>
        </section>

        <section>
          <h2>California residents</h2>
          <p>
            You have the right to know what we collect, and to ask us to delete
            or correct it. We don&rsquo;t sell or share your personal
            information. Just email us, and we won&rsquo;t treat you any
            differently for asking.
          </p>
        </section>

        <section>
          <h2>Kids</h2>
          <p>
            RiZe isn&rsquo;t for anyone under 13. If we learn a child under 13
            has signed up, we&rsquo;ll delete their account.
          </p>
        </section>

        <section>
          <h2>Keeping it safe</h2>
          <p>
            We use standard security measures to protect your information. If we
            make big changes to this policy, we&rsquo;ll let you know.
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
