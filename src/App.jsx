import { useState} from 'react'
import './App.css'

function App() {
  const [display, setDisplay] = useState("0")

  const handleNumber = (num) => {
    if(display == 0){
      setDisplay(num)
    }
    else{
      setDisplay(display + num)
    }
  }

  const clearScreen = () => {
    setDisplay("0")
  }

  const calculate = () => {
    try{
      setDisplay(eval(display).toString())
    }
    catch{
      setDisplay(`Error`)
    }
  }

  const handleNegation = () => {
    if(display !== "0"){
      if(display.charAt(0) === "-"){
        setDisplay(display.substring(1))
      }
      else{
        setDisplay("-" + display)
      }
    }
  }

  return (
    <div className="calculator-container">
      <div className="screen">{display}</div>
      <div className="buttons">
        {/* Row 1 */}
        <button onClick={clearScreen}>AC</button>
        <button onClick={handleNegation}>+/-</button>
        <button onClick={() => handleNumber("%")}>%</button>
        <button onClick={() => handleNumber("/")}>/</button>
        {/* Row 2 */}
        <button onClick={() => handleNumber("7")}>7</button>
        <button onClick={() => handleNumber("8")}>8</button>
        <button onClick={() => handleNumber("9")}>9</button>
        <button onClick={() => handleNumber("*")}>*</button>
        {/* Row 3 */}
        <button onClick={() => handleNumber("4")}>4</button>
        <button onClick={() => handleNumber("5")}>5</button>
        <button onClick={() => handleNumber("6")}>6</button>
        <button onClick={() => handleNumber("-")}>-</button>
        {/* Row 4 */}
        <button onClick={() => handleNumber("1")}>1</button>
        <button onClick={() => handleNumber("2")}>2</button>
        <button onClick={() => handleNumber("3")}>3</button>
        <button onClick={() => handleNumber("+")}>+</button>
        {/* Row 5 */}
        <button onClick={() => handleNumber("0")}>0</button>
        <button onClick={() => handleNumber(".")}>.</button>
        <button onClick={calculate}>=</button>
      </div>
    </div>
  )
}

export default App
