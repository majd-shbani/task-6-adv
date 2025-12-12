import { Outlet } from "react-router-dom"
import Footer from "../components/Footer"
import NavBar from "../components/NavBAr"
import { useSelector } from "react-redux"
import type { BlogsState } from "../redux/slice/slice"




const Root = () => {
    const mood : boolean = useSelector((state : {blogs:BlogsState} ) => state.blogs.status)
    return (
        <div className={`font-inter  ${mood? "bg-myDark text-white" : " text-halfBlack "}`}>
            <NavBar />
            <Outlet/>
            <Footer/>
        </div>
    )
}

export default Root
