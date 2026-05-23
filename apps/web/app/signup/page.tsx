import { ClientForm } from "../../components/client-form";

export default function SignupPage() {
  return (
    <ClientForm
      title="회원가입"
      endpoint="/auth/signup"
      submitLabel="가입"
      successMessage="회원가입이 완료되었습니다."
      fields={[
        { name: "name", label: "이름", placeholder: "홍길동" },
        { name: "phoneNumber", label: "휴대폰 연락처", placeholder: "01012345678" },
        { name: "password", label: "비밀번호", type: "password", placeholder: "8자 이상" }
      ]}
    />
  );
}
