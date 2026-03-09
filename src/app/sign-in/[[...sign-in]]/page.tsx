import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950 p-4">
      <div className="w-full max-w-md">
        <SignIn 
          appearance={{
            elements: {
              rootBox: "mx-auto w-full",
              card: "shadow-xl border border-slate-200 dark:border-slate-800",
              headerTitle: "text-2xl font-bold font-sans",
              formButtonPrimary: "bg-primary hover:bg-blue-700 font-sans",
            }
          }}
        />
      </div>
    </div>
  );
}
