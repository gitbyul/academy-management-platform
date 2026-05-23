import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1>회원 self-service 예약 PoC</h1>
        <p>휴대폰 연락처로 가입하고 연습실 대여와 보강, 음정, 발음 수업 예약을 빠르게 확인합니다.</p>
      </section>
      <section className="grid">
        <div className="card">
          <h2>회원가입과 로그인</h2>
          <p className="muted">회원은 휴대폰 연락처를 유니크 식별자로 사용합니다.</p>
          <div className="actions">
            <Link className="button" href="/signup">
              회원가입
            </Link>
            <Link className="button secondary" href="/login">
              로그인
            </Link>
          </div>
        </div>
        <div className="card">
          <h2>연습실 대여</h2>
          <p className="muted">예약 가능한 연습실과 시간대를 확인하고 중복 없이 예약합니다.</p>
          <Link className="button" href="/practice-rooms">
            연습실 보기
          </Link>
        </div>
        <div className="card">
          <h2>수업 예약</h2>
          <p className="muted">보강, 음정, 발음 수업 중 필요한 수업을 선택합니다.</p>
          <Link className="button" href="/lessons">
            수업 선택
          </Link>
        </div>
        <div className="card">
          <h2>회원 정보 수정</h2>
          <p className="muted">로그인한 회원은 본인 이름과 휴대폰 연락처를 수정할 수 있습니다.</p>
          <Link className="button" href="/me">
            내 정보
          </Link>
        </div>
      </section>
    </>
  );
}
