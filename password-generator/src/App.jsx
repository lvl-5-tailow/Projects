import { useState , useCallback } from 'react'

import './App.css'

function App() {
  
  const [password, setPassword] = useState("")
  const [length, setLength] = useState(8)
  const [character, setCharacter] = useState(false)
  const [number, setNumber] = useState(false)

  const generatePassword = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    
    if (character) {
      str += "!@#$%^&*()_+"
    }
    if (number) {
      str += "0123456789"
    }

    for( let i = 1; i<= Array.length; i++){
      let char = Math.floor(Math.random() * str.length + 1)
      pass = str.charAt(char)
    }

    setPassword(pass)

  },[length, character, number, setPassword])

  return (
    <>
      
    </>
  )
}

export default App
