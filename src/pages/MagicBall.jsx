import React, { useState } from 'react';

const answers = [
  "Бесспорно", "Предрешено", "Никаких сомнений", "Определённо да", 
  "Мне кажется — да", "Вероятнее всего", "Хорошие перспективы",
  "Пока не ясно, попробуй опять", "Спроси позже", "Лучше не рассказывать",
  "Даже не думай", "Мои контакты говорят — нет", "Перспективы не очень", "Весьма сомнительно"
];

export default function MagicBall() {
  const [currentAnswer, setCurrentAnswer] = useState("Задай вопрос и тряхни шар");
  const [isThinking, setIsThinking] = useState(false);

  const shakeBall = () => {
    setIsThinking(true);
    setCurrentAnswer("Шаманю...");
    
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * answers.length);
      setCurrentAnswer(answers[randomIndex]);
      setIsThinking(false);
    }, 1000);
  };

  return (
    <div style={{ textAlign: 'center', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h2>🔮 Магический Шар Предсказаний</h2>
      <div 
        style={{
          width: '200px',
          height: '200px',
          backgroundColor: '#1e1b4b',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          margin: '20px auto',
          padding: '20px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
          cursor: 'pointer',
          transform: isThinking ? 'scale(1.05)' : 'scale(1)',
          transition: 'transform 0.1s ease'
        }} 
        onClick={isThinking ? null : shakeBall}
      >
        <div style={{
          width: '140px',
          height: '140px',
          backgroundColor: '#312e81',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          fontSize: '14px',
          fontWeight: 'bold',
          border: '2px dashed #4338ca'
        }}>
          {currentAnswer}
        </div>
      </div>
      <button 
        onClick={shakeBall} 
        disabled={isThinking}
        style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
      >
        {isThinking ? 'Шар думает...' : 'Получить предсказание'}
      </button>
    </div>
  );
}