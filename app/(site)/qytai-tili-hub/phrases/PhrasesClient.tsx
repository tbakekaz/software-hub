'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { phrases, categories } from '@/lib/phrases';
import { PhraseCard } from '@/components/qytai/PhraseCard';
import { Button } from '@/components/ui/button';

export function PhrasesClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredPhrases = useMemo(() => {
    return phrases.filter(phrase => {
      const matchesSearch =
        phrase.chinese.toLowerCase().includes(searchQuery.toLowerCase()) ||
        phrase.pinyin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        phrase.kazakh.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = selectedCategory ? phrase.category === selectedCategory : true;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="w-full min-h-screen bg-background-light dark:bg-background-dark text-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-12">
          <Link href="/qytai-tili-hub" className="text-primary hover:underline mb-4 inline-flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            Басты бетке оралу
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">50 Негізгі Сөйлем</h1>
          <p className="text-lg text-foreground/70 max-w-3xl">
            Бұл бетте қытай тіліндегі ең жиі қолданылатын 50 сөйлем берілген. Іздеуді немесе санаттарды пайдаланып қажетті сөз тіркестерін табыңыз.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="mb-10 space-y-6">
          <div className="relative max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-foreground/50">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </div>
            <input
              type="text"
              placeholder="Іздеу (қытайша, пиньинь, қазақша)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-border rounded-lg bg-background text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === null ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(null)}
              className="rounded-full h-9 px-4"
            >
              Барлығы
            </Button>
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
                className="rounded-full h-9 px-4"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-6 text-foreground/70">
          Барлығы {filteredPhrases.length} сөйлем табылды.
        </div>

        {/* Phrase Grid */}
        {filteredPhrases.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPhrases.map(phrase => (
              <PhraseCard key={phrase.id} phrase={phrase} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-background rounded-2xl border border-dashed">
            <h3 className="text-xl font-medium mb-2">Нәтиже табылмады</h3>
            <p className="text-foreground/60">Басқа сөздермен іздеп көріңіз немесе сүзгіні алып тастаңыз.</p>
            <Button
              variant="outline"
              className="mt-6"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory(null);
              }}
            >
              Барлық сөйлемдерді көру
            </Button>
          </div>
        )}

      </div>
    </div>
  );
}
