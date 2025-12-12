
import { useSelector } from "react-redux"
import NewLatters from "../components/NewLatters"
import { newsLetter } from "../redux/slice/slice"
import Card from "../components/Card"



const Newsletter = () => {
    const ThreeItems = useSelector(newsLetter)
    return (
        <div className="px-8 myBP:px-28">
            <div className="pt-spacing92 lg:pt-[152px] myBP:pt-[150px] pb-5 sm-pb-8 myBP:pb-spacing30 "><NewLatters /></div>
            <div className=" pt-spacing30 sm-pt-10 myBP:pt-spacing30 pb-8">
                <h2 className="font-semibold text-myBP pb-8">All blog posts</h2>
                <div className={`grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-2 myBP:grid-cols-3 myBP:grid-rows-1 myBP:justify-items-center gap-8 sm:gap-x-4 sm:gap-y-6 myBP:gap-8`}>
                    {ThreeItems.map((blog) => {
                        return(
                            <div key= {blog.id} className={`nth-3:sm:col-span-2 nth-3:myBP:col-span-1`}>
                            <Card blog={blog}  show={true}/>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default Newsletter
