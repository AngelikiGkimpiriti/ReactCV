 function separate(deet){
    return(
        
        
        <ul>
     
            <h5>{deet.title}</h5>
            <ul>
            {deet.points.map((point)=>{
                return <li>{point}</li>
                })
            }
            </ul>
        

       <li> 
        <p>{deet.desc}</p>
       </li>
       </ul>
       
        )
}

export default function Projects({deets}){
    return(
        <div>
            <h4>Projects</h4>
            {deets.map(separate)}
        </div>
            
           
        
    )
}