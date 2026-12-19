import { SignInView, signInMetadata } from "@/views/auth";

export const metadata = signInMetadata;

export default function LoginPage() {
  return <SignInView />;
}
