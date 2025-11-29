import Hero from '@/components/Hero';
import Features from '@/components/Features';
import ChatWidget from '@/components/ChatWidget';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Hero />
      <Features />
      <ChatWidget />
    </main>
  );
}
