import PricingCard from "./PricingCard";
import { clothingPlans } from "../../types/pricing";

interface PricingSectionProps {
  onTogglePress: () => void;
  billingPlan: string;
}

export default function PricingSection({onTogglePress, billingPlan} : PricingSectionProps) {

    return (<div className="flex flex-col justify-center items-center p-10 gap-10 md:grid md:grid-cols-3 md:grid-rows-2 ">
        <h2 className="text-white font-medium text-4xl tracking-wide">Plans</h2>
        <div className="inline-flex rounded-full bg-linear-to-r from-cyan-500 to-blue-500 text-white 2 md:row-span-full md:order-1 font-medium md:w-42">
            <button className={`px-4 py-2 rounded-full transition ease-in-out duration-300 ${billingPlan === 'monthly' && "bg-cyan-500"} `} onClick={onTogglePress}>Monthly</button>
            <button className={`px-4 py-2 rounded-full transition ease-in-out duration-300 ${billingPlan === 'yearly' && "bg-blue-500"}`} onClick={onTogglePress}>Yearly</button>
        </div>
        <div className="flex flex-col gap-10 md:w-full md:flex-row md:flex-wrap justify-center items-center md:gap-12 md:col-span-full">
        {clothingPlans.map(({id, name, monthlyPrice, description, features, isMostPopular, color}) => {
            return (
                <PricingCard id={id} name={name} monthlyPrice={monthlyPrice} description={description} features={features} isMostPopular={isMostPopular}  billingPlan={billingPlan} color={color}/>
            )
        })}
        </div>
    </div>)
}
