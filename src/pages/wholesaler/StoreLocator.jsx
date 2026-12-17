
import { useEffect, useMemo, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const API_URL = "http://localhost:8080/api/wholesalers/store-locator";

const defaultCenter = [22.9734, 78.6569];

const storeIcon = L.divIcon({
  className: "custom-store-marker",
  html: `
    <div style="
      background:#e85d04;
      width:34px;
      height:34px;
      border:3px solid white;
      border-radius:50% 50% 50% 0;
      transform:rotate(-45deg);
      display:flex;
      align-items:center;
      justify-content:center;
      box-shadow:0 2px 8px rgba(0,0,0,0.4);
    ">
      <span style="transform:rotate(45deg);font-size:16px;">🏪</span>
    </div>
  `,
  iconSize: [34, 34],
  iconAnchor: [17, 34],
  popupAnchor: [0, -34],
});

const getCoordinates = (store) => {
  if (
    store.latitude === null ||
    store.latitude === undefined ||
    store.longitude === null ||
    store.longitude === undefined
  ) {
    return null;
  }

  const latitude = Number(store.latitude);
  const longitude = Number(store.longitude);

  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) {
    return null;
  }

  return [latitude, longitude];
};

const getStoreName = (store) =>
  store.businessName || store.shopName || "Wholesaler Store";

const getAddress = (store) =>
  [
    store.shopAddress,
    store.cityArea,
    store.city,
    store.state,
  ]
    .filter(Boolean)
    .join(", ");

function MapBounds({ stores }) {
  const map = useMap();

  useEffect(() => {
    if (stores.length === 0) return;

    const bounds = L.latLngBounds(
      stores.map((store) => getCoordinates(store))
    );

    map.fitBounds(bounds, {
      padding: [40, 40],
      maxZoom: 13,
    });
  }, [stores, map]);

  return null;
}

export default function StoreLocator() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchStores = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `Failed to load stores (${response.status})`
          );
        }

        const data = await response.json();

        setStores(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Unable to load stores");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchStores();

    return () => controller.abort();
  }, []);

const filteredStores = useMemo(() => {
  const query = search.trim().toLowerCase();

  if (!query) return stores;

  return stores.filter((store) => {
    const searchableFields = [
      store.businessName,
      store.shopName,
      store.fullName,
      store.mobile,
      store.city,
      store.state,
      store.cityArea,
      store.shopAddress,
    ];

    return searchableFields.some((value) =>
      String(value ?? "").toLowerCase().includes(query)
    );
  });
}, [stores, search]);
  const storesWithLocation = useMemo(
    () =>
      filteredStores
        .map((store) => ({
          ...store,
          coordinates: getCoordinates(store),
        }))
        .filter((store) => store.coordinates !== null),
    [filteredStores]
  );

  return (
    <div className="min-h-screen bg-gray-950 p-4 text-white md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold text-orange-500">
            WHOLESALER NETWORK
          </p>

          <h1 className="text-3xl font-bold md:text-4xl">
            Store <span className="text-orange-500">Locator</span>
          </h1>

          <p className="mt-2 text-gray-400">
            Discover verified wholesaler stores near your location.
          </p>
        </div>

        {/* SEARCH */}
        <div className="mb-6 rounded-2xl border border-gray-800 bg-gray-900 p-4">
          <label className="mb-2 block text-sm text-gray-300">
            Search by shop name, city or area
          </label>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search shops, cities, areas..."
              className="flex-1 rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 outline-none focus:border-orange-500"
            />

            <button
              type="button"
              onClick={() => setSearch("")}
              className="rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600"
            >
              Clear Search
            </button>
          </div>
        </div>

        {/* STATS */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
            <p className="text-sm text-gray-400">Verified Stores</p>
            <h2 className="mt-2 text-3xl font-bold text-orange-500">
              {stores.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
            <p className="text-sm text-gray-400">Matching Stores</p>
            <h2 className="mt-2 text-3xl font-bold">
              {filteredStores.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
            <p className="text-sm text-gray-400">Stores on Map</p>
            <h2 className="mt-2 text-3xl font-bold text-green-500">
              {storesWithLocation.length}
            </h2>
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="py-16 text-center text-gray-400">
            Loading wholesaler stores...
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="rounded-xl border border-red-800 bg-red-950/40 p-5">
            <p className="font-semibold text-red-400">
              Unable to load stores
            </p>
            <p className="mt-2 text-sm text-gray-300">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            {/* MAP */}
            <div className="mb-8">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">Store Map</h2>
                <span className="text-sm text-gray-400">
                  {storesWithLocation.length} locations
                </span>
              </div>

              <div className="h-[420px] overflow-hidden rounded-2xl border border-gray-800">
                <MapContainer
                  center={defaultCenter}
                  zoom={5}
                  scrollWheelZoom={true}
                  className="h-full w-full"
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

                  {storesWithLocation.map((store) => (
                    <Marker
                      key={store.id}
                      position={store.coordinates}
                      icon={storeIcon}
                    >
                      <Popup>
                        <div className="min-w-[180px] text-gray-900">
                          <h3 className="font-bold">
                            {getStoreName(store)}
                          </h3>

                          <p className="mt-1 text-sm">
                            {getAddress(store) || "Address unavailable"}
                          </p>

                          <a
                            href={`https://www.google.com/maps/dir/?api=1&destination=${store.coordinates[0]},${store.coordinates[1]}`}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-3 inline-block font-semibold text-orange-600"
                          >
                            Get Directions ↗
                          </a>
                        </div>
                      </Popup>
                    </Marker>
                  ))}

                  <MapBounds stores={storesWithLocation} />
                </MapContainer>
              </div>

              {storesWithLocation.length === 0 && (
                <p className="mt-3 text-sm text-yellow-500">
                  No stores with valid map coordinates found.
                </p>
              )}
            </div>

            {/* STORE LIST */}
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">Available Stores</h2>
              <span className="text-sm text-gray-400">
                {filteredStores.length} results
              </span>
            </div>

            {filteredStores.length === 0 ? (
              <div className="rounded-2xl border border-gray-800 bg-gray-900 px-4 py-16 text-center">
                <div className="mb-4 text-5xl">📍</div>
                <h3 className="text-xl font-semibold">No stores found</h3>
                <p className="mt-2 text-gray-400">
                  Try another shop name, city or area.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredStores.map((store) => {
                  const coordinates = getCoordinates(store);

                  return (
                    <div
                      key={store.id}
                      className="rounded-2xl border border-gray-800 bg-gray-900 p-5 transition hover:border-orange-500/60"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-bold">
                            {getStoreName(store)}
                          </h3>
                          <p className="mt-1 text-sm text-orange-500">
                            Verified Wholesaler
                          </p>
                        </div>
                        <span className="text-xl">🏪</span>
                      </div>

                      <div className="mt-5 space-y-3 text-sm">
                        <p className="flex gap-3 text-gray-300">
                          <span>📍</span>
                          <span>
                            {getAddress(store) || "Address not available"}
                          </span>
                        </p>

                        {store.fullName && (
                          <p className="flex gap-3 text-gray-300">
                            <span>👤</span>
                            <span>{store.fullName}</span>
                          </p>
                        )}

                        {store.mobile && (
                          <p className="flex gap-3 text-gray-300">
                            <span>📞</span>
                            <span>{store.mobile}</span>
                          </p>
                        )}
                      </div>

                      {coordinates ? (
                        <a
                          href={`https://www.google.com/maps/dir/?api=1&destination=${coordinates[0]},${coordinates[1]}`}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-6 block rounded-xl bg-orange-500 py-3 text-center font-semibold hover:bg-orange-600"
                        >
                          View Directions ↗
                        </a>
                      ) : (
                        <p className="mt-6 rounded-xl bg-gray-800 py-3 text-center text-sm text-gray-400">
                          Map location not available
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
