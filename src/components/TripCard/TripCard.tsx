import type { Trip } from "../../types/trip";
import { ArrowRight } from "lucide-react";
import "./TripCard.css"

interface TripCardProps {
    trip: Trip;
}

function TripCard({ trip }: TripCardProps){
    return(
        <article className="trip-card">
            <div className="trip-card-image">
            <img 
            src={trip.image} 
            alt={`Destino de viagem: ${trip.destination}`}
            loading="lazy" />

            <span className="trip-image-badge">
                {trip.progress === 100 ? "Planejado" : "Sua viagem"}
            </span>
            </div>

            <div className="trip-card-content">
                <span className="trip-country">
                    {trip.country}
                </span>

                <h3>
                    {trip.destination}
                </h3>

                <p className="trip-nights">
                    {trip.nights} noites planejadas
                </p>

                <div className="trip-progress-info">
                    <span>Progresso da viagem</span>
                    <strong>{trip.progress}%</strong>
                </div>

                <div 
                className="trip-progress"
                role="progressbar"
                aria-label={`Planejamento de ${trip.destination}`}
                aria-valuenow={trip.progress}
                aria-valuemin={0}
                aria-valuemax={100}>
                    <div 
                    className="trip-progress-bar" 
                    style={{width: `${Math.min(100, Math.max(0, trip.progress))}%,`}}>
                        <div className="trip-card-footer">
                            <span>
                                {trip.progress === 100
                                ? "Tudo pronto!"
                                : trip.progress === 0
                                 ? "Comece a planejar"
                                 : "Continue de onde parou"}
                            </span>

                            <button 
                            type="button"
                            aria-label={`Continuar planejamento de ${trip.destination}`}
                            onClick={() => console.log("Planejar viagem:", trip.destination)}>
                                <ArrowRight size={18}/>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    )
}

export default TripCard