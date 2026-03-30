"use client";
import { useRouter } from 'next/navigation';
import StatusBar from '@/components/ui/StatusBar';
import { signIn } from 'next-auth/react';

export default function Login() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <div className="flex-1 flex flex-col h-screen bg-[var(--surface)] relative p-6">
      <StatusBar />
      
      <div className="mt-16 mb-12">
        <h2 className="text-[2rem] text-[var(--dark)] mb-2 font-extrabold">Welcome Back!</h2>
        <p className="text-[var(--text-light)]">Sign in to continue your journey.</p>
      </div>

      <form onSubmit={handleLogin} className="flex-1 flex flex-col">
        <div className="input-group">
          <label>Email Address</label>
          <input type="email" placeholder="alex@example.com" defaultValue="alex@example.com" />
        </div>
        
        <div className="input-group">
          <label>Password</label>
          <input type="password" placeholder="••••••••" defaultValue="password123" />
        </div>

        <div className="text-right mb-8 text-[var(--primary)] text-sm font-semibold cursor-pointer">
          Forgot Password?
        </div>

        <button type="submit" className="btn mb-4 shadow-sm">Sign In</button>
        <button type="button" onClick={() => signIn('google', { callbackUrl: '/dashboard' })} className="btn btn-outline flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" width="20" alt="Google" /> 
          Continue with Google
        </button>
      </form>
      
      <p className="text-center mt-8 text-[var(--text-light)] text-sm pb-8">
        Don't have an account? <span className="text-[var(--primary)] font-semibold cursor-pointer">Sign Up</span>
      </p>
    </div>
  );
}
