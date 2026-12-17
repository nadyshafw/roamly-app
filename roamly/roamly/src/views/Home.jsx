import { useEffect, useState } from "react";
import { Link } from "react-router";
import axios from "axios";
import baseUrl from "../constant/baseUrl";
import Toastify from "toastify-js";
import Card from "../components/Card";

export default function Home() {
    const [trips, setTrips] = useState([]);

    async function fetchTrips() {
        try {
            const { data } = await axios.get(`${baseUrl}/trips`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            setTrips(data);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchTrips();
    }, []);

    async function handleDelete(id) {
        try {
            const { data } = await axios.delete(`${baseUrl}/trips/${id}`, {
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
                    background: "#66745D",
                },
            }).showToast();

            fetchTrips();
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

    return (
        <div>

            {/* Hero Banner */}
            <section className="px-8 pt-8">
                <div className="max-w-6xl mx-auto rounded-2xl overflow-hidden bg-[#354638]">
                    <div className="grid grid-cols-1 md:grid-cols-2 items-center">

                        <div className="p-8 md:p-12">
                            <p className="text-[#D9DCCF] text-sm mb-3">
                                EXPLORE THE WORLD
                            </p>

                            <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                                Your Next Adventure Starts Here.
                            </h1>

                            <p className="text-gray-200 mt-4 text-sm leading-relaxed">
                                Discover new places and create unforgettable
                                memories with your personalized travel plans.
                            </p>

                            <h1 className="inline-block bg-[#AAB59F] text-[#354638] px-6 py-3 rounded-lg mt-6 font-semibold hover:bg-[#D9DCCF] transition">
                                Plan Your Trip
                            </h1>
                        </div>

                        <div className="h-64 md:h-full">
                            <img
                                src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000"
                                alt="Mountain destination"
                                className="w-full h-full object-cover"
                            />
                        </div>

                    </div>
                </div>
            </section>

            {/* Quick Access */}
            <section className="max-w-6xl mx-auto px-8 mt-10">

                <h2 className="text-2xl font-bold text-[#354638] mb-5">
                    Quick Access
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">

                    <div className="bg-white p-5 rounded-xl text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition duration-300">
                        <p className="text-3xl">✈️</p>
                        <h3 className="font-semibold text-[#354638] mt-2">
                            Flights
                        </h3>
                    </div>

                    <div className="bg-white p-5 rounded-xl text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition duration-300">
                        <p className="text-3xl">🧭</p>
                        <h3 className="font-semibold text-[#354638] mt-2">
                            Explore
                        </h3>
                    </div>

                    <div className="bg-white p-5 rounded-xl text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition duration-300">
                        <p className="text-3xl">🗺️</p>
                        <h3 className="font-semibold text-[#354638] mt-2">
                            Itinerary
                        </h3>
                    </div>

                    <div className="bg-white p-5 rounded-xl text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition duration-300">
                        <p className="text-3xl">🌍</p>
                        <h3 className="font-semibold text-[#354638] mt-2">
                            Discover
                        </h3>
                    </div>

                </div>
            </section>

            {/* My Trips */}
            <section className="max-w-6xl mx-auto px-8 py-12">

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-[#354638]">
                            My Trips
                        </h2>

                        <p className="text-gray-500 text-sm mt-1">
                            Plan your next adventure with Roamly.
                        </p>
                    </div>

                    <Link
                        to="/add"
                        className="bg-[#66745D] text-white px-5 py-2.5 rounded-lg hover:bg-[#354638] transition text-sm text-center"
                    >
                        + Create Trip
                    </Link>
                </div>

                {trips.length === 0 ? (
                    <div className="text-center bg-white p-10 rounded-xl shadow-sm">
                        <h3 className="text-lg font-semibold text-[#354638]">
                            No trips yet
                        </h3>

                        <p className="text-sm text-gray-500 mt-2">
                            Start planning your first adventure!
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {trips.map((trip) => (
                            <Card
                                key={trip.id}
                                trip={trip}
                                handleDelete={handleDelete}
                            />
                        ))}
                    </div>
                )}

            </section>
        </div>
    );
}
