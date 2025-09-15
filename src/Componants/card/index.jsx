import './card.css'
import Btn from '../button';

const Card = ()=> {

    return(
     <>
     <div className="card">
        <h3 className='card-head'>Learn From The Experts</h3>
        <br/>
        <p className='card-para'>Get guidance from experienced mentors
             and industry professionals who help you achieve your learning goals.</p>
             <br/>
             <Btn/>
     </div>
     <div className="card">
        <h3 className='card-head'>Book Library & Store</h3>
        <br/>
        <p className='card-para'>Access a wide range of digital books, research papers, 
            and study material to enhance your knowledge anytime.</p>
            <br/>
            <Btn/>
     </div>
     <div className="card">
        <h3 className='card-head'>Best Course Online</h3>
        <br/>
        <p className='card-para'>Choose from top-rated courses designed to match your 
            career needs and learn at your own pace.</p>
            <br/>
            <Btn/>
     </div>
     <div className="card">
        <h3 className='card-head'>Best Industry Leaders</h3>
        <br/>
        <p className='card-para'>Learn from industry leaders who share real-world experiences,
             case studies, and success strategies.</p>
             <br/>
             <Btn/>
     </div>
     
     </>


    )
}

export default Card;