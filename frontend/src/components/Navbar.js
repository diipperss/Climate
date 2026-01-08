import { Link } from 'react-router-dom'

const Navbar = () => {

  return (
    <header>
      <div className="container" style={{backgroundColor:"azure"}}>
        <Link to="/">
          <h1>DBS Climate Portal</h1>
        </Link>
      </div>
    </header>
  )
}

export default Navbar

