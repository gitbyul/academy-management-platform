import { ClientForm } from "../../components/client-form";

export default function LoginPage() {
  return (
    <ClientForm
      title="로그인"
      endpoint="/auth/login"
      submitLabel="로그인"
      successMessage="로그인되었습니다."
      fields={[
        { name: "phoneNumber", label: "휴대폰 연락처", placeholder: "01012345678" },
        { name: "password", label: "비밀번호", type: "password" }
      ]}
    />
  );
}
