import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { hskLevels } from '@/lib/hskLevels';

export const runtime = 'edge';

export const metadata = {
  title: 'HSK Қытай тілін үйрену | HSK 1-8 қазақша',
  description: 'HSK (Hanyu Shuiping Kaoshi) қытай тілі емтиханына дайындық. Қазақтілді үйренушілерге арналған құрылымдалған оқу бағдарламасы. HSK 1, 2, 3, 4, 5, 6, 7, 8 деңгейлері.',
  keywords: 'HSK қазақша, Қытай тілін үйрену, HSK 1 қазақша, HSK 2 қазақша, HSK 3 қазақша, HSK 4 қазақша, HSK 5 қазақша, HSK 6 қазақша, HSK 7 қазақша, HSK 8 қазақша, Қытай тілі сөздік, Қытай тілі грамматика',
};

export default function HskLandingPage() {
  return (
    <div className="w-full min-h-screen bg-background-light dark:bg-background-dark text-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20 pt-8">
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
            HSK-қа негізделген оқу бағдарламасы
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
            HSK стандарттары бойынша <span className="text-primary">қытай тілі</span>
          </h1>
          <p className="text-xl text-foreground/80 mb-10 leading-relaxed">
            Күнделікті сөйлемдерден гөрі тереңірек оқығыңыз келе ме? Бұл бөлімде HSK (Hanyu Shuiping Kaoshi) халықаралық стандартына негізделген үлгі оқу материалдары жинақталған.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/hsk/1">
              <Button size="lg" className="text-lg px-8 h-14">
                HSK 1 бастау
              </Button>
            </Link>
            <a href="#levels">
              <Button variant="outline" size="lg" className="text-lg px-8 h-14 border-primary text-primary hover:bg-primary/5">
                Деңгейлерді көру
              </Button>
            </a>
          </div>
        </div>

        {/* Info Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24 bg-background rounded-3xl p-8 sm:p-12 border shadow-sm">
          <div>
            <h2 className="text-3xl font-bold mb-6">HSK дегеніміз не?</h2>
            <p className="text-lg text-foreground/70 mb-4">
              HSK (汉语水平考试) – Қытай үкіметі бекіткен ресми тіл білу деңгейін анықтайтын емтихан. Ол Қытайда оқуға түсуге, жұмысқа орналасуға және грант ұтып алуға қажетті негізгі құжат болып табылады.
            </p>
            <p className="text-lg text-foreground/70">
              Біздің платформада сіз HSK жүйесінің негізінде жасалған <strong>қазақтілді үлгі оқу материалдарын</strong> табасыз. Бұл – қарапайым сөздіктерден бөлек, нақты грамматикалық құрылымдарға негізделген құрылымдалған оқу жолы.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6">Күнделікті сөйлемдерден айырмашылығы</h2>
            <ul className="space-y-4">
              <li className="flex gap-4 items-start">
                <span className="text-primary bg-primary/10 p-1 rounded-full mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </span>
                <div>
                  <h4 className="font-bold text-lg">Құрылымдалған білім</h4>
                  <p className="text-foreground/70">Сөздер мен грамматика оңайдан қиынға қарай біртіндеп беріледі.</p>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <span className="text-primary bg-primary/10 p-1 rounded-full mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </span>
                <div>
                  <h4 className="font-bold text-lg">Грамматикаға баса назар</h4>
                  <p className="text-foreground/70">Жай ғана жаттап алмай, сөйлемнің қалай құрылатынын түсінесіз.</p>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <span className="text-primary bg-primary/10 p-1 rounded-full mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </span>
                <div>
                  <h4 className="font-bold text-lg">Емтиханға дайындық</h4>
                  <p className="text-foreground/70">Оқуды аяқтаған соң ресми HSK емтиханын тапсыруға толық мүмкіндігіңіз болады.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Levels Grid Section */}
        <div id="levels" className="scroll-mt-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Оқу бағдарламасы</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Қазіргі таңда қолжетімді HSK деңгейлерінің оқу үлгілері. Өз деңгейіңізді таңдап, оқуды бастаңыз.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {hskLevels.map((level) => (
              <Card key={level.level} className="flex flex-col hover:shadow-md transition-shadow border-primary/10 hover:border-primary/30">
                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-3xl font-display font-bold text-primary">{level.title}</h3>
                    <div className="bg-accent text-foreground/80 px-3 py-1 rounded-full text-xs font-medium">
                      {level.difficulty}
                    </div>
                  </div>

                  <p className="text-foreground/70 text-sm mb-6 flex-1">
                    {level.learningGoalKazakh}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    <div className="text-xs bg-background-light dark:bg-background-dark border px-2 py-1 rounded text-foreground/60">
                      {level.vocabulary.length} сөз
                    </div>
                    <div className="text-xs bg-background-light dark:bg-background-dark border px-2 py-1 rounded text-foreground/60">
                      {level.grammarPoints.length} грамматика
                    </div>
                    <div className="text-xs bg-background-light dark:bg-background-dark border px-2 py-1 rounded text-foreground/60">
                      {level.sentences.length} сөйлем
                    </div>
                  </div>

                  <Link href={`/hsk/${level.slug}`}>
                    <Button className="w-full">
                      Оқу
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center text-sm text-foreground/50">
          * Ескерту: Бұл парақшаларда ұсынылған материалдар HSK стандарттарына негізделіп жасалған үлгі оқу контенті болып табылады. Ресми Hanban/CLEC басылымы емес.
        </div>
      </div>
    </div>
  );
}
