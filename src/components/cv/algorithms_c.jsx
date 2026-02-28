function separate(algo){
    return <li key={algo.title}>{algo.title}</li>
}

function Algorithms({algos}){
    return(
        <section>
            <h5>Algorithms</h5>
            <ul>
            {algos.map(separate)}
            </ul>
        </section>

    )
}