import React from 'react';
import Hero from "@/landing_page/home/Hero.jsx";
import Award from "@/landing_page/home/Awards.jsx";
import Stats from "@/landing_page/home/Stats.jsx";
import Pricing from "@/landing_page/home/Pricing.jsx";
import Eduction from "@/landing_page/home/Eduction.jsx";
import OpenAccount from "@/landing_page/OpenAccount.jsx";

function HomePage() {
    return ( 
        <>
            <Hero />
            <Award />
            <Stats />
            <Pricing />
            <Eduction />
            <OpenAccount />
        </>
     );
}

export default HomePage;