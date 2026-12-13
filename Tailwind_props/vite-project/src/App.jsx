import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Card from './Card'
function App() {
  return (
    <>
      <h1 className="bg-red-300 p-4 rounded-2xl w-fit mx-auto">
        This is the tailwind series that I am doing
      </h1>

      <Card username="sana" butclk="click me"/>
      <Card username="jannat" butclk="view me"/>
    </>
  )
}

export default App