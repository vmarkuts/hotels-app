import { AuthPanel } from "@/components/auth-forms";

export default function ForgotPasswordPage() {
  return (
    <div className="px-6 py-20">
      <AuthPanel mode="forgot" />
    </div>
  );
}
