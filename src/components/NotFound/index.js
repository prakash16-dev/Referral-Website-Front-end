import { Link } from 'react-router-dom'
import './index.css'

const NotFound = () => (
    <div className='not-found-container'>
        <h1>404 Not Found</h1>
        <p>The Page you are looking for does not exist.</p>
        <Link to="/">
            <p>Back to Dashboard </p>
        </Link>
    </div>
)

export default NotFound