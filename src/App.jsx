import '../node_modules/bootstrap/dist/js/bootstrap.bundle.js';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import { Navbar } from './Components/Navbar/Navbar.jsx';
import { Footer } from './Components/Footer/Footer.jsx';
import { Routes, Route } from 'react-router-dom';
import { Home } from './Components/Home/Home.jsx';
import { About } from './Components/About/About.jsx';
import { Cards } from './Components/Cards/Cards.jsx';
import { NotFound } from './Components/NotFound/NotFound.jsx';
import { CardDetails } from './Components/CardDetails/CardDetails.jsx';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/home' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/cards' element={<Cards />} />
        
        <Route path="/movies/:id" element={<CardDetails />} />
        <Route path='*' element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}


export default App;


