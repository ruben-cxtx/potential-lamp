export default function StatCard({key, label, value, helperText}: {key: string, label:string, value:string, helperText: string}) {
    return (
        <div key={key} className="bg-white w-3/4 h-40 p-8 flex flex-col justify-center items-center rounded-2xl my-3 gap-2 md:w-1/3">
            <h3 className="font-bold tracking-wide text-normal">{label}</h3>
            <p className="text-2xl tracking-wider font-light">{value}</p>
            <span className="text-green-600">{helperText}</span>
        </div>
    )
}
