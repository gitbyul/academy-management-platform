import { ClientForm } from "../../components/client-form";

export default function MePage() {
  return (
    <ClientForm
      title="회원 정보 수정"
      endpoint="/me"
      method="PATCH"
      submitLabel="저장"
      successMessage="회원 정보가 수정되었습니다."
      fields={[
        { name: "name", label: "이름", placeholder: "변경할 이름" },
        { name: "phoneNumber", label: "휴대폰 연락처", placeholder: "01099998888" }
      ]}
    />
  );
}
