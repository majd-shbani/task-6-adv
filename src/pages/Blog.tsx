
import {  useSelector } from "react-redux"
import NewLatters from "../components/NewLatters"

import Card from "../components/Card"
import { remainingBlogsHome, selectedItemFull } from "../redux/slice/slice"




const Blog = () => {
const selectedItem = useSelector(selectedItemFull)
const remainingBlogs = useSelector(remainingBlogsHome)
    return (
        <div className="pb-10 px-8 myBP:px-28 pt-spacing92 lg:pt-[153px] myBP:pt-[120px] ">
            <div className="flex justify-evenly gap-4 myBP:gap-8">
                <div className="hidden sm:flex flex-col gap-8 max-w-[342px] w-[45%]">
                    {remainingBlogs.map((blog) => {
                        return(
                            <Card blog={blog} key={blog.id} show={true}/>
                        )
                    })}
                </div>
                <div className="max-w-[600px] myBP:max-w-3xl w-[60%]">
                    {selectedItem && (<Card blog={selectedItem} key= {selectedItem.id}/>)}
                    <div className="pb-3 pt-8 sm:py-8 myBP:pt-8 myBP:pb-spacing30 hidden myBP:block"><NewLatters /></div>
                </div>
            </div>
            <div className="pb-3 pt-8 sm:py-8 myBP:pt-8 myBP:pb-spacing30 myBP:hidden"><NewLatters /></div>
        </div>
    )
}

export default Blog
