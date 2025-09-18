import { BrowserRouter, Route, Router, Routes } from "react-router-dom"
import Componentfirst from "./Componentfirst"
import Foodintake from "./Foodintake"
import About from "./About"

function App() {


  return (
    <>
    <BrowserRouter>
     
      <Routes>
         <Route path="/about" element={<About/>} />
        <Route path="/" element={<Componentfirst />}/>
        <Route path="/food-intake" element={<Foodintake />}/>
      </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
