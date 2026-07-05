import Header from '../Header'
import Footer from '../Footer'
import Cookies from 'js-cookie'
import Referrals from '../Referrals'
import OverviewCard from '../OverviewCard'
import { Component } from 'react'
import './index.css'

class Home extends Component {
    state = {
        metrics: [],
        referral: {},
        referrals: [],
        serviceSummary: {},
        searchInput: '',
        sortOrder: 'Newest First',
        isLoading: true,
        currentPage: 1,
    }
    componentDidMount() {
        this.getUserProfile()
    }

    getSearchInput = (event) => {
        this.setState({ searchInput: event.target.value, currentPage: 1 })
    }
    getSortOrder = event => {
        this.setState({ sortOrder: event.target.value, currentPage: 1 })
    }

    getUserProfile = async () => {
        const options = {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${Cookies.get('jwt_token')}`

            }
        }
        const response = await fetch('https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals', options)
        const responseData = await response.json()
        console.log(responseData)
        this.setState({
            metrics: responseData.data.metrics,
            referral: responseData.data.referral,
            referrals: responseData.data.referrals,
            serviceSummary: responseData.data.serviceSummary,
            isLoading: false
        })
    }
    previousPage = () => {
        this.setState(previous => {
            if (previous.currentPage > 1) {
                return { currentPage: previous.currentPage - 1 }
            }
        })
    }

    nextPage = () => {
        const { referrals } = this.state
        this.setState(previous => {
            if (previous.currentPage < referrals.length) {
                return { currentPage: previous.currentPage + 1 }
            }
        })
    }


    render() {
        const { metrics, referral, referrals, serviceSummary, searchInput, sortOrder, isLoading, currentPage } = this.state
        const filteredResult = referrals.filter(each => each.name.toLowerCase().includes(searchInput.toLowerCase()) || each.serviceName.toLowerCase().includes(searchInput.toLowerCase()))
        const sortedResult = [...filteredResult].sort((a, b) => {
            const dateA = new Date(a.date)
            const dateB = new Date(b.date)
            if ("Newest First" === sortOrder) {
                return dateB - dateA
            }
            return dateA - dateB
        })

        const lastIndex = referrals.length < currentPage * 10 ? referrals.length : currentPage * 10
        const firstIndex = lastIndex > 10 ? lastIndex - 10 : 0
        const currentPages = sortedResult.slice(firstIndex, lastIndex)
        return (
            <>
                <Header />
                <div className='home-container'>
                    <h1 className='title'>Referral Dashboard</h1>
                    <p className='subtitle'>Track your referrals, earnings, and partner activity in one place.</p>
                    <h2 className='overview-header'>Overview</h2>
                    <ul className='overview-card-container' aria-label="Overview metrics">
                        {metrics.map(each => <OverviewCard key={each.id} metrics={each} />)}
                    </ul>
                    <div className='service-summary-container' aria-label="Service summary">
                        <h1 className='service-summary-header'>Service Summary</h1>
                        <ul className='service-summary-list'>
                            <li><span>SERVICE:</span><br />{serviceSummary.service}</li>
                            <li><span>ACTIVE REFERRALS:</span><br />{serviceSummary.activeReferrals}</li>
                            <li><span>YOUR REFERRALS:</span><br />{serviceSummary.yourReferrals}</li>
                            <li><span>TOTAL REF. EARNINGS:</span><br />{serviceSummary.totalRefEarnings}</li>
                        </ul>
                    </div>
                    <div className='referral-section' aria-label="Share referral">
                        <h2 className='referral-section-title'>Refer friends and earn more</h2>
                        <ul className='referral-section-list'>
                            <li className='referral-section-list-item'>
                                <p className='referral-section-list-item-header'>Your Referral Link</p>
                                <div className='referral-link'>
                                    <p className='referral-link-item'>{referral.link}</p>
                                    <button type="button" className='copy-btn'>Copy</button>
                                </div>
                            </li>
                            <li className='referral-section-list-item'>
                                <p className='referral-section-list-item-header'>Your Referral Code</p>
                                <div className='referral-link'>
                                    <p className='referral-link-item'>{referral.code}</p>
                                    <button type="button" className='copy-btn'>Copy</button>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className='referral-table-section'>
                        <h1 className='referral-table-section-title'>All referrals</h1>
                        <div className='search-sort-section'>
                            <div className='search-section'>
                                <label htmlFor='search-bar'>Search</label>
                                <input placeholder='Name or Service...' className='search' id='search-bar' type='search' value={searchInput} onChange={this.getSearchInput} />
                            </div>
                            <div className='sort-section'>
                                <label htmlFor='sort-date'>Sort by Date</label>
                                <select id='sort-date' onChange={this.getSortOrder}>
                                    <option>Newest First</option>
                                    <option>Oldest First</option>
                                </select>
                            </div>
                        </div>
                        <table className='referral-table'>
                            <thead>
                                <tr className='headers'>
                                    <th>NAME</th>
                                    <th>SERVICE</th>
                                    <th>DATE</th>
                                    <th>PROFIT</th>
                                </tr>
                            </thead>
                            <tbody>
                            {isLoading ? (
                                <h1 className='loader'>Loading...</h1>
                            ) : (currentPages.map(each => <Referrals key={each.id} details={each} />))}
                            </tbody>
                        </table>
                        <div className='pagination'>
                            <p className='entries'>Showing {firstIndex + 1}-{lastIndex} of {referrals.length} entries</p>
                            <div className='page-btn'>
                                <button type='button' onClick={this.previousPage}>Previous</button>
                                <button type='button' onClick={this.nextPage}>Next</button>
                            </div>
                        </div>
                    </div>
                </div>
                <Footer />
            </>
        )
    }
}

export default Home