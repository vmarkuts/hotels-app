import { AuthPanel } from "@/components/auth-forms";

export default function LoginPage() {
  return (
    <div className="px-6 py-20">
      <AuthPanel mode="login" />
    </div>
  );
}
