import Navbar from './components/Navbar'
import Login from './pages/Login'
import Home from './pages/Home'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Profile from "./pages/Profile.jsx"
import ProtectedRoute from "./components/ProtectedRoute.jsx"

function App() {

    //  const notify = () => toast('Wow so easy !');
  return (
    <div className='bg-[#F9FAFB]'>
      <Navbar />
      <Routes>
        <Route path='/' element={ <Home /> } />
        <Route path='/login' element={ <Login /> } />
        <Route path='/profile' element={ 
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>  
        } />
      </Routes>
      {/* <LandingPage /> */}
    </div>
  )
}

export default App
