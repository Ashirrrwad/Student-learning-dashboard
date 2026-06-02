import '../index.css';
import React from 'react';

export const metadata = {
  title: 'Aether Academic: Next-Gen Student Learning Dashboard',
  description: 'Premium student workspace designed for high-fidelity curriculum tracking with real-time Supabase integrations.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#09090B] antialiased">
        {children}
      </body>
    </html>
  );
}
