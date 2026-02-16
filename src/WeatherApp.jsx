import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp(){
    const [weatherInfo, setweatherInfo]=useState({
        city:"Delhi",
        humidity: 72,
        temp: 14.05,
        tempMax: 14.05,
        tempMin: 14.05,
        weather: "haze"
    });

    let updateInfo=(newinfo)=>{
        setweatherInfo(newinfo);
    }
    return(
        <div>
            <h2>Weather App by Me</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}