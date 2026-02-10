import { useState } from 'react'
import Quizz from './components/Quizz'



function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='container'>
      <h1>Quizz vui lập trình</h1>
      <Quizz/>
      
    </div>
  )
}
/**
 * l
 */

export default App

