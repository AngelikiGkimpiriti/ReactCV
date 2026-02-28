function separate(set){
    return <li key={set}>{set}</li>

}

export default function Datasets({dsets}){
    return(
        <section>
            <h5>Datasets</h5>
            <ul>
                {dsets.map(separate)}
            </ul>
        </section>
    )
}