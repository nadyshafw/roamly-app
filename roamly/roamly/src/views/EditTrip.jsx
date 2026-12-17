import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import axios from "axios";
import baseUrl from "../constant/baseUrl";
import Toastify from "toastify-js";

export default function EditTrip() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [trip, setTrip] = useState({
    destination: "",
    title: "",
    days: 1,
    startDate: "",
    budget: 0
  });

  function handleChange(name, value) {
    setTrip((oldValue) => {
      return {
        ...oldValue,
        [name]: value
      };
    });
  }

  async function fetchTrip() {
    try {
      const { data } = await axios.get(`${baseUrl}/trips/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      setTrip({
        destination: data.destination,
        title: data.title,
        days: data.days,
        startDate: data.startDate?.slice(0, 10),
        budget: data.budget
      });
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

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchTrip();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const { data } = await axios.put(
        `${baseUrl}/trips/${id}`,
        trip,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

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

      navigate("/");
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
    <div className="bg-[#FAF8F2] min-h-screen">

      <div className="max-w-xl mx-auto px-6 py-10">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="text-sm text-[#66745D] hover:text-[#354638] font-medium mb-5"
        >
          ← Back to My Trips
        </button>

        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-2xl font-bold text-[#354638] mb-2">
            Edit Trip
          </h2>

          <p className="text-gray-500 text-sm mb-6">
            Update your travel plan.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#354638] mb-1">
                Destination
              </label>
              <input
                type="text"
                value={trip.destination}
                onChange={(e) => handleChange("destination", e.target.value)}
                className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[#66745D] focus:ring-1 focus:ring-[#66745D] transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#354638] mb-1">
                Trip Title
              </label>
              <input
                type="text"
                value={trip.title}
                onChange={(e) => handleChange("title", e.target.value)}
                className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[#66745D] focus:ring-1 focus:ring-[#66745D] transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#354638] mb-1">
                Duration (Days)
              </label>
              <input
                type="number"
                min="1"
                value={trip.days}
                onChange={(e) => handleChange("days", +e.target.value)}
                className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[#66745D] focus:ring-1 focus:ring-[#66745D] transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#354638] mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={trip.startDate}
                onChange={(e) => handleChange("startDate", e.target.value)}
                className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[#66745D] focus:ring-1 focus:ring-[#66745D] transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#354638] mb-1">
                Budget (Rp)
              </label>
              <input
                type="number"
                min="0"
                value={trip.budget}
                onChange={(e) => handleChange("budget", +e.target.value)}
                className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[#66745D] focus:ring-1 focus:ring-[#66745D] transition"
                required
              />
            </div>

            <div className="flex gap-3 pt-3">
              <button
                type="button"
                onClick={() => navigate("/")}
                className="flex-1 border border-[#DDE2D5] text-[#354638] py-3 rounded-lg hover:bg-[#EEF0E9] transition"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex-1 bg-[#66745D] text-white py-3 rounded-lg hover:bg-[#354638] transition"
              >
                Save Changes
              </button>

            </div>
          </form>
        </div>
      </div>
    </div>
  );
}