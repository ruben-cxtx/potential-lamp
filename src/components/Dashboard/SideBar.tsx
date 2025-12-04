import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse, faUserTie, faChartLine, faAnglesRight, faAnglesLeft } from '@fortawesome/free-solid-svg-icons'
import { useState } from 'react'
import type { StatView } from '../../types/dashboard';


export default function SideBar({handleViewChange}: {handleViewChange: (view: StatView) => void}) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    function handleSidebarToggle() {
        setIsSidebarOpen(prevValue => !prevValue);
    }

    return(
        <aside className={`transition-transform ease-in-out duration-500 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed left-0 top-50 w-18 h-110 bg-slate-700 flex flex-col md:translate-x-0 rounded-2xl`}>
            <button
                onClick={handleSidebarToggle}
                className="absolute -right-10 top-4 bg-slate-700 px-3 py-2 rounded-r-lg transition-all duration-500 md:hidden"
            >
                <FontAwesomeIcon
                    icon={isSidebarOpen ? faAnglesLeft : faAnglesRight}
                    style={{color: "#ffffff"}}
                    className="text-lg"
                />
            </button>

            <ul className='flex flex-col gap-12 justify-center items-center flex-1'>
                <li>
                    <button className="hover:scale-110 transition-transform" onClick={() => handleViewChange('overview')}>
                        <FontAwesomeIcon icon={faHouse} style={{color: "#ffffff"}} className="text-3xl"/>
                    </button>
                </li>
                <li>
                    <button className="hover:scale-110 transition-transform" onClick={() => handleViewChange('customers')}>
                        <FontAwesomeIcon icon={faUserTie} style={{color: "#ffffff"}} className="text-3xl" />
                    </button>
                </li>
                <li>
                    <button className="hover:scale-110 transition-transform" onClick={() => handleViewChange('revenue')}>
                        <FontAwesomeIcon icon={faChartLine} style={{color: "#ffffff"}} className="text-3xl"/>
                    </button>
                </li>
            </ul>
        </aside>
    )
}
