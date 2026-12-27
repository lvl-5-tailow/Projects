import { useState , useCallback , useEffect , useRef} from 'react'


function App() {
  
  //useState hook to define all th variables that are going to change
  const [password, setPassword] = useState("")
  const [length, setLength] = useState(8)
  const [character, setCharacter] = useState(false)
  const [number, setNumber] = useState(false)

  //useRef hook to link copy button with input(see ln 63)
  const passwordRef = useRef(null)

  //useCallback hook to memorise the genPass method and keep it in the cache
  const generatePassword = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    
    if (character) {
      str += "!@#$%^&*()_+"
    }
    if (number) {
      str += "0123456789"
    }

    for( let i = 1; i<= length; i++){
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }

    setPassword(pass)

  },[length, character, number, setPassword])

  const copyPasswordToClipboard = useCallback( ()=>{
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0-100)
    window.navigator.clipboard.writeText(password)
  },[password])

  //useEffect hook to call the genPass method for the 1s time and if dependecies change
  useEffect(() => {
    generatePassword()
  }, [ length, character, number, generatePassword ])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg
      px-4 py-3 my-8 text-orange-500 bg-gray-800'>

        <h1 className='text-white text-center my-3'>Password Generator</h1>
       
        <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input 
            type="text"
            value={password}
            className='outline-none w-full py-1 px-3 bg-white text-black'
            placeholder='password'
            readOnly 
            ref={passwordRef}/>
          <button
          onClick={copyPasswordToClipboard } 
          className='outline-none bg-blue-700 hover:bg-blue-900 transition-colors text-white px-3
          py-0.5 shrink-0'>copy</button>

        </div>

        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>

            <input
            type='range'
            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e)=>{setLength(e.target.value)}} />
            <label>Lenght: {length} </label>
          </div>

          <div className='flex items-center gap-x-1'>
            <input type="checkbox"
            defaultChecked={number}
            id='numberInput'
            onChange={()=>{
              setNumber((prev)=>!prev)
            }} />
            <label htmlFor='numberInput' >Numbers</label>
          </div>

          <div className='flex items-center gap-x-1'>
            <input type="checkbox"
            defaultChecked={character}
            id='characterInput'
            onChange={()=>{
              setCharacter((prev)=>!prev)
            }} />
            <label htmlFor='characterInput' >Characters</label>
          </div>

        </div>
      </div>
     
    </>
  )
}

export default App
