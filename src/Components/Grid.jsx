import "./Grid.css"
import data from '../../data.json'
import Card from './Card.jsx'

function Grid() {
    return (
        <section className="grid">
            {data.map((item) => (
                <Card key={item.id} card={item} />
            ))}
        </section>
    )
}

export default Grid