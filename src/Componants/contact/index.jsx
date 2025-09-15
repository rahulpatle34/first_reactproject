import './contact.css'

const Contact =()=> {

    return(
        <>
        <div className='form-cont'>
        <form>
          <h1 className='contact-head'> Contact Us</h1>

          <br/><br/>

          <input type="text" name='name' placeholder='Name'/>
          <br/>
          <input type="text" name='name' placeholder='Course'/>
          <br/>
          <input type="text" name='name' placeholder='Contact'/>
          <br/>
          <input type="email" name='name' placeholder='Email'/>

           <br/><br/>

           <button className='sub-btn'>SUBMIT</button>
        </form>

        
        </div>
        
        </>
    )
}

export default Contact;