function separate(exp){
    return <li key={exp}>{exp}</li>

}

export default function Experience({exper}){
    return(
    
        <div>
        <h5>Experience</h5>
        <ul>
            
            {exper.map(separate)}
        </ul>
    
        </div>
    )
}