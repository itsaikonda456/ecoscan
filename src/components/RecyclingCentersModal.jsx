import React from "react";
import { recyclingCenters } from "../data/recyclingCenters";
import { getDistanceInKm } from "../utils/calcDistance";

const RecyclingCentersModal = ({ location, onClose }) => {
  const nearbyCenters = recyclingCenters
    .map((center) => ({
      ...center,
      distance: getDistanceInKm(
        location.lat,
        location.lng,
        center.lat,
        center.lng
      ),
    }))
    .filter((c) => c.distance <= 10)
    .sort((a, b) => a.distance - b.distance);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-xl p-6">
        <h2 className="text-lg font-semibold mb-4">
          Recycling Centers Near You
        </h2>

        {nearbyCenters.length === 0 ? (
          <p className="text-sm text-gray-600">
            No recycling centers found within 10 km.
          </p>
        ) : (
          <ul className="space-y-3">
            {nearbyCenters.map((center) => (
              <li
                key={center.id}
                className="border rounded-lg p-3 text-sm"
              >
                <p className="font-medium">{center.name}</p>
                <p className="text-gray-600">{center.address}</p>
                <p className="text-green-600">
                  {center.distance.toFixed(1)} km away
                </p>
              </li>
            ))}
          </ul>
        )}

        <button
          onClick={onClose}
          className="mt-6 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default RecyclingCentersModal;
