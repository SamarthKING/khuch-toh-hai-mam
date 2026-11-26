import React, { useState } from 'react'

const DateReveal = ({ onReveal }) => {
  const [revealed, setRevealed] = useState(false)

  const handleReveal = () => {
    setRevealed(true)
    if (onReveal) onReveal()
  }

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      left: '20px',
      zIndex: 10,
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    }}>
      {!revealed ? (
        <>
          <div
            onClick={handleReveal}
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              padding: '10px 20px',
              borderRadius: '20px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              fontFamily: 'Comic Sans MS, Chalkboard SE, cursive',
              color: '#fff',
              fontSize: '0.9rem'
            }}
          >
            📅 When am I coming?
          </div>
        </>
      ) : (
        <div style={{
          background: 'rgba(255, 107, 157, 0.3)',
          padding: '10px 20px',
          borderRadius: '20px',
          fontFamily: 'Comic Sans MS, Chalkboard SE, cursive',
          color: '#fff',
          fontSize: '0.9rem',
          textAlign: 'center'
        }}>
          <div style={{ marginBottom: '0.5rem' }}>
            oh i am sorry babyygurlll can't reveal it 🥺
          </div>
          <div style={{
            color: '#ff6b9d',
            fontWeight: 'bold',
            fontSize: '1rem'
          }}>
            It's a surprise! ❤️‍🔥
          </div>
        </div>
      )}
    </div>
  )
}

export default DateReveal