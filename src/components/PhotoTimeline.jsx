import React, { useState } from 'react'

const PhotoTimeline = ({ photos }) => {
  const [currentPhoto, setCurrentPhoto] = useState(0)

  // Simulated photo data (since we're using local files)
  const photoData = [
    { src: '/photos/1778869794381.png', caption: 'Our first selfie!', date: '2024' },
    { src: '/photos/IMG-20260513-WA0001.jpg', caption: 'Crazy dance video 😂', date: 'May 2026' },
    { src: '/photos/IMG-20260923-WA0001.jpg', caption: 'Best sunset ever 🌅', date: 'Sep 2026' },
    { src: '/photos/Snapchat-1229284817.jpg', caption: 'Midnight snack run 🍕', date: 'Oct 2026' },
    { src: '/photos/Snapchat-1379610448.mp4', caption: 'You trying to cook again...', date: 'Aug 2026' },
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
        textShadow: '0 0 20px #ffd166',
        marginBottom: '2rem'
      }}>
        📖 Our Timeline
      </h2>

      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '20px',
        padding: '2rem',
        maxWidth: '500px',
        margin: '0 auto'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          <button
            onClick={() => setCurrentPhoto((currentPhoto - 1 + photoData.length) % photoData.length)}
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              background: '#ff6b9d',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1.5rem'
            }}
          >
            ❮
          </button>

          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            padding: '1rem',
            borderRadius: '15px',
            minWidth: '200px'
          }}>
            <div style={{ fontSize: '0.9rem', opacity: 0.7 }}>
              Photo {currentPhoto + 1} of {photoData.length}
            </div>
            <h3 style={{ fontSize: '1.2rem' }}>
              {photoData[currentPhoto].caption}
            </h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>
              {photoData[currentPhoto].date}
            </p>
          </div>

          <button
            onClick={() => setCurrentPhoto((currentPhoto + 1) % photoData.length)}
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              background: '#4ecdc4',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1.5rem'
            }}
          >
            ❯
          </button>
        </div>

        <div style={{
          width: '100%',
          height: '300px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '15px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
          border: '2px solid rgba(255, 255, 255, 0.3)'
        }}>
          <div style={{
            textAlign: 'center',
            color: '#fff',
            opacity: 0.6
          }}>
            📷 Photo Viewer
          </div>
        </div>
      </div>
    </div>
  )
}

export default PhotoTimeline