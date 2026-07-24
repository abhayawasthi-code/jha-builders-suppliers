import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import api from "../api";

/**
 * Gate for the public team routes. The admin switch that hides Team from the
 * navbar also has to close the pages — otherwise /team stays reachable to
 * anyone who types the address, follows an old link, or arrives from search.
 */
export default function RequireTeamEnabled({ children }) {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    let cancelled = false;

    api
      .get("/settings")
      .then(({ data }) => {
        if (cancelled) return;
        setStatus(data.settings?.showTeamInNavbar !== false ? "on" : "off");
      })
      // If the setting cannot be read, keep the section closed rather than
      // exposing it by accident.
      .catch(() => {
        if (!cancelled) setStatus("off");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Nothing is painted until we know, so the page never flashes into view.
  if (status === "checking") return null;
  if (status === "off") return <Navigate to="/home" replace />;

  return children;
}
