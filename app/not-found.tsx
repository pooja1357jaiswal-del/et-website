import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-xl rounded-[28px] border border-white/10 bg-[#0d1110] p-10 text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-emerald-300">404</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.06em] text-white">Page not found</h1>
        <p className="mt-4 text-base text-secondary">The page you are looking for does not exist or has moved.</p>
        <div className="mt-8 flex justify-center">
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" /> Return home
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
