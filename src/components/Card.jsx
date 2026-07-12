import React from 'react'

export const Card = ({ card, onClick }) => {
  return (
    <>
        {/* <div className="card-back"></div> */}
        <div className="card" onClick={() => onClick(card)}>
            <div className='card-front'>?</div>
            <div className="card-back">{card.value}</div>
        </div>
    </>
  )
}

export default Card