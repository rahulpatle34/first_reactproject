import Nav from './Componants/nav';
import './App.css'
import Header from './Componants/Header';
import Mid from './Componants/mid';
import Card from './Componants/card';
import Contact from './Componants/contact';
import Footer from './Componants/Footer';

const App = () => {
  
  return (
    <>
      <div className='main-const'>
           <header>
            <nav><Nav/></nav>
            <Header/>  
           </header>
           <section className='mid-sec'>
            <Mid/>
           </section>
           <section className='mid-sec2'>
              <Card/>
           </section>
           <section className='mid-sec3'>
           <Contact/>
           </section>
           <footer className='footer'>
            <Footer/>
           </footer>


        </div>
    </>
  )
}

export default App
