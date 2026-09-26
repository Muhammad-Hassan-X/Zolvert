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
    <Cal
      namespace="meet-the-founder"
      calLink="zolvert/meet-the-founder"
      style={{ width: "100%", height: "100%", overflow: "auto" }}
      config={{ layout: "column_view", useSlotsViewOnSmallScreen: "true", theme: "light" }}
    />
  );
}