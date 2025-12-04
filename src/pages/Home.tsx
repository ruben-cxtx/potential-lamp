
import ProductCard from '../components/Home/ProductCard';
import PricingSection from '../components/Home/PricingSection';
import { products } from '../types/product';
import { useState } from 'react';

export default function Home() {

  const [billingPlan, setBillingPlan] = useState('monthly');

  function handleBillingToggle() {
        setBillingPlan(prevBilling => prevBilling === 'monthly' ? 'yearly' : 'monthly')
    }
return(
<>
    <section className='flex gap-4 flex-wrap justify-center items-center md:justify-evenly'>
          {
            products.map(({id, name, price, description, imageUrl, badges, onSale, salePrice}) => {
              return (<ProductCard key={id} name={name} price={price} description={description} imageUrl={imageUrl} badges={badges} onSale={onSale} salePrice={salePrice}/>)}
            )
          }
        </section>
        <section>
          <PricingSection onTogglePress={handleBillingToggle} billingPlan={billingPlan}/>
          </section>
</>
)
}
