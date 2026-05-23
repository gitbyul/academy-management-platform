import Link from "next/link";
import type { PracticeRoom } from "@academy/shared";
import { api } from "../../lib/api";

export default async function PracticeRoomsPage() {
  const rooms = await api<PracticeRoom[]>("/practice-rooms");

  return (
    <section className="stack">
      <div className="hero">
        <h1>연습실 대여</h1>
        <p>예약할 연습실을 선택하세요.</p>
      </div>
      <div className="grid">
        {(rooms.data ?? []).map((room) => (
          <div className="card" key={room.id}>
            <h2>{room.name}</h2>
            <p className="muted">{room.description}</p>
            <p>정원 {room.capacity}명</p>
            <Link className="button" href={`/practice-rooms/${room.id}/reserve`}>
              시간 선택
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
