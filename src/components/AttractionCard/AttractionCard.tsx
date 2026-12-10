import { MapPin } from "lucide-react";
import type { Attraction } from "../../data/attractions";
import "./AttractionCard.css"

interface AttractionCardProps{
    attraction: Attraction;
}

function AttractionCard({ attraction }: AttractionCardProps){
    return(
        <article className="attraction-card">
            <div className="attraction-card-image">
                {attraction.image ? (
                    <img src={attraction.image} alt={attraction.name} />
                ) : (
                    <div className="attraction-image-placeholder">
                        <MapPin size={28}/>
                        <span>Imagem em preparação</span>
                    </div>
                )}
            </div>

            <div className="attraction-card-content">
                <h3>{attraction.name}</h3>
                <p>{attraction.description}</p>
                <span className="attraction-destination">
                    <MapPin size={14}/>
                    {attraction.destination}
                </span>
            </div>
        </article>
    )
}

export default AttractionCard;