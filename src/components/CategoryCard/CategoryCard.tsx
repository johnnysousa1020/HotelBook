import type { Category } from "../../types/category";
import "./CategoryCard.css"

interface CategoryCardProps {
    category: Category;
    onClick: () => void;
    selected: boolean;
    hotelCount: number;
}

function CategoryCard({ category, onClick, selected, hotelCount }: CategoryCardProps){
    return(
        <article className={`category-card ${selected ? "selected" : ""}`}>
            <div className="category-icon">
                {category.icon}
            </div>

            <div className="category-content">
                <h3>{category.name}</h3>

                <p>{category.description}</p>

                <span className="category-hotel-count">
                    {hotelCount} {hotelCount === 1 ? "hotel disponível" : "hotéis disponíveis"}
                </span>
            </div>

            <button
            type="button"
            onClick={onClick}
            aria-label={`Filtrar hotéis: ${selected}`}
            aria-pressed={selected}>→</button>
        </article>
    )
}

export default CategoryCard;