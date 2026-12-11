import {Bookmark, MapPin, ArrowLeftRight} from "lucide-react"

const PostCard = () => {
  
  return (
    <li className="w-[350px] rounded-2xl overflow-hidden">
      <div className="relative  w-full h-[200px]">
        <img className="h-full w-full " src="https://res.cloudinary.com/dcbzlljvr/image/upload/v1729922266/cld-sample-5.jpg"/>
        
        <span className="absolute top-2 left-2 bg-white p-1 rounded-2xl text-xs text-[#334155] font-semibold inline-flex items-center  whitespace-nowrap gap-1"><MapPin strokeWidth={2} size={20}/>1.5 km away</span>


        <button className="absolute top-2 right-2 bg-white text-[#334155] rounded-2xl p-1"><Bookmark strokeWidth={2} size={20} /></button>
      </div>
      <div className="p-3 bg-white rounded-b-2xl">
        <p className="text-[#94A3B8] text-xs font-medium">FASHION & AESTHETICS</p>
        <h2 className="text-lg font-bold">Vintage Sportz Shoe</h2>
        <div className="bg-[#FFF7ED] border-[#FFEDD5] border rounded-xl h-[34px] flex items-center mt-2 px-2">
          <span className="text-[#78350F] items-center text-xs font-medium inline-flex whitespace-nowrap gap-1"><ArrowLeftRight size={10}/> Wants: Audio Interface or Studio MAx</span>
        </div>
      </div>
    </li>
  )

}

export default PostCard