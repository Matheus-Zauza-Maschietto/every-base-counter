import { useState } from 'react'
import './App.css'

function App() {
  const baseAlgarithms: string[] = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A'];
  const [count, setCount] = useState(baseAlgarithms[0])

  function incrementBase(){
    setCount(() => incrementInBase(baseAlgarithms, count))
  }

  function incrementInBase(baseAlgarithms: string[], value: string): string {
    const lastBaseAlgarithms = baseAlgarithms[baseAlgarithms.length-1];
    for (let i = value.length - 1; i >= 0; i--) {
      if(value[i] != lastBaseAlgarithms){
        const algarithmIndex: number = getAlgarithmIndex(baseAlgarithms, value[i]);
        const nextAlgarithm: string = baseAlgarithms[algarithmIndex+1];
        return getNewCountSubstring(value, i, nextAlgarithm, baseAlgarithms);
      }
    }

    return getNewCountByFullCount(baseAlgarithms, value)
  }

  
  function getNewCountSubstring(value: string, position: number, nextAlgarithm: string, baseAlgarithms: string[]): string {
    if(value.length == 1)
      return nextAlgarithm
    
    if(position === 0)
      return nextAlgarithm + baseAlgarithms[0].repeat(value.length-1)
    
    if(position + 1 == value.length)
      return value.substring(0, position) + nextAlgarithm
    else
      return value.substring(0, position) + nextAlgarithm + baseAlgarithms[0].repeat(value.length-position-1)
  }
  
  function getNewCountByFullCount(baseAlgarithms: string[], value: string){
    const actualValueLenght: number = value.length
    return baseAlgarithms[1] + baseAlgarithms[0].repeat(actualValueLenght)
  }
  function getAlgarithmIndex(baseAlgarithms: string[], value: string): number{
    for (let i = 0; i < baseAlgarithms.length; i++) {
      if(baseAlgarithms[i] == value){
        return i;
      }
    }
    return -1;
  }

  return (
    <>
      <h1>Contador de qualquer base</h1>
      <div className="card">
        <button onClick={incrementBase}>
          count is
        </button>
        <p>{count}</p>
      </div>
    </>
  )
}

export default App
