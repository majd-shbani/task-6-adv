import { useSelector } from "react-redux"
import type { BlogsState } from "../redux/slice/slice"



const NewLatters = () => {
    const mood : boolean = useSelector((state : {blogs:BlogsState} ) => state.blogs.status)
    return (
        <div className={`flex flex-col items-center gap-3 max-w-3xl mx-auto`}>
            <h3 className="text-primary600 text-center text-base font-semibold">Newlatters</h3>
            <b className="sm:text-center text-5xl font-semibold">Stories and interviews</b>
            <p className={`sm:text-center text-xl font-normal pt-3 px-0 sm:px-8 ${mood? "text-gray200" : "text-gray400" }`} >
                Subscribe to learn about new product features, the latest in technology, solutions, and updates.
            </p>
            <div className="w-[70%] pe-6">
                <form className="pt-7 flex flex-col sm:flex-row justify-between gap-4 w-full">
                    <input type="text" placeholder="Enter your email" className={`font-normal text-base py-3 px-4 rounded-lg placeholder-gray400 max-w-[360px] border border-[#D0D5DD] w-full ${mood? "bg-white" : "" }`} />
                    <input type="submit" value="Subscribe" className="bg-primary600 text-white py-3 px-5 rounded-lg text-base font-medium max-w-min"/>
                </form>
                <p className={`text-sm pt-3 sm:pt-2 ${mood? "text-gray200" : "text-gray400" }`}>We care about your data in our <span className="border-b border-gray400">privacy policy</span></p>
            </div>
        </div>
    )
}

export default NewLatters