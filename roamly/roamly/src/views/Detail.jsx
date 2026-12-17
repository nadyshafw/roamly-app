import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import axios from "axios";
import baseUrl from "../constant/baseUrl";
import Toastify from "toastify-js";

export default function Detail() {
    const { id } = useParams();
    const [trip, setTrip] = useState(null);
    const [activities, setActivities] = useState([]);
    const [generating, setGenerating] = useState(false);

    async function fetchTrip() {
        try {
            const { data } = await axios.get(`${baseUrl}/trips/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            setTrip(data);
            setActivities(data.Activities || []);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchTrip();
    }, [id]);

    async function handleGenerate() {
        try {
            setGenerating(true);

            const { data } = await axios.post(`${baseUrl}/trips/${id}/generate`, {}, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            setActivities(data.activities);

            Toastify({
                text: data.message,
                duration: 3000,
                newWindow: true,
                close: true,
                gravity: "bottom", // `top` or `bottom`
                position: "right", // `left`, `center` or `right`
                stopOnFocus: true, // Prevents dismissing of toast on hover
                style: {
                    background: "#228B22",
                },
            }).showToast();
        } catch (error) {
            Toastify({
                text: error.response.data.message,
                duration: 3000,
                newWindow: true,
                close: true,
                gravity: "bottom", // `top` or `bottom`
                position: "right", // `left`, `center` or `right`
                stopOnFocus: true, // Prevents dismissing of toast on hover
                style: {
                    background: "#D61313",
                },
            }).showToast();
        } finally {
            setGenerating(false);
        }
    }

    async function handleDeleteActivity(activityId) {
        try {
            const { data } = await axios.delete(`${baseUrl}/trips/${id}/activities/${activityId}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            Toastify({
                text: data.message,
                duration: 3000,
                newWindow: true,
                close: true,
                gravity: "bottom", // `top` or `bottom`
                position: "right", // `left`, `center` or `right`
                stopOnFocus: true, // Prevents dismissing of toast on hover
                style: {
                    background: "#228B22",
                },
            }).showToast();

            setActivities((oldActivities) =>
                oldActivities.filter((activity) => activity.id !== activityId)
            );
        } catch (error) {
            Toastify({
                text: error.response.data.message,
                duration: 3000,
                newWindow: true,
                close: true,
                gravity: "bottom", // `top` or `bottom`
                position: "right", // `left`, `center` or `right`
                stopOnFocus: true, // Prevents dismissing of toast on hover
                style: {
                    background: "#D61313",
                },
            }).showToast();
        }
    }

    if (!trip) {
        return (
            <div className="text-center text-gray-500 py-10">
                Trip tidak ditemukan atau sedang dimuat.
            </div>
        );
    }

    return (
        <div className="bg-[#F7F6F0] min-h-screen">
            <div className="max-w-5xl mx-auto px-6 py-8">
                {/* Back Button */}
                <Link
                    to="/"
                    className="inline-block text-sm text-[#66745D] hover:text-[#354638] font-medium mb-5"
                >
                    ← Back to My Trips
                </Link>

                {/* Trip Information */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                    <div>
                        <p className="text-sm text-[#66745D] font-medium mb-2">
                            YOUR TRAVEL PLAN
                        </p>
                        <h2 className="text-3xl font-bold text-[#354638]">
                            {trip.title}
                        </h2>
                        <p className="text-gray-500 mt-2">
                            📍 {trip.destination}
                        </p>
                    </div>

                    {/* Trip Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                        <div className="bg-[#EEF0E9] rounded-xl p-4">
                            <p className="text-sm text-gray-500">Duration</p>
                            <p className="font-semibold text-[#354638] mt-1">{trip.days} Days</p>
                        </div>
                        <div className="bg-[#EEF0E9] rounded-xl p-4">
                            <p className="text-sm text-gray-500">Start Date</p>
                            <p className="font-semibold text-[#354638] mt-1">{trip.startDate}</p>
                        </div>
                        <div className="bg-[#EEF0E9] rounded-xl p-4">
                            <p className="text-sm text-gray-500">Budget</p>
                            <p className="font-semibold text-[#354638] mt-1">
                                Rp {Number(trip.budget).toLocaleString("id-ID")}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Itinerary Section */}
                <div className="mt-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                        <div>
                            <h3 className="text-2xl font-bold text-[#354638]">Your Itinerary</h3>
                            <p className="text-sm text-gray-500 mt-1">
                                Let AI plan your next adventure.
                            </p>
                        </div>
                        <button
                            onClick={handleGenerate}
                            disabled={generating}
                            type="button"
                            className="bg-[#66745D] text-white text-sm px-5 py-2.5 rounded-lg hover:bg-[#354638] transition disabled:opacity-60"
                        >
                            {generating ? "Generating..." : "Generate Itinerary"}
                        </button>
                    </div>

                    {activities.length === 0 ? (
                        <div className="bg-white rounded-xl shadow-sm p-8 text-center">
                            <h4 className="text-lg font-semibold text-[#354638]">
                                No activities yet
                            </h4>
                            <p className="text-sm text-gray-500 mt-2">
                                Click Generate Itinerary to create your travel plan.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4 mt-5">
                            {activities.map((activity) => (
                                <div
                                    key={activity.id}
                                    className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-[#66745D]"
                                >
                                    <p className="text-sm font-semibold text-[#66745D]">
                                        Day {activity.day}
                                    </p>
                                    <h4 className="text-lg font-bold text-[#354638] mt-2">
                                        {activity.title}
                                    </h4>
                                    <p className="text-sm text-gray-500 mt-2">
                                        {activity.note}
                                    </p>

                                    <div className="flex gap-2 mt-4">
                                        <Link
                                            to={`/edit/activity/${id}/${activity.id}`}
                                            className="bg-[#EEF0E9] text-[#354638] text-sm px-4 py-2 rounded-lg hover:bg-[#DDE3D6] transition"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => handleDeleteActivity(activity.id)}
                                            className="bg-red-50 text-red-500 text-sm px-4 py-2 rounded-lg hover:bg-red-100 transition"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}