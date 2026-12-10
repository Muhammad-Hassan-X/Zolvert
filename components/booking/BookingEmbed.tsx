"use client";

import { getCalApi } from "@calcom/embed-react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/Button";

const CAL_LINK = "zolvert/meet-the-founder";
// Keep in sync with site.bookingUrl.
const BOOKING_URL = site.bookingUrl;
const FALLBACK_AFTER_MS = 4000;
// Start loading Cal.com this far before the calendar scrolls into view, so it is usually
// ready by the time it is seen without costing visitors who never scroll that far.
const PRELOAD_MARGIN = "800px 0px";

type Status = "loading" | "ready" | "slow" | "failed";

// Each mount gets its own namespace. Re-using one namespace across remounts (client-side
// navigation away and back) can leave the embed bound to a detached element and render blank.
let mountCount = 0;

export function BookingEmbed() {
  const containerRef = useRef<HTMLDivElement>(null);
  // The outer box has a fixed min-height, so it can be observed before Cal.com fills it.
  const boxRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [near, setNear] = useState(false);

  // Wait until the calendar is close to the viewport before downloading Cal.com.
  useEffect(() => {
    const el = boxRef.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: PRELOAD_MARGIN },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !near) return;

    let cancelled = false;
    const namespace = `meet-the-founder-${++mountCount}`;

    const timer = window.setTimeout(() => {
      if (!cancelled) setStatus((s) => (s === "loading" ? "slow" : s));
    }, FALLBACK_AFTER_MS);

    getCalApi({ namespace }).then((cal) => {
      if (cancelled) return;
      cal("on", {
        action: "linkReady",
        callback: () => {
          if (cancelled) return;
          window.clearTimeout(timer);
          setStatus("ready");
        },
      });
      cal("on", {
        action: "linkFailed",
        callback: () => {
          if (cancelled) return;
          window.clearTimeout(timer);
          setStatus("failed");
        },
      });
      cal("ui", { hideEventTypeDetails: false, layout: "column_view", theme: "light" });
      cal("inline", {
        elementOrSelector: el,
        calLink: CAL_LINK,
        config: {
          layout: "column_view",
          useSlotsViewOnSmallScreen: "true",
          theme: "light",
          name: "",
          email: "",
        },
      });
    });

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      el.replaceChildren();
    };
  }, [near]);

  const showFallback = status === "slow" || status === "failed";

  return (
    <div ref={boxRef} className="relative min-h-[600px]">
      {/*
        The Cal.com iframe sizes itself to its content, so the page scrolls normally
        and there is no scroll box inside the scrolling page (important on mobile).
      */}
      <div
        ref={containerRef}
        data-booking-embed
        aria-hidden={status !== "ready"}
        className={status === "ready" ? "w-full" : "pointer-events-none w-full opacity-0"}
      />

      {status !== "ready" ? (
        <div className="absolute inset-0 flex flex-col">
          {showFallback ? <BookingFallback failed={status === "failed"} /> : <BookingSkeleton />}
        </div>
      ) : null}
    </div>
  );
}

function BookingSkeleton() {
  return (
    <div role="status" aria-live="polite" className="flex flex-1 flex-col gap-6 p-6 sm:p-8">
      <span className="sr-only">Loading the booking calendar…</span>
      <div aria-hidden="true" className="flex flex-1 flex-col gap-6 animate-pulse motion-reduce:animate-none">
        <div className="h-5 w-48 rounded-base bg-hairline" />
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 35 }).map((_, i) => (
            <div key={i} className="aspect-square rounded-base bg-hairline" />
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <div className="h-10 rounded-base bg-hairline" />
          <div className="h-10 rounded-base bg-hairline" />
          <div className="h-10 rounded-base bg-hairline" />
        </div>
      </div>
    </div>
  );
}

function BookingFallback({ failed }: { failed: boolean }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center sm:p-8"
    >
      <p className="max-w-sm text-[16px] font-medium text-ink">
        {failed
          ? "The booking calendar couldn't load here."
          : "The booking calendar is taking longer than usual to load."}
      </p>
      <p className="max-w-sm text-sm leading-relaxed text-muted">
        You can book directly on our Cal.com page, or email us and we&apos;ll find a time.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
          Open booking page
        </Button>
        <Button href={`mailto:${site.email}`} variant="secondary">
          {site.email}
        </Button>
      </div>
    </div>
  );
}
