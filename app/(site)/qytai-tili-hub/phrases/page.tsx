import React from 'react';
import { PhrasesClient } from './PhrasesClient';

export const runtime = 'edge';

export const metadata = {
  title: '50 Негізгі Сөйлем | Qytai Tili Hub',
  description: 'Қытай тілін үйренуге арналған ең маңызды 50 сөйлем. Пиньинь, қазақша аудармасы және қолданылуы.',
};

export default function PhrasesPage() {
  return <PhrasesClient />;
}
