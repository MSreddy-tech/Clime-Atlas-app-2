import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Moon,
  Snowflake,
  Sun,
} from 'lucide-react';
import type { WeatherIconType } from '../utils/weather';

interface WeatherIconProps {
  icon: WeatherIconType;
  className?: string;
}

export function WeatherIcon({ icon, className = 'w-6 h-6' }: WeatherIconProps) {
  switch (icon) {
    case 'sun':
      return <Sun className={`${className} text-amber-400`} aria-hidden="true" />;
    case 'moon':
      return <Moon className={`${className} text-indigo-300`} aria-hidden="true" />;
    case 'partly-cloudy':
      return <CloudSun className={`${className} text-amber-300`} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={`${className} text-slate-300`} aria-hidden="true" />;
    case 'fog':
      return <CloudFog className={`${className} text-slate-300`} aria-hidden="true" />;
    case 'drizzle':
      return <CloudDrizzle className={`${className} text-sky-400`} aria-hidden="true" />;
    case 'rain':
      return <CloudRain className={`${className} text-sky-400`} aria-hidden="true" />;
    case 'snow':
      return <Snowflake className={`${className} text-cyan-300`} aria-hidden="true" />;
    case 'thunder':
      return <CloudLightning className={`${className} text-amber-300`} aria-hidden="true" />;
  }
}
