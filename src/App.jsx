
import './App.css'
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Steps from './pages/Steps';
import History from './pages/History';
import Form from './pages/Form';
import PageNotFound from './pages/PageNotFound';
import Header from './components/Header';
import Footer from './components/Footer';
import ViewResume from './pages/ViewResume';

function App() {


  return (
    <>
      <Header />
      <Routes>
        {/* {http://localhost:5173/} */}
        <Route path='/' element={<Home />} />

        {/* {http://localhost:5173/steps} */}
        <Route path='/steps' element={<Steps />} />

        {/* {http://localhost:5173/history} */}
        <Route path='/history' element={<History />} />

        {/* {http://localhost:5173/form} */}
        <Route path='/form' element={<Form />} />

        {/* {http://localhost:5173//view/:id/resume} */}
        {/* :id in a path is called a Route Parameter, URL parameter or Path Parameter. It is used to pass dynamic values through URL */}
        <Route path='/view/:id/resume' element={<ViewResume />} />

        {/* {http://localhost:5173/} */}
        <Route path='/*' element={<PageNotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
