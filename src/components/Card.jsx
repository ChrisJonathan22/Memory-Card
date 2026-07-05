import React from 'react'

export const Card = ({ card }) => {
  return (
    <>
        {/* <div className="card-back"></div> */}
        <div className="card">
            <div className='card-front'>?</div>
            <div className="card-back">{card}</div>
        </div>
    </>
  )
}

export default Card