import React from "react";
import { MapContainer, TileLayer, GeoJSON, AttributionControl } from "react-leaflet";
import { ExternalLink } from "lucide-react";
import "leaflet/dist/leaflet.css";
import serviceArea from "../data/serviceArea.json";

/**
 * Service-area map, styled to read like the Google embed it replaced: same
 * road-map look, same thin red dashed municipal outline, no fill.
 *
 * A Google embed can only outline one municipality per query, which is why it
 * could never cover Toronto *and* Mississauga. The boundary here is the real
 * thing: the OSM administrative relations for the City of Toronto (324211) and
 * the City of Mississauga (1954127), merged into one ring and simplified to
 * ~2.5 KB. Regenerate from those relation IDs if the outline ever needs to
 * change; don't hand-draw it.
 *
 * attributionControl is off and re-added with prefix={false} on purpose: the
 * default Leaflet prefix carries a flag graphic we don't want on a client site.
 * The tile/data credits stay, because CARTO and OSM require them.
 */
const OUTLINE = {
  color: "#C5221F",
  weight: 2,
  dashArray: "5 6",
  fill: false,
  interactive: false,
};

const BOUNDS = [
  [43.47, -79.82],
  [43.86, -79.11],
];

// Universal link: opens the Maps app on iPhone, iPad and Mac, and Apple's web
// map everywhere else.
const APPLE_MAPS_URL = "https://maps.apple.com/?q=Toronto,+Ontario&ll=43.66,-79.46&z=10";

export const ServiceAreaMap = () => (
  <div className="relative" data-testid="service-area-map">
    <MapContainer
      bounds={BOUNDS}
      boundsOptions={{ padding: [8, 8] }}
      zoomSnap={0}
      scrollWheelZoom={false}
      attributionControl={false}
      style={{ height: "460px", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
      />
      <AttributionControl position="bottomright" prefix={false} />
      <GeoJSON data={serviceArea} style={() => OUTLINE} />
    </MapContainer>

    <a
      href={APPLE_MAPS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="absolute top-4 right-4 z-[1000] inline-flex items-center gap-2 bg-white text-[#242823] font-sub font-semibold text-xs uppercase tracking-widest px-4 py-2.5 border border-[#E2E4DD] shadow-md hover:bg-[#F1F2ED] transition-colors"
      data-testid="open-in-apple-maps"
    >
      Open in Maps <ExternalLink className="w-3.5 h-3.5" />
    </a>
  </div>
);

export default ServiceAreaMap;
