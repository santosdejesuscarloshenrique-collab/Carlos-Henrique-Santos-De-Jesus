
export interface NewsItem {
  id: string;
  title: string;
  category: string;
  timestamp: string;
  url: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface WeatherData {
  city: string;
  temp: number;
  condition: string;
}
