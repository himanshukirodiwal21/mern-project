import { useEffect } from "react"
import axios from "axios"

function App() {

  useEffect(() => {
    axios.get("http://localhost:4000")
      .then(res => console.log(res.data))
      .catch(err => console.log(err))
  }, [])

  return (
    <>
      <h1>MERN Stack Running 🚀</h1>
    </>
  )
}

export default App