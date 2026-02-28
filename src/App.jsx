 
import Coverletter from './pages/Coverletter'
import Home from './pages/Home'
import CV from './pages/CurriculumVitae'

import { BrowserRouter, Routes, Route } from 'react-router-dom';



export default function App() {
  
  return (
     <BrowserRouter>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/cover-letter" element={<Coverletter />} />
        <Route path="/c_v" element={<CV />} />
      
      </Routes>
    </BrowserRouter>
  );
}


