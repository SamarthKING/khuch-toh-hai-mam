import React, { useState } from 'react'

const MusicPlayer = ({ songs }) => {
  const [currentSong, setCurrentSong] = useState(0)

  const songColors = [
    '#ff6b9d',
    '#4ecdc4',
    '#ffd166',
    '#06d6a0',
    '#118ab2'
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
        textShadow: `0 0 20px ${songColors[currentSong % songColors.length]}`,
        marginBottom: '2rem'
      }}>
        🎧 Our Music
      </h2>

      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '20px',
        padding: '2rem',
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '2rem'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${songColors[currentSong % songColors.length]} 0%, #fff 70%)`,
            animation: 'pulse 1.5s ease-in-out infinite'
          }} />

          <div>
            <h3 style={{ fontSize: '1.5rem' }}>
              Song {currentSong + 1} of {songs.length}
            </h3>
            <p style={{ fontSize: '1.2rem', opacity: 0.8 }}>
              Tap to play! 🎵
            </p>
          </div>
        </div>

        <div style={{
          marginTop: '2rem',
          display: 'flex',
          justifyContent: 'center',
          gap: '1rem'
        }}>
          {songs.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSong(i)}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: i === currentSong
                  ? songColors[i % songColors.length]
                  : 'rgba(255, 255, 255, 0.3)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            />
          ))}
        </div>
      </div>

      <iframe
        src={`https://www.youtube.com/embed/${songs[currentSong].split('=')[songs[currentSong].split('=').length - 1]}?autoplay=0&controls=1`}
        width="100%"
        height="200"
        style={{
          marginTop: '2rem',
          borderRadius: '15px',
          border: '2px solid rgba(255, 255, 255, 0.5)'
        }}
        allow="autoplay; encrypted-media"
        frameBorder="0"
        allowFullScreen
      />

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.7; }
        }

        .song-card {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 15px;
          padding: 1rem;
          margin: 0.5rem;
          cursor: pointer;
          transition: all 0.3s;
        }

        .song-card:hover {
          transform: scale(1.05);
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  )
}

export default MusicPlayer