// import "./App.css";
import { BrowserRouter as Router ,Routes, Route } from "react-router-dom";

import Navbar from "./component/Navbar";
import Home from "./pages/Home";
import CarDetail from "./pages/CarDetail";
import BookDetail from "./pages/BookDetail";
import Contact from "./pages/Contact";
import CarIntro from "./Pages/CarDetailPage/CarIntro";
import FoodIntro from "./Pages/CarDetailPage/FoodIntro";
import BookInfo from "./Pages/BookInfo/BookInfo";
import UserContext from "./UseContext/UserContext";
import {cars , Books} from "./Pages/CarDetailPage/AllCarsDetails";
//UseMEmo
import { UseMemo } from "./Pages/UseMemo/UseMemo";
//For Tailwind Practice
import  Tailwind  from "./Tailwind/Tailwind";


function App() {

  console.log(cars)
  

  return (
    <UserContext.Provider value = {{Books , cars}}>
 
    <Router>
      <Navbar />
        
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/car-detail" element={<CarDetail />}>
                  <Route path="/car-detail/carIntro" element= {<CarIntro/>}/>
                  <Route path="/car-detail/foodIntro" element= {<FoodIntro/>}/>
        </Route> 

        <Route path="/book-detail" element={<BookDetail />} > 
                  <Route path="/book-detail/bookinfo" element= {<BookInfo/>}/>
        </Route>
        <Route path="/contact" element={<Contact />} />
    
        <Route path="/usememo" element={<UseMemo/>} />
        
       <Route path="/Tailwind" element={<Tailwind />}></Route>
      </Routes>
    </Router>
        

    </UserContext.Provider>
  );
}

export default App;