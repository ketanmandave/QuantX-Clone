import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '@/landing_page/support/Hero.jsx';
import CreateTicket from '@/landing_page/support/CreateTicket.jsx';

function SupportPage() {
    return ( 
        <>
            <Hero />
            <CreateTicket />
        </>
    );
}

export default SupportPage;