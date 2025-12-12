import {  NavLink, useLocation } from "react-router-dom"
import { HiOutlineMoon } from "react-icons/hi"
import { PiSunDimBold } from "react-icons/pi"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { editStatus, type BlogsState } from "../redux/slice/slice"
import { RxHamburgerMenu } from "react-icons/rx"



const NavBar = () => {
    const mood : boolean = useSelector((state : {blogs:BlogsState} ) => state.blogs.status)
    const [status, setStatus] = useState(() => {
        const saved = localStorage.getItem("status");
        return saved ? JSON.parse(saved) : false;
    })
    const dispatch = useDispatch()
    const location = useLocation()
    
    const editStatusHandle = () => {
        setStatus(!status)
    }
    
    useEffect(() => {
        localStorage.setItem("status", JSON.stringify(status));
        dispatch(editStatus(status));
    }, [status, dispatch])
    
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }, [location])
    return (
        <nav className={`fixed top-0 w-full flex items-center justify-between px-8 myBP:px-28 py-spacing30 ${mood? "bg-myDark" : "bg-white"} `}>
            <h2 className="text-lg lg:text-xl font-semibold">Your Name</h2>
            <ul className="hidden sm:flex  gap-3.5">
                <NavLink to={"/"} className={ ({isActive}) => isActive? "underline" : ""} ><li className={ `font-normal p-2 text-lg` }>Blog</li></NavLink>
                <NavLink to={"/"}><li className={ `font-normal p-2 text-lg}` }>Projects</li></NavLink>
                <NavLink to={"/"}><li className={ `font-normal p-2 text-lg}`  }>About</li></NavLink>
                <NavLink to={"/newsletter"} className={({isActive}) => isActive? "underline" : ""}><li className={ `font-normal p-2 text-lg} ` }>Newsletter</li></NavLink>
                <div className={`flex items-center gap-4 py-2 px-4 rounded-[29px] ${mood? "bg-white" : "bg-white myBP:bg-myDark"}`}>
                    <PiSunDimBold className={`w-5 h-5 cursor-pointer rounded-full bg-myDark ${mood? " text-myDark" : " myBP:text-white"} `} onClick={() => editStatusHandle()}/> 
                    <HiOutlineMoon className={`w-5 h-5 cursor-pointer rounded-full bg-white ${mood? "text-myDark " : "text-myDark  myBP:text-white"}`} onClick={() => editStatusHandle()} /> 
                </div>
            </ul>
            <NavLink to='/MenuMain' className="block sm:hidden">
                <RxHamburgerMenu className={`w-8 h-8 ${mood? "text-white" : "text-halfBlack"}`} />
            </NavLink>
        </nav>
    )
}

export default NavBar

/* <RiArrowRightUpLine /> :arrow
<HiOutlineMoon />  :moon 
<PiSunDimBold /> :sun
<AiOutlineClose /> :X  */