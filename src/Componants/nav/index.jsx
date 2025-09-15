 import './index.css';
 

 const Nav = () => {
    
   return(
 <nav className='navbar'>
              <div>
                <span className='logo'>Edu <span className='logoname'>Tech</span></span>
                </div>
              <ul>
                <li>
                  <a href='#'>Home</a>
                </li>
                <li>
                  <a href='#'>About</a>
                </li>
                <li>
                  <a href='#'>Courses</a>
                </li>
                <li>
                  <a href='#'>Blog</a>
                </li>
                <li>
                  <a href='#'>Contact</a>
                </li>
              </ul>
            </nav>
 )
}

export default Nav;