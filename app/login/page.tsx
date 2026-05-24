import { LockKeyhole, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  return (
    <main className="login-page">
      <section className="login-panel">
        <div className="login-copy">
          <ShieldCheck size={28} />
          <h1>SupportHub access</h1>
          <p>
            Use your internal operations account. Demo seed users share the password
            <strong> SupportHub!2026</strong>.
          </p>
        </div>

        <form className="login-form">
          <label>
            Email
            <input defaultValue="maya.lindholm@northstar.example" type="email" />
          </label>
          <label>
            Password
            <input defaultValue="SupportHub!2026" type="password" />
          </label>
          <button type="button">
            <LockKeyhole size={17} />
            Sign in
          </button>
          <span>JWT sessions expire after 8 hours. Inactive users are rejected by the API.</span>
        </form>
      </section>
    </main>
  );
}
