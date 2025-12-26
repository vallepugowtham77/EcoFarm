import React, { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, MapPin, Droplets } from 'lucide-react';
import { WeatherData, WeatherForecast, WeatherAlert } from '../types';

const WeatherWidget: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState('Delhi, India');
  const [forecast, setForecast] = useState<WeatherForecast[]>([]);
  const [alerts, setAlerts] = useState<WeatherAlert[]>([]);

  // Mock weather data - In production, integrate with OpenWeatherMap API
  const fetchWeatherData = async (city: string) => {
    setLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock weather data
    const mockWeatherData: WeatherData = {
      temperature: Math.floor(Math.random() * 15) + 20, // 20-35°C
      humidity: Math.floor(Math.random() * 30) + 60, // 60-90%
      description: ['Clear Sky', 'Partly Cloudy', 'Light Rain', 'Sunny'][Math.floor(Math.random() * 4)],
      location: city,
      icon: 'sunny',
      windSpeed: Math.floor(Math.random() * 20) + 5, // 5-25 km/h
      rainfall: Math.floor(Math.random() * 10), // 0-10 mm
      uvIndex: Math.floor(Math.random() * 8) + 1, // 1-8
      visibility: Math.floor(Math.random() * 5) + 5 // 5-10 km
    };
    
    // Mock 7-day forecast
    const mockForecast: WeatherForecast[] = Array.from({ length: 7 }, (_, i) => ({
      date: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      temperature: {
        min: Math.floor(Math.random() * 10) + 18,
        max: Math.floor(Math.random() * 10) + 28
      },
      humidity: Math.floor(Math.random() * 30) + 60,
      rainfall: Math.floor(Math.random() * 15),
      windSpeed: Math.floor(Math.random() * 20) + 5,
      description: ['Clear', 'Cloudy', 'Rainy', 'Sunny'][Math.floor(Math.random() * 4)],
      icon: 'sunny'
    }));

    // Mock weather alerts
    const mockAlerts: WeatherAlert[] = [];
    if (Math.random() > 0.7) {
      mockAlerts.push({
        id: 'alert-1',
        type: 'warning',
        title: 'Heavy Rain Expected',
        description: 'Heavy rainfall expected in the next 24-48 hours. Take necessary precautions for crops.',
        severity: 'medium',
        validUntil: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
        recommendations: [
          'Ensure proper drainage in fields',
          'Harvest mature crops if possible',
          'Protect seedlings with covers'
        ]
      });
    }

    setWeather(mockWeatherData);
    setForecast(mockForecast);
    setAlerts(mockAlerts);
    setLoading(false);
  };

  useEffect(() => {
    fetchWeatherData(location);
  }, [location]);

  const getWeatherIcon = (description: string) => {
    if (description.toLowerCase().includes('rain')) {
      return <CloudRain className="h-8 w-8 text-blue-500" />;
    } else if (description.toLowerCase().includes('cloud')) {
      return <Cloud className="h-8 w-8 text-gray-500" />;
    } else {
      return <Sun className="h-8 w-8 text-yellow-500" />;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
        <h3 className="text-xl font-semibold text-gray-800 mb-2 md:mb-0">Weather Information</h3>
        <div className="flex items-center space-x-2">
          <MapPin className="h-4 w-4 text-gray-500" />
          <select 
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="text-sm text-gray-600 bg-transparent border-none focus:outline-none cursor-pointer"
          >
            <option value="Delhi, India">Delhi, India</option>
            <option value="Mumbai, India">Mumbai, India</option>
            <option value="Bangalore, India">Bangalore, India</option>
            <option value="Chennai, India">Chennai, India</option>
            <option value="Kolkata, India">Kolkata, India</option>
            <option value="Hyderabad, India">Hyderabad, India</option>
            <option value="Vijayawada, India">Vijayawada, India</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
          <span className="ml-2 text-gray-600">Loading weather data...</span>
        </div>
      ) : weather ? (
        <div className="space-y-6">
          {/* Current Weather */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex items-center space-x-3">
              {getWeatherIcon(weather.description)}
              <div>
                <p className="text-2xl font-bold text-gray-800">{weather.temperature}°C</p>
                <p className="text-sm text-gray-600">{weather.description}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Droplets className="h-6 w-6 text-blue-500" />
              <div>
                <p className="text-lg font-semibold text-gray-800">Humidity</p>
                <p className="text-sm text-gray-600">{weather.humidity}%</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <CloudRain className="h-6 w-6 text-gray-500" />
              <div>
                <p className="text-lg font-semibold text-gray-800">Rainfall</p>
                <p className="text-sm text-gray-600">{weather.rainfall || 0} mm</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Sun className="h-6 w-6 text-yellow-500" />
              <div>
                <p className="text-lg font-semibold text-gray-800">Wind Speed</p>
                <p className="text-sm text-gray-600">{weather.windSpeed || 0} km/h</p>
              </div>
            </div>
          </div>

          {/* Weather Alerts */}
          {alerts.length > 0 && (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
              <h4 className="text-lg font-semibold text-yellow-800 mb-2">Weather Alerts</h4>
              {alerts.map(alert => (
                <div key={alert.id} className="mb-3 last:mb-0">
                  <p className="font-medium text-yellow-800">{alert.title}</p>
                  <p className="text-sm text-yellow-700 mb-2">{alert.description}</p>
                  <div className="text-xs text-yellow-600">
                    <strong>Recommendations:</strong>
                  <ul className="list-disc list-inside mt-1">
                      {alert.recommendations.map((rec: string, idx: number) => (
                        <li key={idx}>{rec}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 7-Day Forecast */}
          <div>
            <h4 className="text-lg font-semibold text-gray-800 mb-3">7-Day Forecast</h4>
            <div className="grid grid-cols-2 md:grid-cols-7 gap-3">
              {forecast.map((day, index) => (
                <div key={day.date} className="bg-gray-50 rounded-lg p-3 text-center">
                  <p className="text-xs font-medium text-gray-600 mb-1">
                    {index === 0 ? 'Today' : new Date(day.date).toLocaleDateString('en', { weekday: 'short' })}
                  </p>
                  {getWeatherIcon(day.description)}
                  <p className="text-sm font-bold text-gray-800 mt-1">
                    {day.temperature.max}°/{day.temperature.min}°
                  </p>
                  <p className="text-xs text-gray-600">{day.rainfall}mm</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-gray-600">
          Unable to load weather data. Please try again later.
        </div>
      )}

      <div className="mt-6 p-4 bg-green-50 rounded-lg">
        <p className="text-sm text-green-800">
          <strong>Farming Tip:</strong> Current weather conditions are 
          {weather?.temperature && weather.temperature > 30 ? ' quite warm. Ensure adequate irrigation for your crops and consider shade protection.' : 
           weather?.temperature && weather.temperature < 15 ? ' cool. Protect sensitive crops from cold and consider greenhouse cultivation.' :
           ' moderate. Great conditions for most agricultural activities.'}
          {weather?.rainfall && weather.rainfall > 5 ? ' Heavy rainfall expected - ensure proper drainage and harvest ready crops.' : ''}
        </p>
      </div>
    </div>
  );
};

export default WeatherWidget;