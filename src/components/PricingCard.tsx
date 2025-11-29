import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck } from '@fortawesome/free-solid-svg-icons'
import Button from './Button'
export default function PricingCard({id, name, monthlyPrice, description, features, isMostPopular, billingPlan, color} : {id: string, name: string, monthlyPrice: number, description: string, features: string[], isMostPopular:boolean, billingPlan: string, color: string})  {


    return (
        <div
            key={id}
        className="bg-white rounded-4xl w-70 md:w-1/3 relative flex flex-col gap-3 items-center"
            >
            <div className="overflow-hidden px-7 py-5 flex flex-col items-center gap-2">
                {isMostPopular && <span className="absolute -top-4 right-4 z-10 bg-amber-500 text-white px-5 py-2 rounded-full text-xs font-semibold tracking-wide uppercase">Most Popular</span>}
            <h3 className={`${color} absolute left-0 px-3 py-2 rounded-r-2xl text-white`}>{name}</h3>
            <h2 className="mt-15 font-semibold text-5xl">{`${(billingPlan === 'monthly') ? monthlyPrice : monthlyPrice * 3}`}$</h2>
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

