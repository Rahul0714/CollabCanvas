"use client";

import { WS_URL } from "@/config";
import { useEffect, useState } from "react";
import Canvas from "./Canvas";

export function RoomCanvas({ roomId }: { roomId: string }) {
  const [socket, setSocket] = useState<WebSocket | null>(null);

  useEffect(() => {
    const ws = new WebSocket(
      `${WS_URL}?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJlZGJkMzBjNC02YWFmLTRmZDEtOTZiNi0xZmU2NzE0OTY4ZWEiLCJpYXQiOjE3NjA3NzA2NjYsImV4cCI6MTc2MzM2MjY2Nn0.g827i-rNxcjRjDkQ6hl0KEEH1oAm0_wEpaiyijBu08Y`
    );

    ws.onopen = () => {
      setSocket(ws);
      ws.send(
        JSON.stringify({
          type: "join_room",
          roomId,
        })
      );
    };
  }, [roomId]);

  if (!socket) {
    return <div>Loading chat shapes for you.....</div>;
  }

  return (
    <div>
      <Canvas roomId={roomId} socket={socket} />
    </div>
  );
}
