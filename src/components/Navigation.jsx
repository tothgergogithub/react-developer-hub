export default function Navigation({links}){
    return(
        <>
        <nav>
            <ul>
                {links.map(link =>(
                    <li key={link.id}>{link.label}</li>
                    
                ))}
            </ul>
        </nav>
        </>
    )
}