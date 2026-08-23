import React from "react";
import { MapContainer, TileLayer, Polygon, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";

/**
 * Service-area map. Replaces the Google Maps embed, which can only outline one
 * municipality at a time — this draws a single dashed boundary around the whole
 * area the crew works: Toronto plus Mississauga.
 *
 * The outline is an approximation for illustration, not a survey line. Keep the
 * "approximate" caption whenever this is shown.
 */
const SERVICE_AREA = [
  [43.855, -79.639], // Steeles at the Etobicoke Creek, NW corner of Toronto
  [43.855, -79.16], // Steeles across the top of the city
  [43.79, -79.11], // east edge of Scarborough
  [43.6, -79.17], // down to the lake at the Bluffs
  [43.585, -79.5], // lakeshore west through the city
  [43.545, -79.58], // Humber Bay into Etobicoke's lakeshore
  [43.5, -79.63], // Lakeview / Port Credit
  [43.47, -79.72], // Clarkson, southwest end of Mississauga
  [43.53, -79.83], // west edge, Winston Churchill
  [43.65, -79.81], // Meadowvale
  [43.72, -79.68], // Derry, north Mississauga
  [43.75, -79.62], // back up the Etobicoke Creek line
];

export const ServiceAreaMap = () => (
  <div className="relative">
    <MapContainer
      center={[43.67, -79.48]}
      zoom={10}
      scrollWheelZoom={false}
      style={{ height: "420px", width: "100%" }}
      data-testid="service-area-map"
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
      />
      <Polygon
        positions={SERVICE_AREA}
        pathOptions={{
          color: "#C0392B",
          weight: 3,
          dashArray: "8 8",
          fillColor: "#476932",
          fillOpacity: 0.1,
        }}
      >
        <Tooltip sticky>Blandi Land service area</Tooltip>
      </Polygon>
    </MapContainer>
  </div>
);

export default ServiceAreaMap;
