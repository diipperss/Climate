import {BrowserRouter, Routes, Route} from 'react-router-dom';

import Login from './pages/Login.jsx'
import Home from './pages/Home.jsx'

import Navbar from './components/Navbar.js'
import { MyContextProvider } from './components/Context.js';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <MyContextProvider>
        <div className = "pages">
          <Routes>
            <Route path = "/" element={<Login />} />
            <Route path = "/home" element={<Home />} />
          </Routes>
        </div>
        </MyContextProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;



