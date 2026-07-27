import { useState, useCallback } from "react";
import { AlertTriangle, MapPin, CheckCircle2, ShieldAlert } from "lucide-react";
import { cn } from "../utils";
import { motion, AnimatePresence } from "motion/react";

export function PanicButton() {
  const [status, setStatus] = useState<"idle" | "locating" | "sending" | "active">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const triggerPanic = useCallback(() => {
    setStatus("locating");
    setErrorMessage("");

    if (!navigator.geolocation) {
      setErrorMessage("Geolocation is not supported by your browser.");
      setStatus("idle");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        setStatus("sending");
        try {
          const res = await fetch("/api/emergency", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              lat: position.coords.latitude,
              lng: position.coords.longitude,
              timestamp: new Date().toISOString()
            })
          });
          
          if (res.ok) {
            setStatus("active");
            setTimeout(() => setStatus("idle"), 10000); // Reset after 10s for demo
          } else {
            throw new Error("Failed to send alert.");
          }
        } catch (err) {
          setErrorMessage("Failed to connect to emergency services.");
          setStatus("idle");
        }
      },
      (error) => {
        setErrorMessage("Unable to retrieve your location. Please check permissions.");
        setStatus("idle");
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {status === "active" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="mb-4 bg-red-100 border border-red-500 text-red-800 px-4 py-3 rounded-lg shadow-lg max-w-xs text-sm flex items-start gap-2"
          >
            <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Alert Sent</p>
              <p>Your location has been shared with emergency responders and trusted contacts.</p>
            </div>
          </motion.div>
        )}
        {errorMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="mb-4 bg-yellow-100 border border-yellow-500 text-yellow-800 px-4 py-3 rounded-lg shadow-lg max-w-xs text-sm"
          >
            {errorMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={triggerPanic}
        disabled={status !== "idle"}
        className={cn(
          "relative flex items-center justify-center w-20 h-20 rounded-full shadow-2xl focus:outline-none focus:ring-4 focus:ring-red-300 transition-all",
          status === "idle" ? "bg-red-600 hover:bg-red-700 active:scale-95" : "bg-red-800 cursor-wait",
          status === "active" && "bg-red-600 ring-4 ring-red-400 animate-pulse"
        )}
        aria-label="Panic Button - Send Emergency Alert"
      >
        {status === "idle" && <AlertTriangle className="w-10 h-10 text-white" />}
        {status === "locating" && <MapPin className="w-8 h-8 text-white animate-bounce" />}
        {status === "sending" && <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin" />}
        {status === "active" && <ShieldAlert className="w-10 h-10 text-white" />}
      </button>
    </div>
  );
}
