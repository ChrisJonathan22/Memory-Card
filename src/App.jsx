import { useEffect, useState } from 'react'
import GameHeader from './components/GameHeader';
import Card from './components/Card';

const cardValues = ["🍒", "🍌", "🥝", "🍓", "🍉", "🥭", "🍇", "🍊", "🍒", "🍌", "🥝", "🍓", "🍉", "🥭", "🍇", "🍊"];

//https://emojipedia.org/tangerine

function App() {
  // const [count, setCount] = useState(0)
  const [cards, setCards] = useState([]);

  const initialiseGame = () => {
    // Shuffle the cards

    const finalCards = cardValues.map((value, index) => {
      {
        id; index,
        value,
        isFlipped; false,
        isMatched; false
      }
    });

    setCards(finalCards);
  };

  useEffect(() => {
    initialiseGame();
  }, []);

  return (
    <>
      <div className="app">
        <GameHeader score="2" moves="2"/>

        <div className="cards-grid">
          {cardValues.map((card, index) =>
            <Card key={index} card={card} />
          )}
        </div>
      </div>
    </>
  )
}

export default App
