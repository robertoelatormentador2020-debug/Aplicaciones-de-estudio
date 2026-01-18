
import React from 'react';
import { RayInfo } from './types';

export const SEVEN_RAYS: RayInfo[] = [
  { number: 1, name: "Will or Power", color: "#EF4444", description: "The Ray of divine purpose and dynamic will." },
  { number: 2, name: "Love-Wisdom", color: "#3B82F6", description: "The Ray of understanding and inclusive love." },
  { number: 3, name: "Active Intelligence", color: "#F59E0B", description: "The Ray of creative planning and abstract thought." },
  { number: 4, name: "Harmony through Conflict", color: "#FACC15", description: "The Ray of art, beauty, and equilibrium." },
  { number: 5, name: "Concrete Science", color: "#F472B6", description: "The Ray of knowledge, research, and analysis." },
  { number: 6, name: "Idealism and Devotion", color: "#A78BFA", description: "The Ray of faith, sacrifice, and focus." },
  { number: 7, name: "Ceremonial Order", color: "#8B5CF6", description: "The Ray of ritual, manifestation, and synthesis." }
];

export const ZODIAC_SIGNS = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

export const PLANET_SYMBOLS: Record<string, string> = {
  Sun: "☉", Moon: "☽", Mercury: "☿", Venus: "♀", Mars: "♂",
  Jupiter: "♃", Saturn: "♄", Uranus: "♅", Neptune: "♆", Pluto: "♇",
  Earth: "♁", Chiron: "⚷", Node: "☊"
};
