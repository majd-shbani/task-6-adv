

import Ul from "./Ul"


const Footer = () => {
    return (
        <footer className="flex flex-col-reverse sm:flex-row items-center gap-spacing30 sm:gap-3.5 px-0 sm:px-8 myBP:px-28 py-spacing30  ">
            <li className="list-none text-xl">© 2023</li>
            <ul className="flex flex-col sm:flex-row items-center gap-3.5">
                <Ul items={["Twitter","LinkedIn","Email" , "RSS feed" , "Add to Feedly"]} />
            </ul>
        </footer>
    )
}

export default Footer 