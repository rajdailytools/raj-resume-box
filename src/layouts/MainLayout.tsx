import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { BottomNav } from '../components/BottomNav';
import { SearchModal } from '../components/SearchModal';
import { MonetagAds } from '../components/ads/MonetagAds';
import { HilltopAds } from '../components/ads/HilltopAds';
import { useTheme } from '../hooks/useTheme';

export function MainLayout() {
  const { theme, toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7FF] dark:bg-[#0F0D24] text-[#1E1B4B] dark:text-[#F5F3FF] transition-colors pb-20 lg:pb-0">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => setSearchOpen(true)}
      />
      <main className="flex-1">
        <Outlet context={{ openSearch: () => setSearchOpen(true) }} />
      </main>
      <Footer />
      <BottomNav />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <MonetagAds />
      <HilltopAds />
    </div>
  );
}
