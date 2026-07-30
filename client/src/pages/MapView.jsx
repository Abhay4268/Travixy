import React from "react";
import { MapPin } from "lucide-react";

const MapView = () => {
  return (
    <div className="w-full h-[400px] rounded-xl border border-gray-300 bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <MapPin className="w-14 h-14 text-blue-600 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-800">
          Map Available Soon
        </h2>
        <p className="text-gray-500 mt-2">
          We are working on integrating Google Maps.
        </p>
      </div>
    </div>
  );
};

export default MapView;