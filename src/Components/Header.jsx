import "./Header.css"
import { ReactComponent as SearchIcon } from "./icons/search.svg"

function Header() {
    const categories = [
        "All",
        "Chair",
        "Table",
        "Bed",
        "Sofa",
        "Wardrobe",
        "Almirah",
        "Dimple",
        "Rack",
        "Stand",
    ];

    return (
        <header className="header">
            <div className="title">
                <h1>Our Furniture</h1>
                <p>It is a long established fact that a reader will be distracted by the service.
                </p>
            </div>
            <div className="tabs">
                <input className="search" type="search" placeholder="Search a furniture" />
                <button className="search-btn">
                    <SearchIcon />
                </button>
                <ul className="categories">
                    {categories.map(category => (
                        <li key={category}>{category}</li>
                    ))}
                </ul>
            </div>
        </header>
    )
}

export default Header