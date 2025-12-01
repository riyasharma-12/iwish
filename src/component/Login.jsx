import React, { useState } from "react";
import logo from "../assets/logo.png";
import img2 from "../assets/bg.png"

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <section
            className="relative w-full min-h-screen overflow-hidden bg-center flex flex-col items-center justify-center"
            style={{ backgroundImage: `url(${img2})` }}>
            <div className="absolute inset-0 bg-[#faf7f4]  mix-blend-overlay opacity-0.5"></div>
            <div className="flex justify-center mb-6">
                <img src={logo} alt="iWish.sk" className="h-12" />
            </div>
            <div className="relative bg-white w-[80%] max-w-md rounded-lg shadow-lg p-4 z-10 flex justify-center items-center flex-col">

                <h2 className="text-xl font-semibold text-center mb-4">
                    Log In with iWish.sk
                </h2>

                {/* Inputs */}
                <div className="flex flex-col gap-4">
                    <div>
                        <label className="text-sm font-semibold">Email Id</label>
                        <input
                            type="email"
                            className="w-full border px-3 py-2 rounded-md mt-1 outline-none"
                            placeholder="Enter email"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-semibold">Password</label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                className="w-full border px-3 py-2 rounded-md mt-1 outline-none"
                                placeholder="Enter password"
                            />
                            <span
                                className="absolute right-3 top-3 cursor-pointer"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                👁️
                            </span>
                        </div>

                        <p className="text-sm text-right text-blue-600 mt-1 cursor-pointer">
                            Forgot Password?
                        </p>
                    </div>
                </div>

                {/* Login Button */}
                <button className="w-full bg-[#b88b4a] text-white py-2 rounded-lg mt-4">
                    Log In
                </button>

                {/* Signup Link */}
                <p className="text-center mt-3 text-sm">
                    Don't have an account?{" "}
                    <span className="text-blue-600 cursor-pointer">Sign up</span>
                </p>

                {/* Divider */}
                <div className="flex items-center gap-2 my-5">
                    <div className="h-px bg-gray-300 w-full" />
                    <span className="text-gray-500">Or</span>
                    <div className="h-px bg-gray-300 w-full" />
                </div>

                {/* Social Login */}
                <div className="flex justify-center gap-4">
                    <img src="/facebook.png" alt="" className="h-10 cursor-pointer" />
                    <img src="/google.png" alt="" className="h-10 cursor-pointer" />
                    <img src="/apple.png" alt="" className="h-10 cursor-pointer" />
                </div>
            </div>
        </section>
    );
};

export default Login;
