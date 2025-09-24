'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/constants';
import '@ant-design/v5-patch-for-react-19';


export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to dashboard for now
    // In a real app, you'd check authentication status here
    router.push(ROUTES.DASHBOARD);
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          ISP Billing Solution
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Redirecting to dashboard...
        </p>
      </div>
    </div>
  );
}