import './Card.css'
import { MdOutlineVerified } from "react-icons/md";
const Card = () => {
  return (
    <div className="offers">
    <div className="card first">
      <div className="float">
        <h5>for personal</h5>
      </div>
      <div className='text'>
        <h3>business</h3>
        <p>plan includes in-depth strategy design & development</p>
        <ul>
          <li>
            <h4> <MdOutlineVerified classNmae="mark" /> design & full development support</h4>
          </li>
          <li>
            <h4><MdOutlineVerified classNmae="mark" /> unlimited design & development support</h4>
          </li>
          <li>
            <h4><MdOutlineVerified classNmae="mark" /> unlimited brands & stock assets</h4>
          </li>
          <li>
            <h4><MdOutlineVerified classNmae="mark" /> slack channel for extra support</h4>
          </li>
        </ul>
      </div>
      <div className='price'>
        <div className='price-text'>
          <h4><span>$</span> 1,940</h4>
          <p><span>usd</span> monthly payment</p>
        </div>
        <button>get started</button>
      </div>
    </div>
    <div className="card">
      <div className="float">
        <h5>for business</h5>
      </div>
      <div className='text'>
        <h3>business</h3>
        <p>plan includes in-depth strategy design & development</p>
        <ul>
          <li>
            <h4> <MdOutlineVerified classNmae="mark" /> design & full development support</h4>
          </li>
          <li>
            <h4><MdOutlineVerified classNmae="mark" /> unlimited design & development support</h4>
          </li>
          <li>
            <h4><MdOutlineVerified classNmae="mark" /> unlimited brands & stock assets</h4>
          </li>
          <li>
            <h4><MdOutlineVerified classNmae="mark" /> slack channel for extra support</h4>
          </li>
        </ul>
      </div>
      <div className='price'>
        <div className='price-text'>
          <h4><span>$</span> 2,940</h4>
          <p><span>usd</span> monthly payment</p>
        </div>
        <button>get started</button>
      </div>
    </div>
    </div>
  )
}

export default Card