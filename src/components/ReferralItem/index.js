import { Component } from 'react'
import Header from '../Header'
import { Link } from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

class ReferralItem extends Component {
    state = { personDetails: {}, isLoading: true }

    componentDidMount() {
        this.getReferralDetails()
    }

    getReferralDetails = async () => {
        const { match } = this.props
        const { params } = match
        const { id } = params
        const options = {
            method: "GET",
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${Cookies.get('jwt_token')}`
            }
        }
        const response = await fetch(`https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals?id=${id}`, options)
        const ResponseData = await response.json()
        console.log(ResponseData.data.referrals)
        this.setState({ personDetails: ResponseData.data.referrals[0], isLoading: false })
    }

    render() {
        const { personDetails, isLoading } = this.state
        const { id, date, name, profit, serviceName, } = personDetails
        console.log(name)

        return (
            <>
                <Header />
                <div className='referral-item-container-background'>
                    <Link to="/" className="back-button">
                        <p>⬅️Back to Dashboard</p>
                    </Link>
                    <h1 className='referral-item-title'>Referral Details</h1>
                    <p className='referral-item-subtitle'>Full information for this referral partner</p>
                    {isLoading ? (
                        <h1 className='loader'>Loading...</h1>
                    ) :
                        (
                            <div className='referral-person-card'>
                                <div className='card-title'>
                                    <h1 className='person-name'>{name}</h1>
                                    <p className='role'>{serviceName}</p>
                                </div>
                                <hr />
                                <div className='full-details'>
                                    <p>REFERRAL ID : {id}</p>
                                    <p>NAME        : {name}</p>
                                    <p>SERVICE NAME: {serviceName}</p>
                                    <p>DATE        : {date}</p>
                                    <p className='profit'>PROFIT      : ${profit}</p>
                                </div>
                            </div>)
                    }
                </div>
            </>
        )
    }
}

export default ReferralItem