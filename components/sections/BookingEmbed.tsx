"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";

export function BookingEmbed() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "meet-the-founder" });
      cal("ui", { hideEventTypeDetails: false, layout: "column_view", theme: "light" });
    })();
  }, []);

  return (
    <div
      data-lenis-prevent
      className="h-full w-full overflow-y-auto overscroll-contain"
    >
      <Cal
        namespace="meet-the-founder"
        calLink="zolvert/meet-the-founder"
        data-lenis-allow
        style={{ width: "100%", minHeight: "100%" }}
        config={{
          layout: "column_view",
          useSlotsViewOnSmallScreen: "true",
          theme: "light",
          name: "",
          email: "",
        }}
      />
    </div>
  );
}
