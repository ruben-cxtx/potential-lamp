import { useState } from "react";
import SideBar from './SideBar'
import  StatCard  from "./StatCard";
import {statsByView, type StatView } from "../../types/dashboard";

export default function Dashboard() {

    const [activeView, setActiveView] = useState<StatView>('overview');


    function handleViewChange(view: StatView): void {
    setActiveView(view);
}

    const currentStats = statsByView[activeView]

    return(<div>
        <SideBar handleViewChange={handleViewChange}/>

        <h1 className="text-white font-bold text-4xl text-center mt-5">Dashboard</h1>
        <div className="flex gap-5 justify-evenly items-center flex-wrap w-auto mx-auto mt-10 h-auto ">
            {
                currentStats.map(({id, label, value, helperText}) => {
                    return <StatCard
                    key={id}
                    label={label}
                    value={value}
                    helperText={helperText ?? ''} />
                })
            }
        </div>
    </div>)


}
