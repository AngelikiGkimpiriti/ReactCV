function separate(lang){
    return <li key={lang}> {lang}</li>

}

export default function Languages({langs}){
    return (
        <section>
            <h5>Languages</h5>
            <ul>
                {langs.map(separate)}
            </ul>
        </section>

    )
}