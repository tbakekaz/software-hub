import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const runtime = 'edge';

export const metadata = {
  title: 'PDF + MP3 Жинағы | Qytai Tili Hub',
  description: 'Қытай тіліне арналған 50 негізгі сөйлем үлгісі. Офлайн оқуға арналған PDF және дұрыс айтылуын үйрететін MP3 аудио жинағы.',
};

export default function ProductPage() {
  return (
    <div className="w-full min-h-screen bg-background-light dark:bg-background-dark text-foreground py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <div className="mb-8">
          <Link href="/qytai-tili-hub" className="text-primary hover:underline inline-flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            Басты бетке оралу
          </Link>
        </div>

        <div className="bg-background rounded-3xl p-8 sm:p-12 border shadow-sm">

          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              Жақында қолжетімді
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              Қытай тіліне арналған 50 негізгі сөйлем үлгісі
            </h1>
            <p className="text-xl text-foreground/70 mb-4">
              PDF + MP3 аудио жинағы
            </p>
            <div className="text-3xl font-bold text-primary mt-6">
              ₸ 2 990 <span className="text-lg text-foreground/50 line-through ml-2">₸ 5 000</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            {/* What's included */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>
                Жинаққа не кіреді?
              </h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <div className="mt-1 text-green-500">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  <span className="text-foreground/80">Офлайн оқуға арналған жоғары сапалы <strong>PDF кітапша</strong></span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1 text-green-500">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  <span className="text-foreground/80">Әр сөйлемнің дұрыс айтылуын көрсететін <strong>MP3 аудиофайлдар</strong></span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1 text-green-500">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  <span className="text-foreground/80">Грамматика және сөз қолданысы бойынша <strong>қосымша түсіндірмелер</strong></span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1 text-green-500">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  <span className="text-foreground/80">Смартфоннан оқуға ыңғайлы формат</span>
                </li>
              </ul>
            </div>

            {/* Who is it for */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                Кімдерге арналған?
              </h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <div className="mt-1 text-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 16 16 12 12 8"></polyline><line x1="8" y1="12" x2="16" y2="12"></line></svg>
                  </div>
                  <span className="text-foreground/80">Қытай тілін нөлден бастап үйренгісі келетіндерге</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1 text-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 16 16 12 12 8"></polyline><line x1="8" y1="12" x2="16" y2="12"></line></svg>
                  </div>
                  <span className="text-foreground/80">Қытайға оқуға немесе саяхатқа баратындарға</span>
                </li>
                <li className="flex gap-3">
                  <div className="mt-1 text-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 16 16 12 12 8"></polyline><line x1="8" y1="12" x2="16" y2="12"></line></svg>
                  </div>
                  <span className="text-foreground/80">Қытайлық серіктестермен жұмыс істейтін кәсіпкерлерге</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Waitlist Form */}
          <div className="bg-primary/5 rounded-2xl p-8 text-center border border-primary/10">
            <h3 className="text-2xl font-bold mb-4">Жинақ дайын болғанда хабарлама алыңыз</h3>
            <p className="text-foreground/70 mb-8 max-w-lg mx-auto">
              Өз электронды поштаңызды қалдырыңыз, біз жинақ сатылымға шыққан бойда сізге хабарлаймыз және <strong>20% жеңілдік</strong> береміз.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => { e.preventDefault(); alert('Тіркелгеніңіз үшін рақмет! Жақында хабарласамыз.'); }}>
              <input
                type="email"
                placeholder="Сіздің e-mail мекенжайыңыз"
                required
                className="flex-1 px-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <Button type="submit" size="lg" className="h-[50px] whitespace-nowrap">
                Кезекке тұру
              </Button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
