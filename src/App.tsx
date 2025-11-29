import Header from './components/Header';
import ProductCard from './components/ProductCard';
import PricingSection from './components/PricingSection';
import { products } from './types/product';
import { useState } from 'react';


function App() {

  const [billingPlan, setBillingPlan] = useState('monthly');

  function handleBillingToggle() {
        setBillingPlan(prevBilling => prevBilling === 'monthly' ? 'yearly' : 'monthly')
    }


  return ( <>
    <main className='bg-slate-800 p-6 w-auto h-auto'>
      <Header />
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
    <section>Dashboard</section>
    </main>
    </>
  )
}

export default App
