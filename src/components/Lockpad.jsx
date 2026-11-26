import React, { useState } from 'react'

const Lockpad = ({ onUnlock }) => {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = () => {
    if (code === '1205') {
      onUnlock()
    } else {
      setError('Wrong code honey 💌')
      setCode('')
    }
  }

  const handleKeyPress = (key) => {
    if (key === 'Enter') {
      handleSubmit()
    } else if (key === 'Backspace') {
      setCode(code.slice(0, -1))
    } else {
      setCode(code + key)
    }
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'radial-gradient(circle, #1a1a2e 0%, #16213e 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      padding: '2rem'
    }}>
      <div style={{
        fontSize: '3rem',
        fontFamily: 'Comic Sans MS, Chalkboard SE, cursive',
        color: '#fff',
        marginBottom: '2rem',
        textShadow: '0 0 20px #ff6b9d',
        animation: 'glow 2s ease-in-out infinite alternate'
      }}>
        🔐 Open Your Love Website
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '1.5rem',
        padding: '2rem',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '20px',
        backdropFilter: 'blur(10px)'
      }}>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '⌫']}
        .map((btn, idx) => (
          <button
            key={idx}
            onClick={() => handleKeyPress(btn)}
            onKeyDown={(e) => e.key === 'Enter' && handleKeyPress(btn)}
            style={{
              fontSize: '2rem',
              background: btn === '⌫' ? '#ff6b9d' : 'rgba(255, 255, 255, 0.2)',
              border: '2px solid #fff',
              borderRadius: '15px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              fontFamily: 'Comic Sans MS, Chalkboard SE, cursive',
              color: '#fff'
            }}
          >
            {btn === '⌫' ? '⌫' : btn}
          </button>
        ))}
      </div>

      <div style={{
        fontSize: '4rem',
        fontFamily: 'monospace',
        color: '#fff',
        marginTop: '2rem',
        textShadow: '0 0 10px #ff6b9d'
      }}>
        • • • •
      </div>

      {error && (
        <div style={{
          color: '#ff6b9d',
          marginTop: '1rem',
          fontFamily: 'Comic Sans MS, Chalkboard SE, cursive',
          fontSize: '1.2rem'
        }}>
          {error}
        </div>
      )}

      <style jsx>{`
        @keyframes glow {
          from { text-shadow: 0 0 20px #ff6b9d; }
          to { text-shadow: 0 0 30px #ff6b9d, 0 0 40px #ff6b9d; }
        }
      `}</style>
    </div>
  )
}

export default Lockpad