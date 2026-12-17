import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import baseUrl from "../constant/baseUrl";
import Toastify from 'toastify-js'
import { GoogleLogin } from '@react-oauth/google';

export default function Regis() {
    const navigate = useNavigate()
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: ""
    })

    function handleForm(name, value) {
        setForm((oldValue) => {
            return {
                ...oldValue,
                [name]: value
            }
        })
    }

    async function handleSubmit(e) {
        e.preventDefault()
        try {
            const { data } = await axios.post(`${baseUrl}/regis`, form)
            // console.log(data);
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

            navigate("/login")
        } catch (error) {
            console.log(error.response);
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

    async function handleLoginGoogle(credentialResponse) {
        try {
            const { data } = await axios.post(`${baseUrl}/login-google`, {}, {
                headers: {
                    token: credentialResponse.credential
                }
            })

            localStorage.setItem('token', data.access_token)
            navigate("/")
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
        <>
            <div className="relative min-h-screen">
                <img
                    src="https://images.pexels.com/photos/8667090/pexels-photo-8667090.jpeg"
                    alt="Travel"
                    className="absolute w-full h-full object-cover rounded-lg"
                />
                <div className="absolute inset-0 flex min-h-screen">
                    <div className="w-1/2 px-12 py-17 flex flex-col space-y-20 text-[#4B6642]">
                        <h2 className="font-serif text-xl font-bold">ROAMLY</h2>
                        <div>
                            <h1 className="font-bold text-5xl mb-5">
                                Your next adventure <br />
                                starts here
                            </h1>
                            <p className="text-[#F5F1E8]/95 font-medium text-base">
                                Sign up and start planning your trip.
                            </p>
                        </div>
                    </div>
                    <div className="w-1/2 flex justify-center items-center p-10">
                        <div className="translate-x-10 border-gray-200 bg-[#F5F1E8]/95 w-2/3 max-w-md rounded-2xl p-10 shadow-lg">
                            <h2 className="text-[#333A30] font-semibold text-xl text-center">
                                Create your account
                            </h2>

                            <form onSubmit={handleSubmit}
                                className="flex flex-col mt-8">

                                <label className="text-[#333A30] font-medium text-base mb-2 mt-2">
                                    Username
                                </label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4B6642]">
                                        👤
                                    </span>
                                    <input
                                        type="text"
                                        id="username"
                                        placeholder="Enter your username"
                                        value={form.username}
                                        onChange={(e) => handleForm("username", e.target.value)}
                                        className="w-full bg-white border border-[#DCE5D5] pl-11 pr-5 py-3 rounded-lg outline-none focus:border-[#4B6642]"
                                    />
                                </div>

                                <label className="text-[#333A30] font-medium text-base mb-2 mt-2">
                                    Email
                                </label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4B6642]">
                                        ✉
                                    </span>
                                    <input
                                        type="email"
                                        id="email"
                                        placeholder="Enter your email"
                                        value={form.email}
                                        onChange={(e) => handleForm("email", e.target.value)}
                                        className="w-full bg-white border border-[#DCE5D5] pl-11 pr-5 py-3 rounded-lg outline-none focus:border-[#4B6642]"
                                    />
                                </div>

                                <label className="text-[#333A30] font-medium text-base mb-2 mt-2">
                                    Password
                                </label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4B6642]">
                                        🔒
                                    </span>
                                    <input
                                        type="password"
                                        id="password"
                                        placeholder="Enter your password"
                                        value={form.password}
                                        onChange={(e) => handleForm("password", e.target.value)}
                                        className="w-full bg-white border border-[#DCE5D5] pl-11 pr-5 py-3 rounded-lg outline-none focus:border-[#4B6642]"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-[#4B6642] hover:bg-[#333A30] text-white rounded-lg px-6 py-3 transition mt-6"
                                >
                                    Sign up
                                </button>

                                <div className="flex items-center gap-3 my-5">
                                    <hr className="flex-1 border-gray-500" />
                                    <span className="text-gray-500 text-sm">or</span>
                                    <hr className="flex-1 border-gray-500" />
                                </div>

                                <div className="flex justify-center">
                                    <GoogleLogin
                                        onSuccess={handleLoginGoogle}
                                    />
                                </div>
                            </form>

                            <p className="text-center text-sm text-gray-600 mt-6">
                                Do you have an account?
                                <Link to="/login" className="font-semibold text-[#4B6642]">Login</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}