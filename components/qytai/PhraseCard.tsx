'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Phrase } from '@/lib/phrases';

interface PhraseCardProps {
  phrase: Phrase;
}

export function PhraseCard({ phrase }: PhraseCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(`${phrase.chinese} - ${phrase.pinyin} - ${phrase.kazakh}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="h-full flex flex-col hover:shadow-md transition-shadow">
      <CardContent className="p-6 flex-1 flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <Badge className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors border-0">
            {phrase.category}
          </Badge>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 rounded-full"
              title="Play audio (coming soon)"
              onClick={() => alert('Аудио жақында қосылады!')}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
              </svg>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 rounded-full"
              title="Copy"
              onClick={handleCopy}
            >
              {copied ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-500">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
              )}
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-1 mt-2">
          <h3 className="text-4xl font-display font-medium text-foreground tracking-wide">
            {phrase.chinese}
          </h3>
          <p className="text-lg text-primary font-medium tracking-wider">
            {phrase.pinyin}
          </p>
        </div>

        <div className="mt-2 flex-1">
          <p className="text-lg font-medium text-foreground/90">
            {phrase.kazakh}
          </p>
          <p className="text-sm text-foreground/60 mt-2 bg-accent/50 p-3 rounded-md">
            💡 {phrase.usageNote}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
