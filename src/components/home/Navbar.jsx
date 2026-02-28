import './navbar.css'

export default function Navbar(){
    return(
        
    <navbar>
      <ul className="flxbx">
        <li className="cell">
          <a className="links" href="/">
            Home
          </a>
        </li>
        <li className="cell">
          <a className="links" href="/cover-letter">
            Cover Letter
          </a>
        </li>
        <li className="cell">
          <a className="links" href="/c_v">
            CV
          </a>
        </li>
        
      </ul>
    </navbar>
  );
}