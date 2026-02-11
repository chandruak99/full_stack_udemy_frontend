import PlaceList from "../components/PlaceList";
import { useParams } from "react-router-dom";
const DUMMYPPLACES=[
    {
        id:'p1',
        title:'Empire State Building',
        description:'One of the most famous sky scrappers in the world',
        imageUrl:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyWUO29V2z-WFLs4n64BqISztpXTbqd68d1g&s',
        address:'20 W 34th St., New York, NY 10001, United States',
        location:
        {
            lat:40.7484405,
            lng:-73.9882393
        },
        creator:'u1'
    },
    {
        id:'p2',
        title:'Empire State Building',
        description:'One of the most famous sky scrappers in the world',
        imageUrl:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyWUO29V2z-WFLs4n64BqISztpXTbqd68d1g&s',
        address:'20 W 34th St., New York, NY 10001, United States',
        location:
        {
            lat:40.7484405,
            lng:-73.9882393
        },
        creator:'u2'
    }
]

const UserPlaces=()=>
{
   const userId=useParams().userId;
   const loadedPlaces=DUMMYPPLACES.filter(place=>place.creator===userId)
   return <PlaceList items={loadedPlaces}/>
}

export default UserPlaces;