"use client";

import Image from "next/image";
import { useRef, useState, type FormEvent } from "react";
import { bumpCount } from "../_lib/waitlistCount";

// Loops newsletter form endpoint, plus the mailing list new signups land in.
// The list must be public in Loops — the form endpoint silently ignores
// private lists, and the signup still succeeds without joining one.
const LOOPS_FORM_ID = "cmn85yiux0kp10i0qxkxjaca3";
const LOOPS_MAILING_LIST_ID = "cmtxjovzs5hrs0jzaa7cc12p8";

// The App Store listing, open for pre-orders until launch day.
const APP_STORE_URL = "https://apps.apple.com/app/id6827821640";

export function WaitlistForm({ id }: { id: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Restart the shake on every rejected submit, the way the design does.
  function shake() {
    const el = inputRef.current;
    if (!el) return;
    el.classList.remove("bad");
    void el.offsetWidth;
    el.classList.add("bad");
    el.focus();
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setErrorMsg("Please enter a valid email.");
      setStatus("error");
      shake();
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch(
        `https://app.loops.so/api/newsletter-form/${LOOPS_FORM_ID}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: `email=${encodeURIComponent(trimmedEmail)}&mailingLists=${encodeURIComponent(LOOPS_MAILING_LIST_ID)}`,
        }
      );

      if (res.ok) {
        setStatus("success");
        setEmail("");
        // Move this person's own number right away. The next poll of
        // /api/waitlist-count confirms it from Loops.
        bumpCount();
      } else {
        setStatus("error");
        setErrorMsg("Something went wrong — try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong — try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="thanks" role="status">
        <h3>
          You&rsquo;re <em>in.</em>
        </h3>
        <p className="t1">
          You&rsquo;ll be first through the door when RIZE opens.
        </p>
        <div className="betacard">
          <span className="new" aria-hidden="true">
            New
          </span>
          <Image
            className="ico"
            src="/rize-app-icon.png"
            alt=""
            width={44}
            height={44}
          />
          <div className="txt">
            <h4>Join the community</h4>
            <p>
              Your welcome email has your{" "}
              <b>invite to the RIZE Discord</b>. Meet the community and be
              the first to know when we launch.
            </p>
          </div>
        </div>
        <p className="t2">
          <b aria-hidden="true">!</b> Don&rsquo;t see the email? Check your
          Promotions tab.
        </p>
        <div className="preorder">
          <p>
            RIZE launches on the App Store January 1. Pre-order it now and it
            downloads automatically on launch day.
          </p>
          <a
            className="btn"
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener"
          >
            Pre-order on the App Store
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <form className="join" id={id} onSubmit={handleSubmit} noValidate>
        <label htmlFor={`${id}-email`} className="sr">
          Your email
        </label>
        <input
          ref={inputRef}
          id={`${id}-email`}
          type="email"
          name="email"
          placeholder="Your email"
          required
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="btn" type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Joining…" : "Join the waitlist"}
        </button>
      </form>
      {status === "error" && <p className="form-error">{errorMsg}</p>}
    </>
  );
}
