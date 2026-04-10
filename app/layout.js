import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'] });

export const metadata = {
  title: 'Pokémon Explorer',
  description: 'Technical assessment using Next.js and PokeAPI',
};

export default function RootLayout({ children }) {
  return (
    <html lang='en' className="dark">
      <body className={`${outfit.className} bg-slate-950 text-slate-100 min-h-screen relative overflow-x-hidden selection:bg-fuchsia-500/30`}>
        <div className="fixed inset-0 z-[-1] pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-violet-600/20 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-600/20 blur-[120px]" />
        </div>
        <main className='flex min-h-screen flex-col w-full relative z-10'>
          {children}
        </main>
      </body>
    </html>
  );
}
