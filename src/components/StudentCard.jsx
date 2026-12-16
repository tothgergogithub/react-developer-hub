import Skillbase from "./SkillBadge";

export default function StudentCard({name, className, age, image, github, skills, active}){
    return(
        <section>
        <h1>{name}</h1>
        <img>{image}</img>
        <p>{className}</p>
        <p>{age}</p>
        <p>@{github}</p>
        {skills.map(skill =>(
                    <li key={skill.id}>{skills}</li>
                    
                ))}
        </section>
    )
}