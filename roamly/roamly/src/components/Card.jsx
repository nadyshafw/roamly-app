import { Link } from "react-router";
import { useEffect, useState } from "react";
import axios from "axios";
import baseUrl from "../constant/baseUrl";

export default function Card({ trip, handleDelete }) {
    const [photo, setPhoto] = useState("");
    const [weather, setWeather] = useState([]);

    async function fetchPhoto() {
        try {
            const { data } = await axios.get(`${baseUrl}/trips/${trip.id}/photo`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            setPhoto(data.photo?.url || data.photoTrip?.url || "");
        } catch (error) {
            console.log(error);
        }
    }

    async function fetchWeather() {
        try {
            const { data } = await axios.get(`${baseUrl}/trips/${trip.id}/weather`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            setWeather(data.result || []);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchPhoto();
    }, [trip.id]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchWeather();
    }, [trip.id]);

    return (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden w-full">
            <div className="h-36 overflow-hidden">
                <img
                    src={photo}
                    alt={trip.destination}
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="p-4">
                <h3 className="text-lg font-bold text-[#354638]">
                    {trip.title}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                    {trip.destination}
                </p>

                <div className="flex justify-between text-xs text-gray-500 mt-3">
                    <span>{trip.days} Days</span>
                    <span className="font-semibold text-[#66745D]">
                        Rp {Number(trip.budget).toLocaleString("id-ID")}
                    </span>
                </div>

                <div className="bg-[#EEF0E9] rounded-lg p-3 mt-3">
                    <h4 className="text-sm font-semibold text-[#354638] mb-2">
                        Weather Forecast
                    </h4>

                    {weather.length === 0 ? (
                        <p className="text-xs text-gray-500">
                            Weather forecast is not available.
                        </p>
                    ) : (
                        <div className="flex flex-col gap-2 text-xs">
                            {weather.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex justify-between items-center"
                                >
                                    <div>
                                        <p className="font-medium text-gray-700">
                                            {new Date(item.date).toLocaleDateString("id-ID", {
                                                day: "numeric",
                                                month: "short"
                                            })}
                                        </p>
                                        <p className="text-gray-500">{item.description}</p>
                                    </div>
                                    <p className="font-semibold text-gray-700">
                                        {item.minTemp}° - {item.maxTemp}°C
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="flex gap-2 mt-3">
                    <Link
                        to={`/detail/${trip.id}`}
                        className="flex-1 text-center bg-[#66745D] text-white text-xs py-2 rounded-lg hover:bg-[#354638]"
                    >
                        View Trip
                    </Link>
                    <Link
                        to={`/edit/${trip.id}`}
                        className="flex-1 text-center bg-[#EEF0E9] text-[#354638] text-xs py-2 rounded-lg hover:bg-[#DDE3D6]"
                    >
                        Edit
                    </Link>
                    <button
                        type="button"
                        onClick={() => handleDelete(trip.id)}
                        className="flex-1 bg-red-50 text-red-500 text-xs py-2 rounded-lg hover:bg-red-100"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}