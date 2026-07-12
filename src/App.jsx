import { useEffect, useState } from 'react'
import GameHeader from './components/GameHeader';
import Card from './components/Card';

const cardValues = ["🍒", "🍌", "🥝", "🍓", "🍉", "🥭", "🍇", "🍊", "🍒", "🍌", "🥝", "🍓", "🍉", "🥭", "🍇", "🍊"];

//https://emojipedia.org/tangerine

function App() {
  const [cards, setCards] = useState([]);

  const initialiseGame = () => {
    // Shuffle the cards

    const finalCards = cardValues.map((value, index) => ({
      
        "id": index,
        value,
        "isFlipped": false,
        "isMatched": false,
      
    }));

    setCards(finalCards);
  };

  useEffect(() => {
    initialiseGame();
  }, []);

  const handleCardClick = (card) => {
    console.log(card);
    // Don't allow clicking if the card is already flipped or matched

    if (card.isFlipped || card.isMatched) {
      return;
    }
  }

  return (
    <>
      <div className="app">
        <GameHeader score="2" moves="2"/>

        <div className="cards-grid">
          {cards.map((card) =>
            <Card key={card.id} card={card} onClick={handleCardClick} />
          )}
        </div>
      </div>
    </>
  )
}

export default App
