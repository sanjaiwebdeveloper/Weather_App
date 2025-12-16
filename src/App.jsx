import { useState } from 'react'
import './App.css';


/*        import images      */
////////////////////////////////////////////////

import search from "./assets/search.png";
// import cloud from "./assets/cloud.png";
// import drizzle from ",/assets/drizzle.png"
import humidity from './assets/humidity.png';
// import rain from "./assets/rain.png";
 import snow from "./assets/rain.png";
 import sun from "./assets/sun.png";
 import wind from "./assets/wind.png";

////////////// create component ////////////////////

const WeatherDetails = ({icon,temp,city,country,lat,log,
  Humidity,Wind
}) => {
 return (
   <>
  <div className="image"><img src={icon} alt="" /></div>
  <div className="temp">{temp}  deg C</div>
  <div className="location" >{city}</div> 
    <div className="country">{country}</div>
    <div className='card'>
      <div>
       <span className="lat">latitude</span>
      <span>{lat}</span>
      </div>
      <div>
       <span className="log">longitude</span>
      <span>{log}</span>
      </div>
      
    </div>

    <div className="data-container">
      <div className="element">
        <img src={humidity} className='icon' />
        <div className="data">
          <div className="humidity-percent">{Humidity} %</div>
          <div className="text">Humidity</div>
        </div>
      </div>
      <div className="element">
        <img src={wind} className='icon' />
        <div className="data">
          <div className="wind-percent">{Wind} Km /h</div>
          <div className="text">Wind Speed</div>
        </div>
      </div>
     
    </div>
    <div className="copyright">
<p>cretaed by <span>Sanjai</span></p>
    </div>
  </>
 );
};

function App() {
  const [icon,setIcon] = useState(snow);
  const [temp ,setTemp] = useState(0);
  const [city,setCity] = useState("chennai");
  const [country,setCountry] = useState("IN");
  const [lat,setLat] = useState(0);
  const [log,setLog] = useState(0);
  const [Humidity,setHumidity] = useState(0);
  const [Wind,setwind] = useState(0);
  
  return (
    <>
    <div className='container'>
    <div className="input-container">
    <input   className='city-input' type="text" placeholder='search city'/>
  <div className="search-icon">
    <img src={search} alt="" />
  </div>
    </div>
    <WeatherDetails icon={icon} 
    temp={temp} city={city} country={country}
    lat={lat} log={log} Humidity={Humidity} Wind={Wind}/>
    </div>
    
    </>
  )
}

export default App
