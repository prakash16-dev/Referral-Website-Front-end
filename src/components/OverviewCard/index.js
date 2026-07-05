import './index.css'

const OverviewCard = (props) => {
    const { metrics } = props
    const { label, value} = metrics
    return (
        <li className='overview-item'>
            <p className="label">{label}</p>
            <h1 className='value'>{value}</h1>
        </li>
    )
}

export default OverviewCard