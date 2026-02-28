function separate(edu1){
    return <li key={edu1}>{edu1}</li>
}

export default function Education({edu}){
    return(
        <div>
            <h5>Education</h5>
        <ul>
            
           {edu.map(separate)}
        </ul>
        </div>
    )
}