import React, { useEffect, useState } from 'react'

const useWeather = (url) => {
    const [weather, setWeather] = useState(null);


    useEffect(() => {
        async function fetchWeather(url){
           const response = await fetch('url');

           const data = await response.json();
           
           setWeather(data);
        }

        fetchWeather(url);

    },[url])

    return weather;


}

export default useWeather