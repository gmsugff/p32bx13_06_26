import React, { useState, useEffect } from 'react';
import Rubin from "./FC_Rubin_Kazan_logo.svg.png";
import Zenit from "./FC_Zenit_Saint_Petersburg_crest.svg.png";  
const clubsData = [
  {
    id: 1,
    name: "ФК Рубин",
    city: "Казань",
    founded: "1958",
    logo: Rubin,
    achievements: "Двукратные чемпионы России (2008, 2009), Кубок России (2012).",
    squad: ["Дюпин", "Вуячич", "Иву", "Даку", "Вада"]
  },
  {
    id: 2,
    name: "ФК Зенит",
    city: "Санкт-Петербург",
    founded: "1925",
    logo: Zenit,
    achievements: "Многократные чемпионы России, Кубок УЕФА (2008).",
    squad: ["Кержаков", "Дуглас Сантос", "Вендел", "Кассьерра", "Мостовой"]
  }
];

export default function FootballApp() {
  const [currentClubIndex, setCurrentClubIndex] = useState(0);
  const [randomStyle, setRandomStyle] = useState({});

  const generateRandomStyle = () => {
    const colors = ['#f0fcf4', '#eef2ff', '#fff7ed', '#fdf2f8', '#f0fdfa'];
    const borders = ['2px solid #10b981', '2px dashed #6366f1', '2px dotted #f97316', '2px outset #ec4899'];
    
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const randomBorder = borders[Math.floor(Math.random() * borders.length)];

    setRandomStyle({
      backgroundColor: randomColor,
      border: randomBorder,
      padding: '25px',
      borderRadius: '12px',
      transition: 'all 0.3s ease',
      marginTop: '15px',
      boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
    });
  };

  useEffect(() => {
    generateRandomStyle();
  }, [currentClubIndex]);

  const nextClub = () => {
    setCurrentClubIndex((prevIndex) => (prevIndex + 1) % clubsData.length);
  };

  const club = clubsData[currentClubIndex];

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', fontFamily: 'sans-serif' }}>
      <h2>⚽ Информация о футбольных клубах</h2>
      <button onClick={nextClub} style={{ padding: '10px 20px', cursor: 'pointer', borderRadius: '6px', border: '1px solid #ccc' }}>
        Следующий клуб
      </button>

      <div style={randomStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '15px' }}>
          {/* Нормальные фиксированные размеры для логотипа */}
          <img 
            src={club.logo} 
            alt={club.name} 
            style={{ width: '80px', height: '80px', objectFit: 'contain', borderRadius: '8px' }} 
          />
          <div>
            <h3 style={{ margin: '0 0 5px 0' }}>{club.name}</h3>
            <p style={{ margin: '2px 0' }}><strong>Город:</strong> {club.city}</p>
            <p style={{ margin: '2px 0' }}><strong>Год основания:</strong> {club.founded}</p>
          </div>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid #ddd' }} />

        <div style={{ margin: '15px 0' }}>
          <h4>🏆 Достижения:</h4>
          <p>{club.achievements}</p>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid #ddd' }} />

        <div style={{ margin: '15px 0' }}>
          <h4>👥 Текущий состав:</h4>
          <ul style={{ paddingLeft: '20px' }}>
            {club.squad.map((player, idx) => <li key={idx} style={{ margin: '4px 0' }}>{player}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}