
interface UlInterface {
    items:React.ReactNode[]
}
const PaginationControl = ({items } :UlInterface) => {
    return (
        <>
            {items.map((item , index) => {
                return(
                    <button className={ `font-medium text-sm px-4 py-2.5 rounded-lg ` } key={index}>{item}</button>
                )
            })}
        </>
    )
}

export default PaginationControl
