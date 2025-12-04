import Button from "../Button"

export default function ProductCard({name, price, imageUrl, badges, onSale, salePrice }: {name: string, price: number, description: string, imageUrl: string, badges: string[], onSale: boolean, salePrice:number | undefined}) {



    return (
        <div className="flex flex-col gap-1 w-2/3 max-w-72 min-h-36 bg-gray-50 m-3 rounded-2xl relative">
            {onSale === true ? <span className="bg-green-500 px-3 py-1 text-center align-middle rounded-2xl text-white absolute w-32 -top-4 -right-5 md:bottom-137 md:left-48 z-10 animate-pulse">On Sale!</span> : undefined }
            <div className="overflow-hidden">
            <img src={imageUrl} alt={`Picture of ${name}`} className="h-auto hover:transition-transform hover:scale-150 hover:overflow-hidden transition duration-300 ease-in-out relative" />
            </div>
            <div className="flex flex-col gap-1 px-5 py-3">
                <p className="text-gray-400 text-xs">{badges.map(badge => <span key={badge} className="after:content-['•'] after:ml-1 last:after:content-['']"> {badge}</span>)}</p>
                <h3 className="text-sm tracking-wider">{name}</h3>
                <h4
  className={`text-xs font-medium flex items-center gap-2 ${
    onSale === true ? "text-green-600" : "text-black"
  }`}
>
  {onSale === true ? (
    <>
      <span className="line-through text-gray-400">
        {price}
      </span>
      <span className="text-green-500">
        {salePrice}
      </span>
    </>
  ) : (
    <span>{price}</span>
  )}
</h4>
            </div>
            <div className="px-2 pb-2">
                <Button />
            </div>
        </div>
    )
}
