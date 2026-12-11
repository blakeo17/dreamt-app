import type { Metadata } from "next";
import { DocShell } from "../_components/DocShell";

export const metadata: Metadata = {
  title: "RIZE Privacy Policy",
  description: "How RIZE handles your information.",
};

export default function PrivacyPage() {
  return (
    <DocShell
      heading={
        <>
          Privacy <em>Policy</em>
        </>
      }
      updated="Last updated December 2026"
      intro={
        <>
          Your privacy matters to us. Here&rsquo;s what RIZE collects, why, and
          the control you have over it, in plain English.
        </>
      }
    >
      <section>
        <h2>What we collect</h2>
        <ul>
          <li>
            <b>Your account:</b> your name, email, profile photo, bio, and your
            Apple or Google sign-in. Your age range, if Apple shares it with us.
          </li>
          <li>
            <b>Your goals and plan:</b> your one-year goal, your why, your
            checkpoints, side goals, and daily habits.
          </li>
          <li>
            <b>Your days:</b> which habit you did, rest days, how it felt (Easy,
            Just right, Hard), and any notes you add.
          </li>
          <li>
            <b>Your Sherpa chats:</b> the messages you send your Sherpa and his
            replies.
          </li>
          <li>
            <b>What you write for yourself:</b> your one-year letter and your
            journal.
          </li>
          <li>
            <b>What you share:</b> posts, photos and videos, replies, likes,
            messages, team chats, and the teams you join.
          </li>
          <li>
            <b>Your climber:</b> your character, gear, streak, and progress.
          </li>
          <li>
            <b>Your subscription:</b> whether you have an active plan or trial,
            from Apple. We never see your payment details.
          </li>
          <li>
            <b>App and device info:</b> how you use the app (like which screens
            you open), your device model and iOS version, and crash logs, so we
            can fix bugs and improve RIZE.
          </li>
          <li>
            <b>On tryrize.app:</b> the email you join the waitlist with, plus
            anonymous visit counts.
          </li>
        </ul>
      </section>

      <section>
        <h2>How we use it</h2>
        <p>
          To run RIZE: build your plan, power your Sherpa, track your streak,
          connect you with your teams and the community, send the notifications
          and emails you&rsquo;ve signed up for, keep the community safe, and
          make the app better.{" "}
          <b>
            We never sell your information, and there are no ads in RIZE.
          </b>
        </p>
      </section>

      <section>
        <h2>Your Sherpa</h2>
        <p>
          Your Sherpa is an AI coach. To build your plan and reply to you, we
          send the AI service the parts of your account it needs: your first
          name, your goal and why, plan, habits, recent days, feelings and
          notes, and your chat. We don&rsquo;t send your letter, your journal,
          or anyone else&rsquo;s information. The AI services we use process
          this only to give you a reply.
        </p>
      </section>

      <section>
        <h2>Who can see what</h2>
        <ul>
          <li>
            <b>Anyone on RIZE:</b> your profile, your goals (main goal, side
            goals, and finished goals), and the posts you share to Community. If
            your account is private, only followers you approve see your goals
            and posts. You can also hide your goals from everyone in Settings,
            on a public or private account.
          </li>
          <li>
            <b>Your teammates:</b> your daily habits, whether you&rsquo;ve done
            today&rsquo;s habit, and your notes.
          </li>
          <li>
            <b>People you message:</b> your messages.
          </li>
          <li>
            <b>Only you:</b> your why, your Sherpa chats, your one-year letter,
            your journal, and your feelings on each habit.
          </li>
        </ul>
        <p>
          Your letter stays sealed until its open date. Not even you can read it
          before then.
        </p>
      </section>

      <section>
        <h2>Keeping the community safe</h2>
        <p>
          We automatically check posts, photos and videos, replies, messages,
          team chats, profile names, and Sherpa chats for hateful slurs and
          signs that someone may be thinking about hurting themselves. Messages
          with slurs aren&rsquo;t sent. If something suggests someone may be at risk, we show them
          support resources, and posts that suggest it are held for review
          instead of going public. We never scan your letter or your journal.
        </p>
      </section>

      <section>
        <h2>Who we share it with</h2>
        <p>Only the services that run RIZE for us:</p>
        <ul>
          <li>
            <b>Supabase:</b> our database, storage, and sign-in
          </li>
          <li>
            <b>Anthropic</b> (our main AI provider) <b>and OpenAI</b> (our
            backup): your Sherpa. OpenAI also checks uploaded photos and videos
            for safety.
          </li>
          <li>
            <b>Apple and Google:</b> sign-in, payments, and notifications
          </li>
          <li>
            <b>RevenueCat:</b> your subscription status
          </li>
          <li>
            <b>Superwall:</b> our subscription screens
          </li>
          <li>
            <b>Mixpanel:</b> app usage stats (never what you write)
          </li>
          <li>
            <b>Sentry:</b> crash reports
          </li>
          <li>
            <b>Loops:</b> email
          </li>
          <li>
            <b>Vercel:</b> our website
          </li>
        </ul>
        <p>We also share information if the law requires it.</p>
      </section>

      <section>
        <h2>How long we keep it</h2>
        <p>
          We keep your information while your account is open. When you delete
          your account, we remove your data, including your posts, messages,
          letter, journal, and Sherpa chats, within 30 days. Backups clear out
          on their normal schedule after that.
        </p>
      </section>

      <section>
        <h2>Your choices</h2>
        <ul>
          <li>
            Delete your account in the app anytime (You → Settings → Delete
            account).
          </li>
          <li>Email us to get a copy of your data or to fix something.</li>
          <li>
            Turn off notifications and unsubscribe from emails whenever you
            want.
          </li>
          <li>Block or report anyone from the ••• menu.</li>
        </ul>
      </section>

      <section>
        <h2>California residents</h2>
        <p>
          You have the right to know what we collect, and to ask us to delete or
          correct it. We don&rsquo;t sell or share your personal information.
          Just email us, and we won&rsquo;t treat you any differently for
          asking.
        </p>
      </section>

      <section>
        <h2>If you&rsquo;re in the EU or UK</h2>
        <p>
          We use your information to provide the app you signed up for, to keep
          RIZE safe, and (for app usage stats) because it helps us improve RIZE.
          You can ask us to access, correct, delete, or export your data, or
          object to how we use it, by emailing{" "}
          <a className="inl" href="mailto:support@tryrize.app">
            support@tryrize.app
          </a>
          . You can also complain to your local data protection authority. Some
          of the services we use are in the US, and they protect your data with
          standard contractual safeguards.
        </p>
      </section>

      <section>
        <h2>Teens and kids</h2>
        <p>
          RIZE is for people 13 and older. If you&rsquo;re under 18, a parent or
          guardian needs to be okay with you using it. We may use age
          information from Apple to follow the laws where you live. If we learn
          a child under 13 has signed up, we&rsquo;ll delete their account.
        </p>
      </section>

      <section>
        <h2>Keeping it safe</h2>
        <p>
          We use standard security measures to protect your information, and
          each person&rsquo;s private data is locked to their own account. If we
          make big changes to this policy, we&rsquo;ll let you know.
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
