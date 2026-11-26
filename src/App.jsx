import React, { useState } from 'react'
import Lockpad from './components/Lockpad'
import Website from './components/Website'
import flowerData from './data/flowers'
import songs from './data/songs'
import loveReasons from './data/love-reasons'

function App() {
  const [unlocked, setUnlocked] = useState(false)

  return (
    <div className="app">
      {!unlocked ? (
        <Lockpad onUnlock={() => setUnlocked(true)} />
      ) : (
        <Website
          flowers={flowerData}
          songs={songs}
          loveReasons={loveReasons}
        />
      )}
    </div>
  )
}

export default App