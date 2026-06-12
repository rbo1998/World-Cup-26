import './style.css';
import type { Metadata, Viewport } from 'next';
export const metadata: Metadata = { title: 'WorldCup 26', description: 'Pronostics Coupe du Monde 2026', manifest: '/manifest.json' };
export const viewport: Viewport = { themeColor: '#0b1220' };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="fr"><body>{children}</body></html>; }
