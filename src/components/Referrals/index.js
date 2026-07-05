import { Link } from 'react-router-dom'
import './index.css'

const Referrals = props => {
    const { details } = props
    const { id, name, serviceName, date, profit } = details

    return (

        <Link to={`/referral/${id}`} className="link">
            <tr className='data'>
                <td>{name}</td>
                <td>{serviceName}</td>
                <td>{date}</td>
                <td className='profit'>${profit}</td>
            </tr>
        </Link>
    )
}

export default Referrals