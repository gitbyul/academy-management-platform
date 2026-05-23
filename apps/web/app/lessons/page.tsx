import Link from "next/link";
import type { LessonType } from "@academy/shared";
import { api } from "../../lib/api";

export default async function LessonsPage() {
  const lessonTypes = await api<LessonType[]>("/lesson-types");

  return (
    <section className="stack">
      <div className="hero">
        <h1>수업 예약</h1>
        <p>보강, 음정, 발음 수업 중 예약할 유형을 선택하세요.</p>
      </div>
      <div className="grid">
        {(lessonTypes.data ?? []).map((lessonType) => (
          <div className="card" key={lessonType.id}>
            <h2>{lessonType.name}</h2>
            <p className="muted">수업 시간 {lessonType.durationMinutes}분</p>
            <p>정원 {lessonType.capacity}명</p>
            <Link className="button" href={`/lessons/${lessonType.id}/reserve`}>
              시간 선택
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
