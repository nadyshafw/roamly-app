import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router"
import axios from 'axios'
import baseUrl from "../constant/baseUrl"
import Toastify from 'toastify-js'
import { GoogleLogin } from '@react-oauth/google';


export default function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    async function handleSubmit(e) {
        e.preventDefault()
        try {
            const { data } = await axios.post(`${baseUrl}/login`, { email, password })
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

    useEffect(() => {
        if (localStorage.token) {
            Toastify({
                text: "You already logged in",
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
            navigate("/")
        }
    }, [])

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
                                Log in and continue your journey.
                            </p>
                        </div>
                    </div>
                    <div className="w-1/2 flex justify-center items-center p-10">
                        <div className="translate-x-10 border-gray-200 bg-[#F5F1E8]/95 w-2/3 max-w-md rounded-2xl p-10 shadow-lg">
                            <h2 className="text-[#333A30] font-semibold text-xl text-center">
                                Log in to your account
                            </h2>

                            <form onSubmit={handleSubmit}
                                className="flex flex-col mt-8">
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
                                        value={email}
                                        autoComplete="current-email"
                                        onChange={(e) => setEmail(e.target.value)}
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
                                        value={password}
                                        autoComplete="current-password"
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full bg-white border border-[#DCE5D5] pl-11 pr-5 py-3 rounded-lg outline-none focus:border-[#4B6642]"
                                    />
                                </div>
                                <div className="text-right mt-3 mb-6">
                                    <a href="#" className="text-sm text-[#4B6642] hover:underline">
                                        Forgot password?
                                    </a>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-[#4B6642] hover:bg-[#333A30] text-white rounded-lg px-6 py-3 transition"
                                >
                                    Log in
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
                                Don't have an account?
                                <Link to="/regis" className="font-semibold text-[#4B6642]">Sign up</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

