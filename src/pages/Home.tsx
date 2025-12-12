
import { useDispatch, useSelector } from "react-redux"
import { allBlogsHome, currentPage, nextPage, prevPage, recentBlogsHome, setCurrentPage, totalPages, type BlogsState } from "../redux/slice/slice"
import Card from "../components/Card"
import { IoMdArrowForward } from "react-icons/io"
import { IoArrowBackOutline } from "react-icons/io5"
import PaginationControl from "../components/PaginationControl"



const Home = () => {
    const dispatch = useDispatch()
    const blogs = useSelector(recentBlogsHome)
    const allBlogs = useSelector(allBlogsHome)
    const currentPageNum = useSelector(currentPage)
    const totalPagesNum = useSelector(totalPages)
    const mood : boolean = useSelector((state : {blogs:BlogsState} ) => state.blogs.status)
    
    const handleNext = () => {
        dispatch(nextPage())
    }
    
    const handlePrev = () => {
        dispatch(prevPage())
    }
    
    const handlePageClick = (pageNum: number) => {
        dispatch(setCurrentPage(pageNum))
    }
    return (
        <div>
            <div className="pt-[110px] lg:pt-[150px] myBP:pb-spacing30">
                <h1 className={`border-t border-b ${mood? "border-white" : "border-[#00000057]"}  mx-0 myBP:mx-28 text-center text-[62px]  sm:text-[120px] md:text-[145px] myBP:text-[243.8px] font-bold leading-[100%] tracking-normal`}>THE BLOG</h1>
            </div>
            <div className="px-8 myBP:px-28 pt-spacing30 ">
                <h2 className="font-semibold text-myBP pb-8">Recent blog posts</h2>
                <div className="grid grid-cols-1 myBP:grid-cols-2 myBP:grid-rows-3 myBP:justify-items-center gap-6 sm:gap-8">
                    {blogs.map((blog) => {
                        return(
                            <Card blog={blog} key= {blog.id} show={true} col={true}/>
                        )
                    })}
                </div>
            </div>
            <div className="px-8 myBP:px-28 pt-spacing30 pb-8">
                <h2 className="font-semibold text-myBP pb-8">All blog posts</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 myBP:grid-cols-3 myBP:justify-items-center gap-y-4 sm:gap-y-6 lg:gap-y-12 sm:gap-x-4 lg:gap-x-8">
                    {allBlogs.map((allBlog) => {
                        return(
                            <Card blog={allBlog} key= {allBlog.id} show={true}/>
                        )
                    })}
                </div>
            </div>
            <div className="mx-8 myBP:mx-28 pt-5 border-t border-[#EAECF057] flex flex-col sm:flex-row justify-between items-center">
                <button className="flex items-center gap-2" onClick={handlePrev} disabled={currentPageNum === 1}>
                    <IoArrowBackOutline /> Previous
                </button>
                <div className="flex gap-0.5">
                    {Array.from({ length: totalPagesNum }, (_, i) => i + 1).map(page => (
                        <button  key={page} className={`font-medium text-sm px-4 py-2.5 rounded-lg  ${currentPageNum === page ? 'bg-white text-halfBlack' : ''}`} onClick={() => handlePageClick(page)}>
                            {page}
                        </button>
                    ))}
                    <PaginationControl items={["...","8","9" , "10"]}/>
                </div>
                <button className="flex items-center gap-2" onClick={handleNext} disabled={currentPageNum === totalPagesNum}> 
                    Next <IoMdArrowForward />
                </button>
            </div>
        </div>
    )
}

export default Home
