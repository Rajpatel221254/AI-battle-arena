import AuthForm from "../components/AuthForm";
import { useAuth } from "../../hooks/useAuth";

export default function Register() {
  const { isLoading, register } = useAuth();

  const fields = [
    {
      name: "name",
      label: "Full Name",
      type: "text",
      placeholder: "Alex Rivera",
      autoComplete: "name",
    },
    {
      name: "email",
      label: "Email Address",
      type: "email",
      placeholder: "name@company.com",
      autoComplete: "email",
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      placeholder: "Min. 6 characters",
      autoComplete: "new-password",
    },
  ];

  return (
    <AuthForm
      title="Create your Arena account"
      subtitle="Benchmark LLM outputs side-by-side in minutes."
      fields={fields}
      submitLabel="Create Account"
      isLoading={isLoading}
      onSubmit={(data) =>
        register({ name: data.name, email: data.email, password: data.password })
      }
      footerText="Already have an account?"
      footerLinkText="Sign in"
      footerLinkTo="/login"
    />
  );
}
