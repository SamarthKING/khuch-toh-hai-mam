import React, { useState } from 'react'

const OpenWhenLetters = () => {
  const [opened, setOpened] = useState(false)
  const [letter, setLetter] = useState(null)

  const letters = [
    {
      id: 1,
      title: "When you're missing me",
      content: "Dear beautiful, I know you miss me. I miss you too. Just remember that distance is just a measurement, but love has no boundaries. I'm counting down the seconds until I can hold you close. ❤️"
    },
    {
      id: 2,
      title: "When you're having a bad day",
      content: "Hey love, don't let one bad day define your whole week. You're stronger than you think. I believe in you. And I believe in us. Everything will be okay. 💪"
    },
    {
      id: 3,
      title: "When you need a smile",
      content: "I'm sending you the biggest virtual hug right now. Remember that smile you gave me yesterday? It made my whole day. Keep that memory close. 🤗"
    },
    {
      id: 4,
      title: "When you're feeling sad",
      content: "It's okay to feel sad sometimes. It means you have a huge heart. And I'm here, always. Even when you can't see me, know that I'm with you in your thoughts."
    }
  ]

  return (
    <div style={{
      textAlign: 'center',
      color: '#fff',
      fontFamily: 'Comic Sans MS, Chalkboard SE, cursive',
      padding: '2rem'
    }}>
      <h2 style={{
        fontSize: '3rem',
        textShadow: '0 0 20px #06d6a0',
        marginBottom: '2rem'
      }}>
        💌 Open When Letters
      </h2>

      {!opened ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          {letters.map((l, idx) => (
            <div
              key={l.id}
              onClick={() => setLetter(l)}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                padding: '1.5rem',
                borderRadius: '15px',
                cursor: 'pointer',
                transition: 'transform 0.3s, background 0.3s',
                border: '2px solid rgba(255, 255, 255, 0.2)'
              }}
            >
              <h3 style={{ fontSize: '1.2rem' }}>{l.title}</h3>
            </div>
          ))}
        </div>
      ) : letter && (
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '20px',
          padding: '2rem',
          maxWidth: '500px',
          margin: '0 auto',
          textAlign: 'left'
        }}>
          <h3 style={{
            fontSize: '2rem',
            color: '#ff6b9d',
            marginBottom: '1rem'
          }}>
            {letter.title}
          </h3>
          <p style={{
            fontSize: '1.1rem',
            lineHeight: '1.6',
            marginBottom: '1.5rem'
          }}>
            {letter.content}
          </p>
          <button
            onClick={() => setLetter(null)}
            style={{
              background: '#ff6b9d',
              border: 'none',
              padding: '10px 30px',
              borderRadius: '20px',
              cursor: 'pointer',
              fontFamily: 'Comic Sans MS, Chalkboard SE, cursive',
              color: '#fff',
              fontSize: '1rem'
            }}
          >
            ← Back
          </button>
        </div>
      )}
    </div>
  )
}

export default OpenWhenLetters