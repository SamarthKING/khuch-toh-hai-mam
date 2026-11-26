import React, { useState } from 'react'
import Flowers from './Flowers'
import TeddyBear from './TeddyBear'
import MusicPlayer from './MusicPlayer'
import DateReveal from './DateReveal'
import LoveJar from './LoveJar'
import PhotoTimeline from './PhotoTimeline'
import OpenWhenLetters from './OpenWhenLetters'

const Website = ({ flowers, songs, loveReasons }) => {
  const [activeTab, setActiveTab] = useState('home')

  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(circle at center, #667eea 0%, #764ba2 100%)',
      overflowX: 'hidden'
    }}>
      {/* 3D Background Elements */}
      <Flowers />
      <TeddyBear />

      {/* Floating Petals Effect */}
      <div className="petals-container">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="floating-petal" />
        ))}
      </div>

      <nav style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 100,
        display: 'flex',
        gap: '10px',
        flexWrap: 'wrap'
      }}>
        {['home', 'music', 'timeline', 'letters', 'jar'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '10px 20px',
              background: 'rgba(255, 255, 255, 0.2)',
              border: '2px solid #fff',
              borderRadius: '20px',
              cursor: 'pointer',
              fontFamily: 'Comic Sans MS, Chalkboard SE, cursive',
              color: '#fff',
              transition: 'all 0.3s'
            }}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </nav>

      <main style={{
        padding: '20px',
        marginTop: '80px',
        marginBottom: '80px'
      }}>
        {activeTab === 'home' && (
          <div style={{
            textAlign: 'center',
            color: '#fff',
            fontFamily: 'Comic Sans MS, Chalkboard SE, cursive'
          }}>
            <h1 style={{
              fontSize: '4rem',
              textShadow: '0 0 20px #ff6b9d',
              marginBottom: '2rem'
            }}>
              Babe 😘
            </h1>
            <p style={{
              fontSize: '2rem',
              marginBottom: '3rem'
            }}>
              Everything for my favorite girl 🧸
            </p>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '30px',
              flexWrap: 'wrap'
            }}>
              <div
                onClick={() => setActiveTab('jar')}
                style={{
                  background: '#ff6b9d',
                  padding: '20px 40px',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontSize: '1.5rem',
                  transition: 'transform 0.3s',
                  fontFamily: 'Comic Sans MS, Chalkboard SE, cursive'
                }}
              >
                Why I Love U Jar 🫙
              </div>
              <div
                onClick={() => setActiveTab('music')}
                style={{
                  background: '#4ecdc4',
                  padding: '20px 40px',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontSize: '1.5rem',
                  transition: 'transform 0.3s',
                  fontFamily: 'Comic Sans MS, Chalkboard SE, cursive'
                }}
              >
                Our Music 🎵
              </div>
            </div>
          </div>
        )}

        {activeTab === 'music' && <MusicPlayer songs={songs} />}
        {activeTab === 'timeline' && (
          <PhotoTimeline photos={flowers.flatMap(f => f.images || [])} />
        )}
        {activeTab === 'letters' && <OpenWhenLetters />}
        {activeTab === 'jar' && (
          <LoveJar reasons={loveReasons} />
        )}
      </main>

      <DateReveal />

      <style jsx>{`
        .petals-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
        }

        .floating-petal {
          position: absolute;
          width: 30px;
          height: 30px;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="#ff6b9d" d="M50 5 L60 45 L95 50 L60 55 L50 90 L40 55 L5 50 L40 45 Z"/></svg>');
          opacity: 0.7;
          animation: float 10s linear infinite;
          user-select: none;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(-100px) rotate(90deg); }
          50% { transform: translateY(-200px) rotate(180deg); }
          75% { transform: translateY(-100px) rotate(270deg); }
        }

        @media (max-width: 768px) {
          h1 { font-size: 2.5rem; }
          nav { flex-direction: column; }
        }
      `}</style>
    </div>
  )
}

export default Website