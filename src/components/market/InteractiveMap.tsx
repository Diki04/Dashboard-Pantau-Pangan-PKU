import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Market } from './marketData';
import { getStatusColor } from './marketData';

interface InteractiveMapProps {
  markets: Market[];
  onMarketSelect?: (market: Market) => void;
  selectedMarketId?: string;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({ markets, onMarketSelect, selectedMarketId }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [key: string]: L.Marker }>({});

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Initialize map centered on Pekanbaru
    const map = L.map(mapRef.current).setView([0.5405, 101.4366], 13);

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    mapInstanceRef.current = map;

    // Add markers for each market
    markets.forEach((market) => {
      const markerColor = getStatusColor(market.commodities[0]?.status || 'Medium');

      // Create custom icon with SVG
      const markerHtml = `
        <div style="
          background-color: white;
          border: 3px solid ${markerColor};
          border-radius: 20px;
          padding: 6px 12px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          font-weight: bold;
          font-size: 12px;
          color: ${markerColor};
          white-space: nowrap;
        ">
          ${market.name}
        </div>
      `;

      const customIcon = L.divIcon({
        html: markerHtml,
        iconSize: [130, 40],
        iconAnchor: [65, 40],
        popupAnchor: [0, -40],
        className: 'market-marker',
      });

      const marker = L.marker([market.lat, market.lng], { icon: customIcon }).addTo(map);

      // Create popup content
      const popupContent = `
        <div style="min-width: 250px;">
          <h4 style="margin: 0 0 8px; font-weight: bold; color: #1f2937;">${market.name}</h4>
          <p style="margin: 0 0 8px; font-size: 12px; color: #6b7280;">${market.address}</p>
          <div style="border-top: 1px solid #e5e7eb; padding-top: 8px;">
            <p style="margin: 0 0 6px; font-size: 11px; font-weight: bold; color: #9ca3af; text-transform: uppercase;">Commodities:</p>
            ${market.commodities
              .map(
                (c) =>
                  `<div style="font-size: 12px; color: #374151; margin-bottom: 4px;">
                  <strong>${c.name}</strong><br/>
                  Volume: ${c.volume} ${c.unit} | Status: ${c.status}
                </div>`
              )
              .join('')}
          </div>
        </div>
      `;

      marker.bindPopup(popupContent);

      marker.on('click', () => {
        if (onMarketSelect) {
          onMarketSelect(market);
        }
      });

      markersRef.current[market.id] = marker;
    });

    return () => {
      // Cleanup on unmount
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [markets, onMarketSelect]);

  // Highlight selected market
  useEffect(() => {
    Object.entries(markersRef.current).forEach(([id, marker]) => {
      const isSelected = id === selectedMarketId;
      marker.setOpacity(isSelected ? 1 : 0.7);
      if (isSelected) {
        marker.openPopup();
      }
    });
  }, [selectedMarketId]);

  return <div ref={mapRef} style={{ width: '100%', height: '100%', borderRadius: '1rem' }} />;
};
