import React, { useState } from 'react'

const LoveJar = ({ reasons }) => {
  const [opened, setOpened] = useState(false)
  const [confetti, setConfetti] = useState([])
  const [showAllReasons, setShowAllReasons] = useState(false)
  const [finalMessage, setFinalMessage] = useState(false)

  const handleOpenJar = () => {
    setOpened(true)
    setTimeout(() => setShowAllReasons(!showAllReasons), 1000)
    if (!showAllReasons) {
      const items = reasons.map(reason => ({
        id: Math.random(),
        reason
      }))
      setConfetti(items)
    }
  }

  const handleClose = () => {
    setFinalMessage(true)
    setTimeout(() => {
      setShowAllReasons(false)
      setConfetti([])
      setOpened(false)
      setFinalMessage(false)
    }, 3000)
  }

  const renderContent = () => {
    if (!opened) {
      return (
        <div onClick={handleOpenJar}>
          <div style={{
            width: '180px',
            height: '250px',
            background: '#8d6e63',
            borderRadius: '50% 50% 20px 20px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            cursor: 'pointer',
            boxShadow: '0 0 30px rgba(255, 107, 157, 0.5)',
            transition: 'transform 0.3s, box-shadow 0.3s'
          }}>
            <div style={{ textAlign: 'center', fontSize: '1.5rem' }}>🫙</div>
            <div style={{ fontSize: '0.9rem', marginTop: '0.5rem', opacity: 0.8 }}>Click to open</div>
          </div>
        </div>
      )
    }

    if (showAllReasons) {
      return (
        <div onClick={handleClose}>
          <div style={{
            width: '200px',
            height: '300px',
            background: '#c5a880',
            borderRadius: '50% 50% 10px 10px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            boxShadow: '0 0 30px rgba(255, 107, 157, 0.8)',
            cursor: 'pointer'
          }}>
            <div style={{
              textAlign: 'center',
              padding: '20px',
              overflowY: 'auto',
              maxHeight: '200px'
            }}>
              {reasons.map((reason, idx) => (
                <div key={idx} style={{
                  background: 'rgba(255, 255, 255, 0.2)',
                  padding: '8px',
                  margin: '5px 0',
                  borderRadius: '10px',
                  fontSize: '0.9rem'
                }}>
                  {idx + 1}. {reason}
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    }

    return (
      <div onClick={handleClose}>
        <div style={{
          width: '200px',
          height: '300px',
          background: '#c5a880',
          borderRadius: '50% 50% 10px 10px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          cursor: 'pointer',
          boxShadow: '0 0 30px rgba(255, 107, 157, 0.8)'
        }}>
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Open the jar... 🫙</p>
            <button onClick={handleClose} style={{
              background: '#ff6b9d',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '20px',
              cursor: 'pointer',
              fontFamily: 'Comic Sans MS, Chalkboard SE, cursive',
              color: '#fff',
              fontSize: '1rem'
            }}>
              ❌ I thought you only have ONE reason!
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{
      textAlign: 'center',
      color: '#fff',
      fontFamily: 'Comic Sans MS, Chalkboard SE, cursive',
      padding: '2rem'
    }}>
      <h2 style={{
        fontSize: '3rem',
        textShadow: '0 0 20px #ff6b9d',
        marginBottom: '2rem'
      }}>
        ❤️‍🔥 Why I Love U Jar
      </h2>

      {!finalMessage && (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          gap: '2rem'
        }}>
          {renderContent()}
        </div>
      )}

      {confetti.length > 0 && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 50
        }}>
          {confetti.map(item => (
            <div
              key={item.id}
              style={{
                position: 'absolute',
                top: '-50px',
                left: `${Math.random() * 100}%`,
                background: `hsl(${Math.random() * 360}, 70%, 60%)`,
                padding: '5px 10px',
                borderRadius: '5px',
                fontFamily: 'Comic Sans MS, Chalkboard SE, cursive',
                fontSize: '0.7rem',
                animation: 'fall 3s linear forwards',
                opacity: '0.9'
              }}
            >
              {item.reason}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default LoveJar