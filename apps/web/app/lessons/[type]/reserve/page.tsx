import type { AvailabilitySlot } from "@academy/shared";
import { ReserveButton } from "../../../../components/reservation-actions";
import { api } from "../../../../lib/api";

export default async function LessonReservePage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  const slots = await api<Array<AvailabilitySlot & { remaining: number }>>(`/lesson-types/${type}/availability`);

  return (
    <section className="stack">
      <div className="hero">
        <h1>수업 시간 선택</h1>
        <p>로그인 후 예약할 수 있습니다.</p>
      </div>
      <div className="panel slot-list">
        {(slots.data ?? []).map((slot) => (
          <div className="slot" key={slot.id}>
            <div>
              <strong>
                {new Date(slot.startsAt).toLocaleString("ko-KR")} - {new Date(slot.endsAt).toLocaleTimeString("ko-KR")}
              </strong>
              <div className="muted">잔여 {slot.remaining}자리</div>
            </div>
            <ReserveButton endpoint="/lesson-reservations" slotId={slot.id} />
          </div>
        ))}
      </div>
    </section>
  );
}
