import "./Navbar.css";
import { MdNightlightRound } from "react-icons/md";
import { LuChevronDown } from "react-icons/lu";


export default function Navbar() {

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="numOne">
          <li>
            <a href="#">about</a>
          </li>
          <li>
            <a href="#">project</a>
          </li>
          <li>
            <a href="#">contact</a>
          </li>
        </div>
        <div className="numTwo">
          <button className="toggle btn">{<MdNightlightRound />}</button>
          <button className="page-btn btn">pages {<LuChevronDown className="inner-btn" />}</button>
          <button className="hire btn">hire me!</button>
        </div>
      </div>
    </nav>
  );
}