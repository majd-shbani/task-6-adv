



interface UlInterface {
    items:React.ReactNode[]
}


const Ul = ({items } :UlInterface ) => {
    return (
        <>
            {items.map((item , index) => {
                return(
                    <li className={ `font-normal text-xl` } key={index}>{item}</li>
                )
            })}
        </>
    )
}

export default Ul
