import './Design.css'
import { CgScrollV } from "react-icons/cg";
import { users} from './Date'

const Design = () => {
  return (
    <section className='design'>
        <div className="scroll"><a href="#"><CgScrollV /> scroll down </a></div>
        <div className="container">
{/*             <div className='item'>
                <img className="image" src={flower} alt="Flower" />
                <div className="text"> 
                    <h2>ongito <span>web design, web design</span></h2>
                    <p>2024</p>
                </div>
            </div> */}
            {users.map((user) => (
            <div key={user.id} className='item'>
                <img className="image" src={user.image} alt="Flower" />
                <div className="text"> 
                    <h2>{user.name} <span>{user.web}</span></h2>
                    <p>{user.role}</p>
                </div>
            </div>
      ))}
        </div>
        {<div className="space"></div>}
        <div className="textt">
            <h1>a curated collection of <span>my most impactful work</span></h1>
            <p>each one selected to showcase not only the final result, but also the and stragic decisons behind it.</p>
        </div>
    </section>
  )
}

export default Design