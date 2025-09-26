import { BrowserRouter, Route, Routes } from "react-router";
import "bootstrap-icons/font/bootstrap-icons.css";
import Nav from "./Components/Nav";
import Index from "./Pages/Index";
import { Home } from "./Pages/Home";
import { About } from "./Pages/About";
import { Blog } from "./Pages/Blog";
import { Contact } from "./Pages/Contact";
import { Courses } from "./Pages/Courses";
import { SignIn } from "./Pages/SignIn";

function App() {

  return (
    <>
      <Nav />
      <Routes>
        <Route path='/' element={<Index />}></Route>
        <Route path='/home' element={<Home/>}></Route>
        <Route path="/about" element={<About/>}></Route>
        <Route path="/courses" element={<Courses/>}></Route>
        <Route path="/blog" element = {<Blog/>}></Route>
        <Route path="/contact" element = {<Contact/>}></Route>
        <Route path="/signin" element = {<SignIn/>}></Route>
      </Routes>
    </>
  )
}

export default App
