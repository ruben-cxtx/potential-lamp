import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './components/Dashboard/DashboardSection';
import Home from './pages/Home';



function App() {


  return ( <>
    <main className='bg-slate-800 p-6 w-auto h-auto'>
      <Header />
      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
      </>
  )
}

export default App
