import {  NavLink } from "react-router-dom"
import { PiSunDimBold } from "react-icons/pi"
import { HiOutlineMoon } from "react-icons/hi"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { editStatus, type BlogsState } from "../redux/slice/slice"
import { AiOutlineClose } from "react-icons/ai"


const MenuMain = () => {
    const mood : boolean = useSelector((state : {blogs:BlogsState} ) => state.blogs.status)
    const [status, setStatus] = useState(() => {
        const saved = localStorage.getItem("status");
        return saved ? JSON.parse(saved) : false;
    })
    const dispatch = useDispatch()
    const editStatusHandle = () => {
        setStatus(!status)
    }
    useEffect(() => {
        localStorage.setItem("status", JSON.stringify(status));
        dispatch(editStatus(status));
    }, [status, dispatch])
    return (
        <div className={` font-inter h-screen relative flex flex-col items-center justify-center  ${mood? "bg-myDark text-white" : " text-halfBlack"}`}>
            <h2 className="text-center text-lg lg:text-xl font-semibold pb-[54px]">Your Name</h2>
            <ul className="flex flex-col text-center gap-5">
                <NavLink to={"/"}><li className={ `font-normal p-2 text-lg}` }>Blog</li></NavLink>
                <NavLink to={"/"}><li className={ `font-normal p-2 text-lg}` }>Projects</li></NavLink>
                <NavLink to={"/"}><li className={ `font-normal p-2 text-lg}` }>About</li></NavLink>
                <NavLink to={"/newsletter"}><li className={ `font-normal p-2 text-lg}` }>Newsletter</li></NavLink>
                <div className={`flex items-center justify-between gap-4 py-2 px-4 rounded-[29px] ${mood? "bg-white" : "bg-myDark"}`}>
                    <PiSunDimBold className={`w-5 h-5 cursor-pointer rounded-full bg-myDark ${mood? "text-myDark" : " text-white"}`} onClick={() => editStatusHandle()}/> 
                    <HiOutlineMoon className={`w-5 h-5 cursor-pointer rounded-full bg-white ${mood? "text-myDark " : "  text-white"}`} onClick={() => editStatusHandle()}/> 
                </div>
            </ul>
            <NavLink className="absolute bottom-5 right-1/2 translate-x-1/2" to='/'>
                <AiOutlineClose className={`w-8 h-8 ${mood? "text-white" : "text-halfBlack"}`} /> 
            </NavLink>
        </div>
    )
}

export default MenuMain
