import Navigation from "./Navigation"
export default function Header(){
    const links=[
        {href:"#felhasznalok", value:"Felhasználók"},
        {href:"#projektek", value: "Projektek"},
        {href: "#statisztikák", value:"Statisztikák"}
    ]
    return(
        <>
        
        <Navigation text={links}/>
        </>
    )
}