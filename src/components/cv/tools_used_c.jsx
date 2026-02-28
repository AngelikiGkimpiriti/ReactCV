
export default function Tools({tools_p}){

    
    return(
       
        <div>
             <h4>Tools Used</h4>
    <ul>
        
            
            <h5> Coding Languages</h5>
             <ul>
                {tools_p.languages.map(item=>(<li key={item}>{item}</li>))}
            </ul>
        
        
        
            <h5>Frameworks:</h5>
            <ul>
            {tools_p.frameworks.map(item=>(<li key={item}>{item}</li>))}
            </ul>
            
        
        
             <h5>Databases:</h5>
              <ul>
              {tools_p.databases.map(item=>(<li key={item}>{item}</li>))}
              </ul>
        
        
        
            <h5>Tools:</h5>
             <ul>
            {tools_p.tools.map(item=>(<li key={item}>{item}</li>))}
            </ul>
        
        
     
        <h5>Other:</h5>
         <ul>
        {tools_p.other.map(item=>(<li key={item}>{item}</li>))}
        </ul>
        
        </ul>
    </div>
    )
}

