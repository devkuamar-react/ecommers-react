import {useState} from 'react'
import {Link } from 'react-router-dom'
import './Navbar.css'
import logo from '../Assets/shoping-bag.webp'
import Card from '../Assets/card.png'




function Navbar() {

    const [menu, setmenu] = useState('shop')



  return (
    <div className='navbar'>
        <div className="nav-logo">
            <img src={logo} alt="" width='100px' />
            <p>SHOPPER</p>
        </div>

        <ul className="nav-menu">
            <li onClick={()=>{setmenu("shop")}}> <Link to='/' style={{textDecoration:'none'}}>Shop</Link>  {menu==='shop'?<hr/>:<></>}</li>
            <li onClick={()=>{setmenu("men")}}> <Link to='/men' style={{textDecoration:'none', color:'none'}}>Men</Link>  {menu==='men'?<hr/>:<></>}</li>
            <li onClick={()=>{setmenu("women")}}><Link to='/women' style={{textDecoration:'none', color:'none'}}>Women</Link>  {menu==='women'?<hr/>:<></>}</li>
            <li onClick={()=>{setmenu("kids")}}><Link to='/kids' style={{textDecoration:'none', color:'none'}}>Kids</Link>  {menu==='kids'?<hr/>:<></>}</li>
        </ul>

            <div className="nav-login-card">
                <Link to='/card' style={{textDecoration:'none', color:'none'}}><button>Card</button></Link> 
          <Link to='/login' style={{textDecoration:'none', color:'none'}}><img src={Card} alt="" width='50px'/></Link> 
                <div className='nav-card-count'>0</div>
            </div>
    </div>
  )
}

export default Navbar
