import Skillbase from "./SkillBadge";

export default function StudentCard({name, className, age, image, github, skills, active}){
    return(
        <section>
        <h1>{name.toUpperCase()}</h1>
        <img>{image}</img>
        <p>{className}</p>
        <p>{age}</p>
        {github? (<a href="https://github.com/">@{github}</a>): "nincs github felhasználó"}
        <p>{active? "Aktív": "Inaktiv"}</p>
        {skills.map(skill =>(
                    <li key={skill.id}>{skills}</li>
                    
                ))}
        </section>
    )
}