import { RiArrowRightUpLine } from "react-icons/ri"
import {  showItem, type Blogs, type BlogsState } from "../redux/slice/slice"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"

interface blogProps {
    blog : Blogs
    show? : boolean
    col?:boolean
}

const Card = ({blog , show , col} : blogProps  ) => {
    const mood : boolean = useSelector((state : {blogs:BlogsState} ) => state.blogs.status)
    const dispatch = useDispatch()
    const showblog = (id : number) => {
        dispatch(showItem(id))
    }
    return (
        <div className={`${blog.cssflex} flex flex-col ${blog.cssGrid} ${col? "nth-2:sm:flex-row nth-3:sm:flex-row nth-4:myBP:flex-row nth-4:pt-spacing30" : ""} `}>
            <img src={blog.imgSrc} alt={blog.imgAlt} className="max-h-[228px] myBP:max-w-[592px]"/>
            <div className={`${blog.textMAxWidth} flex flex-col gap-3 h-full justify-between`}>
                <span className={`font-semibold text-sm  text-myslateGray `}>{blog.detailes}</span>
                <div className="flex items-center justify-between">
                    <h3 className={`font-semibold text-myBP`}>{blog.head}</h3> 
                    {show &&<Link to="blog">
                    <RiArrowRightUpLine onClick={() => showblog(blog.id)} className={`cursor-pointer ${mood? "text-white" : "text-halfBlack"}`} />
                    </Link>}
                </div>
                
                <div className={`flex flex-col gap-3 `}>
                    {blog.Benefits ? (<div className="flex flex-col gap-3"> 
                    <p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" } `}>{blog.text}</p>
                    <p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" }`}>{blog.description2}</p>
                    <b className={`text-lg font-bold text-center myBP:max-w-spacing567 ${mood? "text-gray200" : "text-gray400" }`}>{blog.title1}</b>
                    <img src={blog.image1} alt="explain" />
                    <p className={`text-base font-normal text-center myBP:max-w-spacing567 ${mood? "text-gray200" : "text-gray400" }`}>{blog.description3}</p>
                    <p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" }`}>{blog.description4}</p>
                    <p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" }`}>{blog.description5}</p>
                    <p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" }`}>{blog.description6}</p>
                    <p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" }`}>{blog.description7}</p>
                    <b className={`text-lg font-bold ${mood? "text-gray200" : "text-gray400" }`}>{blog.title1}</b>
                    <p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" }`}>{blog.description8}</p>
                    <p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" }`}>{blog.description9}</p>
                    <p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" }`}>{blog.description10}</p>
                    <img src={blog.image2} alt="explain" />
                    <p className={`text-base font-normal text-center myBP:max-w-spacing567 ${mood? "text-gray200" : "text-gray400" }`}>{blog.description11}</p>
                    <b className={`text-lg font-bold ${mood? "text-gray200" : "text-gray400" }`}>{blog.Examples}</b>
                    <b className={`text-lg font-bold ${mood? "text-gray200" : "text-gray400" }`}>{blog.Example1}</b>
                    <p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" }`}>{blog.description12}</p>
                    <img src={blog.image3} alt="explain" />
                    <p className={`text-base font-normal text-center myBP:max-w-spacing567 ${mood? "text-gray200" : "text-gray400" }`}>{blog.description13}</p>

                    <b className={`text-lg font-bold ${mood? "text-gray200" : "text-gray400" }`}>{blog.Example2}</b>
                    <p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" }`}>{blog.description14}</p>
                    <img src={blog.image4} alt="explain" />
                    <p className={`text-base font-normal text-center myBP:max-w-spacing567 ${mood? "text-gray200" : "text-gray400" }`}>{blog.description15}</p>

                    <b className={`text-lg font-bold ${mood? "text-gray200" : "text-gray400" }`}>{blog.Example3}</b>
                    <p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" }`}>{blog.description16}</p>
                    <img src={blog.image5} alt="explain" />
                    <p className={`text-base font-normal text-center myBP:max-w-spacing567 ${mood? "text-gray200" : "text-gray400" }`}>{blog.description17}</p>

                    <b className={`text-lg font-bold ${mood? "text-gray200" : "text-gray400" }`}>{blog.Example4}</b>
                    <p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" }`}>{blog.description18}</p>
                    <img src={blog.image6} alt="explain" />
                    <p className={`text-base font-normal text-center myBP:max-w-spacing567 ${mood? "text-gray200" : "text-gray400" }`}>{blog.description19}</p>

                    <b className={`text-lg font-bold ${mood? "text-gray200" : "text-gray400" }`}>{blog.Benefits}</b>
                    <p className={`text-base font-normal  ${mood? "text-gray200" : "text-gray400" }`}>{blog.description20}</p>
                    <ul>
                        <li>{blog.li1}</li>
                        <li>{blog.li2}</li>
                        <li>{blog.li3}</li>
                    </ul>

                    <img src={blog.image7} alt="explain" />
                    <p className={`text-base font-normal text-center myBP:max-w-spacing567 ${mood? "text-gray200" : "text-gray400" }`}>{blog.description21}</p>
                    <p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" }`}>{blog.description22}</p>
                    <b className={`text-lg font-bold ${mood? "text-gray200" : "text-gray400" }`}>{blog.head1}</b>
                    <p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" }`}>{blog.description23}</p>
                    <p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" }`}>{blog.description24}</p>
                    <p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" }`}>{blog.description25}</p>

                    <img src={blog.image8} alt="explain" />
                    <p className={`text-base font-normal text-center myBP:max-w-spacing567 ${mood? "text-gray200" : "text-gray400" }`}>{blog.description26}</p>

                    <img src={blog.image9} alt="explain"/>
                    <p className={`text-base font-normal text-center myBP:max-w-spacing567 ${mood? "text-gray200" : "text-gray400" }`}>{blog.description27}</p>
                    <p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" }`}>{blog.description28}</p>
                    <b className={`text-lg font-bold ${mood? "text-gray200" : "text-gray400" }`}>{blog.head2}</b>
                    <p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" }`}>{blog.description29}</p>
                    </div>) : (<p className={`text-base font-normal ${mood? "text-gray200" : "text-gray400" } `}>{blog.text}</p>)} 
                </div>
                <div className={`flex pt-3 gap-1 sm:gap-2 `}>
                    <button className={`text-xs sm:text-sm font-medium px-1.5 sm:px-2.5 py-0.5 rounded-2xl ${blog.btn1Color}`}>{blog.btn1}</button>
                    <button className= {`text-xs sm:text-sm font-medium px-1.5 sm:px-2.5 py-0.5 rounded-2xl ${blog.btn2Color} `}>{blog.btn2}</button>
                    {blog.btn3 && <button className={`text-xs sm:text-sm font-medium px-1.5 sm:px-2.5 py-0.5 rounded-2xl ${blog.btn3Color} `}>{blog.btn3}</button>}
                </div>
            </div>
        </div>
    )
}

export default Card


