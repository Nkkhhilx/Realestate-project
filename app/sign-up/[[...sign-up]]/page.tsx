import { SignUp } from "@clerk/nextjs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create your Velora account to save properties and connect with agents.",
};

export default function SignUpPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-velora-bg px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-velora-primary">
            Create your account
          </h1>
          <p className="mt-2 text-sm text-velora-secondary">
            Join Velora to save properties, send inquiries, and more.
          </p>
        </div>
        <div className="flex justify-center">
          <SignUp
            appearance={{
              elements: {
                formButtonPrimary: "bg-velora-primary hover:bg-velora-primary/90",
                card: "shadow-none",
                headerTitle: "hidden",
                headerSubtitle: "hidden",
                socialButtonsBlockButton: "border-velora-border text-velora-primary hover:bg-velora-bg",
                formFieldInput: "border-velora-border bg-velora-card text-velora-primary",
                footerActionLink: "text-velora-accent hover:text-velora-accent/80",
              },
            }}
          />
        </div>
      </div>
    </div>
  );
}
