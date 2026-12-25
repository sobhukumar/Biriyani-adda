"use client";

import { useEffect, useState } from "react";
import { RESTAURANT } from "@/data/restaurant";

export interface RestaurantStatus {
  /**
   * Since openingTime is not yet confirmed with the owner,
   * we never display an unverified "Open Now" status.
   */
  isOpeningConfirmed: boolean;
  label: string;
  closingTime: string;
}

export function useRestaurantStatus(): RestaurantStatus {
  const [label, setLabel] = useState<string>(
    `Closing at ${RESTAURANT.hours.closingTime}`
  );

  useEffect(() => {
    if (!RESTAURANT.hours.openingTime) {
      setLabel(`Closing at ${RESTAURANT.hours.closingTime}`);
      return;
    }

    const updateStatus = () => {
      const now = new Date();
      const istTime = new Intl.DateTimeFormat("en-IN", {
        timeZone: RESTAURANT.hours.timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(now);
      const [hourStr] = istTime.split(":");
      const currentHour = Number(hourStr);

      if (currentHour >= RESTAURANT.hours.closingHour24) {
        setLabel("Closed · Opens tomorrow");
      } else {
        setLabel(`Open · Closes ${RESTAURANT.hours.closingTime}`);
      }
    };

    updateStatus();
    const interval = setInterval(updateStatus, 60_000);
    return () => clearInterval(interval);
  }, []);

  return {
    isOpeningConfirmed: Boolean(RESTAURANT.hours.openingTime),
    label,
    closingTime: RESTAURANT.hours.closingTime,
  };
}
