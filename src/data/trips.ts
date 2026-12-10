import type { Trip } from "../types/trip"

import chicagoImage from "../assets/trips/chicago.jpg"
import lasVegasImage from "../assets/trips/las-vegas.jpg"
import losAngelesImage from "../assets/trips/los-angeles.jpg"
import miamiImage from "../assets/trips/miami.jpg"
import newYorkImage from "../assets/trips/new-york.jpg"
import orlandoImage from "../assets/trips/orlando.jpg"
import sanFranciscoImage from "../assets/trips/san-francisco.jpg"
import washingtonDcImage from "../assets/trips/washington-dc.jpg"
import dallasimagem from "../assets/trips/dallas.jpg"

export const trips: Trip[] = [
    {
        id: 1,
        destination: "New York",
        country: "Estados Unidos",
        nights: 7,
        progress: 65,
        image: newYorkImage,
    },
    {
        id: 2,
        destination: "Miami",
        country: "Estados Unidos",
        nights: 5,
        progress: 40,
        image: miamiImage,
    },
    {
        id: 3,
        destination: "Orlando",
        country: "Estados Unidos",
        nights: 6,
        progress: 25,
        image: orlandoImage,
    },
    {
        id: 4,
        destination: "Los Angeles",
        country: "Estados Unidos",
        nights: 6,
        progress: 0,
        image: losAngelesImage,
    },
    {
        id: 5,
        destination: "Chicago",
        country: "Estados Unidos",
        nights: 4,
        progress: 0,
        image: chicagoImage,
    },
    {
        id: 6,
        destination: "Las Vegas",
        country: "Estados Unidos",
        nights: 4,
        progress: 0,
        image: lasVegasImage,
    },
    {
        id: 7,
        destination: "San Francisco",
        country: "Estados Unidos",
        nights: 5,
        progress: 0,
        image: sanFranciscoImage,
    },
    {
        id: 8,
        destination: "Washington, D.C.",
        country: "Estados Unidos",
        nights: 3,
        progress: 0,
        image: washingtonDcImage,
    },
    {
        id: 9,
        destination: "Dallas",
        country: "Estados Unidos",
        nights: 5,
        progress: 0,
        image: dallasimagem,
    },
]