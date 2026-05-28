import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const runtime = 'edge';

export const metadata = {
  title: 'Qytai Tili Hub | Қытай тілін нөлден бастап үйреніңіз',
  description: 'Қытай тілін үйренуге арналған ең пайдалы 50 сөйлем, аудио және PDF материалдары.',
};

export default function QytaiLandingPage() {
  return (
    <div className="relative w-full min-h-screen overflow-x-hidden font-display bg-background-light dark:bg-background-dark text-foreground">
      {/* Background Gradient */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-br from-primary/20 via-background-light to-background-light dark:from-primary/10 dark:via-background-dark dark:to-background-dark -z-10" />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
            Қытай тілін <span className="text-primary">нөлден бастап</span> үйреніңіз
          </h1>
          <p className="text-xl text-foreground/80 mb-10 leading-relaxed">
            Күнделікті өмірде, саяхатта және бизнесте ең көп қолданылатын қытайша сөйлемдерді
            қазақ тіліндегі түсіндірмелермен, пиньиньмен және аудио материалдармен оңай меңгеріңіз.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/qytai-tili-hub/phrases">
              <Button size="lg" className="text-lg px-8 h-14 w-full sm:w-auto">
                Тегін бастау
              </Button>
            </Link>
            <Link href="/qytai-tili-hub/product">
              <Button variant="outline" size="lg" className="text-lg px-8 h-14 border-primary text-primary hover:bg-primary/5 w-full sm:w-auto">
                PDF жинағын алу
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="bg-background rounded-2xl p-8 border shadow-sm">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 8 6 6"></path><path d="m4 14 6-6 2-3"></path><path d="M2 5h12"></path><path d="M7 2h1"></path><path d="m22 22-5-10-5 10"></path><path d="M14 18h6"></path></svg>
            </div>
            <h3 className="text-xl font-bold mb-3">Қазақша түсіндірме</h3>
            <p className="text-foreground/70">
              Әрбір сөйлемнің дәл мағынасы мен қолданылу аясы қазақ тілінде анық әрі ұғынықты жазылған.
            </p>
          </div>
          <div className="bg-background rounded-2xl p-8 border shadow-sm">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
            </div>
            <h3 className="text-xl font-bold mb-3">Пиньинь және Аудио</h3>
            <p className="text-foreground/70">
              Дұрыс оқылуын қамтамасыз ету үшін пиньинь транскрипциясы берілген. Келешекте аудио нұсқасы қосылады.
            </p>
          </div>
          <div className="bg-background rounded-2xl p-8 border shadow-sm">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
            </div>
            <h3 className="text-xl font-bold mb-3">Офлайн оқу</h3>
            <p className="text-foreground/70">
              Материалдарды PDF форматында жүктеп алып, кез келген уақытта, кез келген жерде оқи аласыз.
            </p>
          </div>
        </div>

        {/* Why Learn Chinese Section */}
        <div className="bg-primary/5 rounded-3xl p-8 sm:p-12 mb-24 border border-primary/10">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Неліктен қытай тілін үйрену керек?</h2>
            <p className="text-lg text-foreground/70">
              Қытай тілі — әлемдегі ең көп тараған тілдердің бірі, ол сізге жаңа мүмкіндіктер есігін ашады.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="flex gap-4 items-start">
              <div className="mt-1 text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Бизнес және мансап</h4>
                <p className="text-foreground/70">Қытаймен сауда-саттық жасау және жұмыс барысында артықшылыққа ие болу.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="mt-1 text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Білім алу</h4>
                <p className="text-foreground/70">Қытайдың жетекші университеттерінде оқу және грант ұтып алу мүмкіндігі.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="mt-1 text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Саяхат</h4>
                <p className="text-foreground/70">Қытай мәдениетімен жақынырақ танысып, саяхат барысында еркін сөйлесу.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="mt-1 text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">Жеке даму</h4>
                <p className="text-foreground/70">Жаңа тіл үйрену арқылы есте сақтау қабілетін жақсартып, ой-өрісті кеңейту.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Future PDF + MP3 Pack Section */}
        <div className="bg-background rounded-3xl p-8 sm:p-12 mb-24 border shadow-sm flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              Жақында
            </div>
            <h2 className="text-3xl font-bold mb-4">PDF + MP3 Толық жинағы</h2>
            <p className="text-lg text-foreground/70 mb-6">
              50 негізгі сөйлемнің кеңейтілген нұсқасын, грамматикалық түсіндірмелер мен әрбір сөздің дұрыс айтылуын көрсететін жоғары сапалы аудио материалдарды алыңыз.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex gap-3">
                <span className="text-green-500">✓</span>
                <span className="text-foreground/80">Офлайн оқуға арналған PDF форматы</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-500">✓</span>
                <span className="text-foreground/80">Таза дыбыспен жазылған MP3 аудио</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-500">✓</span>
                <span className="text-foreground/80">Смартфонға ыңғайлы дизайн</span>
              </li>
            </ul>
            <Link href="/qytai-tili-hub/product">
              <Button size="lg" className="text-lg px-8 h-14">
                Толық ақпаратты көру
              </Button>
            </Link>
          </div>
          <div className="flex-1 w-full flex justify-center">
             <div className="w-full max-w-sm aspect-[4/5] bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl border border-primary/20 flex items-center justify-center relative overflow-hidden shadow-lg">
                <div className="text-center">
                  <div className="text-6xl mb-4">📚🎧</div>
                  <div className="font-bold text-2xl">PDF + MP3</div>
                  <div className="text-primary mt-2">Қытай тілі - 50 сөйлем</div>
                </div>
             </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto mb-24">
          <h2 className="text-3xl font-bold mb-10 text-center">Жиі қойылатын сұрақтар</h2>
          <div className="space-y-6">
            <div className="bg-background border rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-2">Бұл курс кімдерге арналған?</h3>
              <p className="text-foreground/70">Бұл материал қытай тілін мүлдем білмейтін немесе енді ғана бастап жатқан оқырмандарға, сондай-ақ саяхат немесе бизнес үшін базалық сөйлемдерді тез үйренгісі келетіндерге арналған.</p>
            </div>
            <div className="bg-background border rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-2">Аудио материалдар қашан қосылады?</h3>
              <p className="text-foreground/70">Аудио нұсқалары бар толық PDF жинағы жақында сатылымға шығады. Қазір өнім бетіне өтіп, жеңілдікпен алу үшін кезекке тұра аласыз.</p>
            </div>
            <div className="bg-background border rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-2">Иероглифтерді қалай оқимын?</h3>
              <p className="text-foreground/70">Әрбір иероглифтің астында латын әріптерімен жазылған Пиньинь (Pinyin) транскрипциясы бар. Соның көмегімен сөздің қалай оқылатынын біле аласыз.</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">50 негізгі сөйлемді қазір үйреніп бастаңыз</h2>
          <p className="text-lg text-foreground/70 mb-8">
            Базалық деңгейге арналған ең қажетті сөз тіркестері мен сөйлемдер.
            Толық жинақты алдағы уақытта PDF және MP3 форматында жүктеп алуға болады.
          </p>
          <Link href="/qytai-tili-hub/phrases">
            <Button size="lg" className="text-lg px-8 h-14 w-full sm:w-auto">
              50 сөйлемді көру
            </Button>
          </Link>
        </div>

      </main>
    </div>
  );
}
