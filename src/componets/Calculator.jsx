  import React, { useState } from 'react'
import './Calculator.css'
import { Container } from 'react-bootstrap'
const Calculator = () => {
  const [first, setFirst] = useState('')
  const [second, setSecond] = useState('')
  const [op, setOp] = useState('')
  const [result, setResult] = useState('')

  // number buttons
  const handleNum = (n) => {
    if (!op) setFirst(first + n)   // typing first number
    else setSecond(second + n)     // typing second number
  }

  // operator buttons
  const handleOp = (o) => setOp(o)

  // calculate result
  const calculate = () => {
    const a = Number(first)
    const b = Number(second)
    let res = ''

    if (op === '+') res = a + b
    if (op === '-') res = a - b
    if (op === '*') res = a * b
    if (op === '/') res = b === 0 ? 'Err' : a / b

    setResult(res)
    setFirst('')
    setSecond('')
    setOp('')
  }

  // clear all
  const clearAll = () => {
    setFirst('')
    setSecond('')
    setOp('')
    setResult('')
  }

  return (
    <div style={{ width: '220px', margin: '20px auto', textAlign: 'center' }}>
      <h2>Calculator</h2>

      {/* Display */}
      <input
        type="text"
        value={result || first + op + second}
        readOnly
        style={{ width: '100%', marginBottom: '10px', textAlign: 'right' }}
      />

      {/* Layout: numbers grid + operators */}
      <div style={{ display: 'flex' }}>
        {/* Numbers grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '5px',
          flex: 3
        }}>
          {[1,2,3,4,5,6,7,8,9,0].map((n) => (
            <button key={n} onClick={() => handleNum(n)}>{n}</button>
          ))}
          <button onClick={calculate}>=</button>
          <button onClick={clearAll}>C</button>
        </div>

        {/* Operators column */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          marginLeft: '5px',
          gap: '5px',
          flex: 1
        }}>
          <button onClick={() => handleOp('+')}>+</button>
          <button onClick={() => handleOp('-')}>-</button>
          <button onClick={() => handleOp('')}></button>
          <button onClick={() => handleOp('/')}>/</button>
        </div>
      </div>
    </div>
  )
}
export default Calculator