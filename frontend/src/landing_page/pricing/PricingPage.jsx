import React from 'react';
import { Link } from 'react-router-dom';
import '@/landing_page/pricing/price.css';
import Brokarage from '@/landing_page/pricing/Brokarage.jsx';
import Hero from '@/landing_page/pricing/Hero.jsx';

function PricingPage() {
    return ( 
        <>
            <Hero />
            <Brokarage/>
        </>
     );
}

export default PricingPage;