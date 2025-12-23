// src/app/api/events/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  const events = [
    {
      id: '1',
      title: 'City Rooftop: Sunset Yoga Party',
      location: 'Jing\'an · Terrace Space',
      date: 'Sat 17:00',
      price: '129',
      category: 'Sports',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
      hot: true,
    },
    {
      id: '2',
      title: 'Retro Revival: Vintage Flea Market',
      location: 'Xuhui · West Bund Art District',
      date: 'Dec 28',
      price: 'Free',
      category: 'Market',
      image: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?w=800&q=80',
      hot: false,
    },
    {
      id: '3',
      title: 'Digital Nomad Meetup: Code & Coffee',
      location: 'Changning · Co-working Space',
      date: 'Jan 05',
      price: '49',
      category: 'Networking',
      image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80',
      hot: false,
    },
  ];

  return NextResponse.json(events);
}