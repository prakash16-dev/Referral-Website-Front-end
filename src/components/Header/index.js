import { Link, withRouter } from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Header = (props) => {
    const logoutBtn = () => {
        Cookies.remove('jwt_token')
        const { history } = props
        history.replace('/login')
    }
    return (
        <nav className='navbar'>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFPn1PHId4yAGltID-EWZf_Z-GcbEuvpZbC5bv_gkII_B5Bnlz_0-P5Ss&s=1000" aria-label="Go to dashboard home" alt="website logo" className="logo-image" />
            <ul className='nav-links-container'>
                <Link to="/" aria-label="Primary" >
                    <li>Home</li>
                </Link>
                <button onClick={logoutBtn} type="button" className="logout-button">Logout</button>
            </ul>
        </nav >
    )
}
export default withRouter(Header)