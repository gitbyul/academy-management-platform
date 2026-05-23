"use client";

import { useState } from "react";
import { api } from "../lib/api";

export function ReserveButton({
  endpoint,
  slotId
}: {
  endpoint: "/practice-room-reservations" | "/lesson-reservations";
  slotId: string;
}) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function reserve() {
    setMessage("");
    setError("");
    const result = await api(endpoint, {
      method: "POST",
      body: JSON.stringify({ slotId })
    });
    if (result.error) {
      setError(result.error.message);
      return;
    }
    setMessage("예약이 완료되었습니다.");
  }

  return (
    <div className="stack">
      <button className="button" type="button" onClick={reserve}>
        예약
      </button>
      {message ? <span className="message">{message}</span> : null}
      {error ? <span className="message error">{error}</span> : null}
    </div>
  );
}
