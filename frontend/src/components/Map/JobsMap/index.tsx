"use client";

import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { CityTrend } from "@/services/analyticsService";

const cityCoords: Record<string, [number, number]> = {
  Karachi: [24.8607, 67.0011],
  Lahore: [31.5204, 74.3587],
  Islamabad: [33.6844, 73.0479],
  Rawalpindi: [33.5651, 73.0169],
};


export default function JobsMap({ data }: { data: CityTrend[] }) {
  return (
    <div className="rounded-2xl border bg-white dark:bg-gray-900 p-4 shadow-sm">
      <h2 className="text-lg font-semibold mb-4">📍 Jobs Map</h2>

      <MapContainer
        // @ts-ignore
        center={[30.3753, 69.3451]}
        zoom={5}
        className="h-[350px] rounded-xl"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {data.map((city, i) => {
          const coords = cityCoords[city.city];
          if (!coords) return null;

          return (
            <CircleMarker
              key={i}
              center={coords}
              // @ts-ignore
              radius={10 + city.count / 10}
            >
              <Popup>
                {city.city} <br />
                Jobs: {city.count}
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
}