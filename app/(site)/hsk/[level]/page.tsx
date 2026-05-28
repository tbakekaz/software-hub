import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { hskLevels } from '@/lib/hskLevels';

export const runtime = 'edge';

interface PageProps {
  params: Promise<{
    level: string;
  }>;
}

export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params;
  const levelData = hskLevels.find((l) => l.slug === resolvedParams.level);
  if (!levelData) return { title: 'HSK табылмады' };
  return {
    title: `${levelData.title} | Қытай тілі - HSK қазақша`,
    description: levelData.descriptionKazakh,
  };
}

export default async function HskLevelPage({ params }: PageProps) {
  const resolvedParams = await params;

  const levelNum = parseInt(resolvedParams.level, 10);
  if (isNaN(levelNum) || levelNum < 1 || levelNum > 8) {
    notFound();
  }

  const levelData = hskLevels.find((l) => l.slug === resolvedParams.level);

  if (!levelData) {
    notFound();
  }

  return (
    <div className="w-full min-h-screen bg-background-light dark:bg-background-dark text-foreground py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <div className="mb-8">
          <Link href="/hsk" className="text-primary hover:underline inline-flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            Барлық деңгейлер
          </Link>
        </div>

        {/* Level Header */}
        <div className="bg-background rounded-3xl p-8 border shadow-sm mb-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-primary">
              {levelData.title}
            </h1>
            <div className="bg-accent text-foreground/80 px-4 py-1.5 rounded-full text-sm font-medium">
              {levelData.difficulty}
            </div>
          </div>
          <p className="text-xl text-foreground/80 mb-4 leading-relaxed">
            {levelData.descriptionKazakh}
          </p>
          <div className="bg-primary/5 p-4 rounded-xl border border-primary/10">
            <h3 className="font-bold mb-1 text-primary">Оқу мақсаты:</h3>
            <p className="text-foreground/80">{levelData.learningGoalKazakh}</p>
          </div>
        </div>

        {/* Vocabulary Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
            <span className="text-primary">01.</span> Деңгей сөздігі
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {levelData.vocabulary.map((vocab, index) => (
              <Card key={index} className="hover:border-primary/50 transition-colors">
                <CardContent className="p-4 flex flex-col gap-1">
                  <div className="flex justify-between items-start">
                    <span className="text-3xl font-display">{vocab.chinese}</span>
                    {vocab.partOfSpeech && (
                      <span className="text-xs bg-accent px-2 py-0.5 rounded text-foreground/60">{vocab.partOfSpeech}</span>
                    )}
                  </div>
                  <span className="text-primary font-medium text-sm">Дыбысталуы (Pinyin): {vocab.pinyin}</span>
                  <span className="text-foreground/90">{vocab.kazakh}</span>
                  {vocab.exampleChinese && (
                    <div className="mt-2 text-sm text-foreground/60 bg-background-light dark:bg-background-dark p-2 rounded">
                      <p>{vocab.exampleChinese}</p>
                      <p>{vocab.examplePinyin}</p>
                      <p>{vocab.exampleKazakh}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Sentences Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
            <span className="text-primary">02.</span> Мысал сөйлемдер (Context)
          </h2>
          <div className="space-y-4">
            {levelData.sentences.map((sentence, index) => (
              <Card key={index}>
                <CardContent className="p-5">
                  <h3 className="text-2xl font-display mb-1">{sentence.chinese}</h3>
                  <p className="text-primary mb-2">{sentence.pinyin}</p>
                  <p className="font-medium mb-2">{sentence.kazakh}</p>
                  <p className="text-sm text-foreground/60 bg-accent/30 p-2 rounded-md">💡 {sentence.usageNoteKazakh}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Grammar Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
            <span className="text-primary">03.</span> Грамматика
          </h2>
          <div className="space-y-6">
            {levelData.grammarPoints.map((grammar, index) => (
              <div key={index} className="bg-background rounded-2xl p-6 border shadow-sm">
                <h3 className="text-xl font-bold text-primary mb-3">{grammar.title}</h3>
                <p className="mb-4 text-foreground/80">{grammar.explanationKazakh}</p>
                <div className="bg-background-light dark:bg-background-dark rounded-xl p-4 space-y-4 border">
                  {grammar.examples.map((ex, i) => (
                    <div key={i} className="border-l-2 border-primary/50 pl-4">
                      <p className="text-lg font-display">{ex.chinese}</p>
                      <p className="text-foreground/70 text-sm">{ex.pinyin}</p>
                      <p className="font-medium text-sm mt-1">{ex.kazakh}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Practice Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
            <span className="text-primary">04.</span> Жаттығу
          </h2>
          <div className="space-y-4">
            {levelData.practiceQuestions.map((practice, index) => (
              <Card key={index}>
                <CardHeader className="bg-accent/30 pb-3">
                  <h4 className="font-bold">{index + 1}. {practice.questionKazakh}</h4>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                    {practice.options.map((option, i) => (
                      <div key={i} className="p-3 border rounded-lg text-center hover:bg-accent/50 cursor-pointer transition-colors">
                        {option}
                      </div>
                    ))}
                  </div>
                  <details className="text-sm bg-primary/5 p-3 rounded-lg cursor-pointer marker:text-primary">
                    <summary className="font-medium text-primary outline-none">Жауабын көру</summary>
                    <div className="mt-2 text-foreground/80 pt-2 border-t border-primary/10">
                      <strong>Жауабы:</strong> {practice.correctAnswer} <br/>
                      <strong>Түсіндірме:</strong> {practice.explanationKazakh}
                    </div>
                  </details>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Product Funnel CTA */}
        <div className="bg-primary/5 rounded-3xl p-8 sm:p-12 text-center border border-primary/20 mt-20">
          <h2 className="text-3xl font-bold mb-4">Осы деңгейдің PDF + MP3 жинағы жақында шығады</h2>
          <p className="text-lg text-foreground/70 mb-8 max-w-xl mx-auto">
            Электронды поштаңызды қалдырыңыз, біз толық оқу материалы дайын болғанда сізге хабарлаймыз.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-8" onSubmit={(e) => { e.preventDefault(); alert('Тіркелгеніңіз үшін рақмет!'); }}>
            <input
              type="email"
              placeholder="E-mail мекенжайыңыз"
              required
              className="flex-1 px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button type="submit" size="lg" className="h-[50px]">
              Хабарлама алу
            </Button>
          </form>
          <div className="text-sm text-foreground/60">
            Немесе <Link href="/qytai-tili-hub/phrases" className="text-primary hover:underline">50 негізгі сөйлемді</Link> қайталауды жалғастырыңыз.
          </div>
        </div>

        <div className="mt-16 text-center text-sm text-foreground/40 border-t pt-8 pb-4">
          * Бұл контент оқу мақсатында HSK стандарттарына негізделіп жасалған. Ресми Hanban/CLEC басылымы емес.
        </div>

      </div>
    </div>
  );
}
