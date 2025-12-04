import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck } from '@fortawesome/free-solid-svg-icons'
import Button from '../Button'
export default function PricingCard({id, name, monthlyPrice, description, features, isMostPopular, billingPlan, color} : {id: string, name: string, monthlyPrice: number, description: string, features: string[], isMostPopular:boolean, billingPlan: string, color: string})  {


    return (
        <div
            key={id}
        className={`bg-white rounded-4xl w-70 md:w-1/3 relative flex flex-col gap-3 items-center ${isMostPopular && 'border-2 border-amber-400 outline-double'}`}
            >
            <div className="overflow-hidden px-7 py-5 flex flex-col items-center gap-2">
                {isMostPopular && <span className="absolute -top-4 right-4 z-10 bg-amber-500 text-white px-5 py-2 rounded-full text-xs font-semibold tracking-wide uppercase">Most Popular</span>}
            <h3 className={`${color} absolute left-0 px-3 py-2 rounded-r-2xl text-white`}>{name}</h3>
            <h2 className="mt-15 font-semibold text-5xl">{`$${(billingPlan === 'monthly') ? monthlyPrice : Math.floor(monthlyPrice * .8)}`}<span className='text-2xl font-light'>/mo</span></h2>
            {billingPlan === 'yearly' ? <p className='text-sm'><span className='text-gray-400 line-through'>${monthlyPrice * 12}</span> <span>${Math.floor(monthlyPrice * .8) * 12}</span> Billed once a year</p> : <p className='text-sm text-gray-500 tracking-wide'>Billed every month</p>}
            <div>
                <h4 className="font-semibold tracking-wide">What you'll get</h4>
                <p className="font-light">{description}</p>
            </div>
            <div>
                {features.map((feature, idx) => {
                    return <li className="list-none font-light " key={idx}><FontAwesomeIcon icon={faCheck} style={{color: "#63E6BE",}} />{feature}</li>
                })}
            </div>
            <Button />
            </div>
        </div>
    )
}

