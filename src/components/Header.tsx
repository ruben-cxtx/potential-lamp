import logo from '../assets/react.svg';
import { useState } from 'react';
import { Link } from "react-router-dom";

interface NavLinks {
    id: string;
    name: string;
    url: string;
}

const navLinks: NavLinks[] = [{
    id: 'link1',
    name: 'Home',
    url:'/'
}, {
    id:'link2',
    name:'Products',
    url: '/',
}, {
    id: 'link3',
    name: 'Pricing',
    url: '/'
}, {
    id: 'link4',
    name: 'Dashboard',
    url: '/dashboard'
}
]

const baseMenuClasses = 'fixed inset-0 bg-slate-900/95 text-slate-50 flex flex-col p-6 transition-transform duration-300 ease-out z-30';

const hamMenuPath = 'M96 160C96 142.3 110.3 128 128 128L512 128C529.7 128 544 142.3 544 160C544 177.7 529.7 192 512 192L128 192C110.3 192 96 177.7 96 160zM96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320zM544 480C544 497.7 529.7 512 512 512L128 512C110.3 512 96 497.7 96 480C96 462.3 110.3 448 128 448L512 448C529.7 448 544 462.3 544 480z';

const closeMenuPath = 'M183.1 137.4C170.6 124.9 150.3 124.9 137.8 137.4C125.3 149.9 125.3 170.2 137.8 182.7L275.2 320L137.9 457.4C125.4 469.9 125.4 490.2 137.9 502.7C150.4 515.2 170.7 515.2 183.2 502.7L320.5 365.3L457.9 502.6C470.4 515.1 490.7 515.1 503.2 502.6C515.7 490.1 515.7 469.8 503.2 457.3L365.8 320L503.1 182.6C515.6 170.1 515.6 149.8 503.1 137.3C490.6 124.8 470.3 124.8 457.8 137.3L320.5 274.7L183.1 137.4z';

export default function Header() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const menuClasses = `${baseMenuClasses} ${isMenuOpen ? 'translate-x-0 pointer-events-auto' : 'translate-x-full pointer-events-none'}`

    function handleToggleMenu() {
    setIsMenuOpen(prevValue => !prevValue);
    }

    function handleCloseMenu() {
        setIsMenuOpen(false);
    }

    return (

        <header className='flex items-center justify-between px-7 py-5'>
            <a href='/'><img src={logo} alt='Logo'/></a>
            <button onClick={handleToggleMenu} className={`block md:hidden ${isMenuOpen ? 'hidden' : 'block'}`}>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-8 h-8">
        <path fill="#ffffff" d={hamMenuPath}/>
    </svg>
</button>
<nav
  className={`${menuClasses} md:static md:w-auto md:bg-transparent md:p-0 md:translate-x-0 md:pointer-events-auto md:flex md:items-center md:gap-6`}
>
    <button onClick={handleCloseMenu} className={`md:hidden flex justify-end mb-4 ${isMenuOpen ? 'block' : 'hidden'}`}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-8 h-8">
            <path fill="#ffffff" d={closeMenuPath}/>
        </svg>
    </button>
    <ul className="mt-16 flex flex-col items-center gap-6 md:mt-0 md:flex-row md:gap-4">
                {navLinks.map(({id, name, url}) => {
                    return <li key={id}><Link to={url} className="rounded-xl px-7 py-4 text-xl md:text-base hover:text-cyan-400 hover:underline md:px-4 md:py-3 md:rounded-2xl transition-all duration-300 focus:text-cyan-500 focus:outline-2 focus:outline-cyan-500 active:bg-cyan-700" onClick={handleCloseMenu}>{name}</Link></li>
                })}
    </ul>
    </nav>
        </header>

    )
}

