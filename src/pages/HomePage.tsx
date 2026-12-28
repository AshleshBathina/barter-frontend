import {useEffect} from "react"
import {Search, CornerDownRight} from "lucide-react"
import PostCard from "../components/PostCard"
import postService from "../services/postService"

const HomePage = () => {


  return (
    <div className="h-full w-full bg-[#faf9f6] pt-15">
      <div className="h-full max-w-7xl px-8 mx-auto">
        <div className="w-full flex flex-col items-center mt-5">
          <h1 className="text-[20px] font-bold text-[#0F172A]">Explore Barters</h1>
          <p className="text-[#64748B] text-[14px]">Exchange items and skills directly with peers</p>
          <div className="flex items-center h-10 w-[672px] mt-2 bg-white rounded-2xl border border-[#E2E8F0]">
            <span className="text-[#94A3B8] p-2"><Search size={20}/></span>
            <input className="h-full w-full placeholder:text-[#94A3B8] text-[14px] outline-none" placeholder="Search for items..." />
            <div className="h-full px-2 flex justify-center items-center">
              <button className="bg-[#E2E8F0] p-1 flex items-center font-bold rounded-sm text-[10px] text-[#334155] gap-1"><CornerDownRight className="font-bold" size={12} strokeWidth={3}/>ENTER</button>
            </div>
          </div>
        </div>

        <ul className="mt-20 list-none w-full mx-auto">
          <PostCard/>
        </ul>
      </div>
    </div>
  )
}

export default HomePage;