import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { useState } from 'react';

export default function SearchBox({updateInfo}){
    let [city , setCity] = useState("");
    let [error,setError]=useState(false);
    const API_URL="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY="babdabb263e6da8d30fbf4f29f80f722";

    let getWeatherInfo=async()=>{
        try{
            let response=  await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
      let jsonResponse=await response.json();
      console.log(jsonResponse);
      let result={
        city:city,
        temp: jsonResponse.main.temp,
        tempMin:jsonResponse.main.temp_min,
        tempMax:jsonResponse.main.temp_max,
        humidity:jsonResponse.main.humidity,
        weather:jsonResponse.weather[0].description
      };
      console.log(result);
      return result;


        }catch(error){
           throw error;
        }
      
    };
    


let handleChange=(evt)=>{
    setCity(evt.target.value);
};


let handleSubmit=async(evt)=>{
    try{
        evt.preventDefault();
    console.log(city);
    setCity("");
    let newinfo=await getWeatherInfo();
    updateInfo(newinfo);
          
    }catch(error){
         setError(true); 
    }
    
};


    return(
        <div className='searchbox'>
            <form onSubmit={handleSubmit}>
                 <TextField id="city" label="City name" variant="outlined" required value={city} onChange={handleChange}/>
                 <br></br>
                 <br></br>
                 <Button variant="contained" type='submit'>Search</Button>
                 {error &&<p>no such place exist</p>}
            </form>
        </div>
    )
}