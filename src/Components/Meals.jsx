// import { useState, useEffect } from "react";
import MealItem from "./MealItem";
import useHttp from "../hooks/useHttp.js";

const requestConfig = {};

export default function Meals(){

    //without using custom hook : useHttp hook
    // const [loadedMeals, setLoadedMeals] = useState([]);

    // useEffect(()=> {
    //     async function fetchMeals(){
    //         const response = await fetch('http://localhost:3000/meals');

    //         if(!response.ok){
    //             // ...
    //         }
    //         const meal = await response.json();
    //         setLoadedMeals(meal);
    //     }

    //     fetchMeals();
    // },[])

    //using useHttp custom hook
    

    const {
        data:loadedMeals,
        isLoading,
        error
    } = useHttp('http://localhost:3000/meals', requestConfig, []);

    if( isLoading){
        return <p className="center">Fetching Meals...</p>
    }

    if(error){
        return <Error title="Failed to fetch Meals" message={error}/>
    }

    
    return(
        <ul id="meals">
            {loadedMeals.map((meal) => (
                <MealItem key={meal.id} meal={meal}/>
            ))}
        </ul>
    )
}