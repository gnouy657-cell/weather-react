import React from "react";
import axios from "axios";

export default function Weather() {
    const [weatherData, setWeatherData] = React.useState(null);

    React.useEffect(() => {
        axios.get('/weather', {
            params: {
                q: 'London',
                appid: 'YOUR_API_KEY'
            }
        })
        .then(response => {
            setWeatherData(response.data);
        })
        .catch(error => {
            console.error('Error fetching weather data:', error);
        });
    }, []);

    if (!weatherData) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h2>Weather Information</h2>
            <p>Current temperature: 75°F</p>
            <p>Conditions: Sunny</p>
        </div>
    );
}