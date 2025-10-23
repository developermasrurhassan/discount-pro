import { Link, useNavigate } from "react-router";
import logo from "../../../public/images/disconut pro.png";
import { useContext, useState } from "react";
import { AuthContext } from "../../../services/AuthProvider";
import Navbar from "../common/Header/Navbar";
import SocialSignin from "./SocialSignin";
import LoadingPage from "../common/LoadingPage";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa6";

const Signup = () => {
    const { createUser, setUser, updateUserProfile, loading } = useContext(AuthContext);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;
    const handleSignUp = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        const confirmPassword = e.target.confirmPassword.value;
        const username = e.target.username.value;

        if (password !== confirmPassword) {
            setError("Password doesn't match");
            return;
        }



        if (!passwordRegex.test(password)) {
            setError("Password must contain at least 8 characters, one uppercase, one lowercase, one number, and one special character");
            return;

        }



        setError("");
        createUser(email, password, username)
            .then((result) => {
                const user = result.user;
                setUser(user);

                // Update profile with username
                updateUserProfile({
                    displayName: username
                }).then(() => {
                    user && navigate('/');
                });
            })
            .catch((errorr) => {
                setError(errorr.code);
            });

    };

    if (loading) {
        return <LoadingPage />;
    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-base-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8" data-aos="zoom-out-up" data-aos-duration="1500">
                {/* Logo and Header */}
                <div className="text-center">
                    <div className="flex justify-center items-center ">
                        <div className="w-30 h-30  rounded-full flex items-center justify-center">
                            <img src={logo} alt="" />
                        </div>
                    </div>

                    <p className=" text-xl font-bold text-base-content/70">
                        Create your account
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSignUp} className="mt-8 space-y-6">
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="username" className="label">
                                <span className="label-text">User Name</span>
                            </label>
                            <input
                                id="username"
                                name="username"
                                type="text"
                                className="input input-bordered w-full"
                                placeholder="Enter your username"
                            />
                        </div>


                        <div>
                            <label htmlFor="email" className="label">
                                <span className="label-text">Email address</span>
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                className="input input-bordered w-full"
                                placeholder="Enter your email"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="label">
                                <span className="label-text">Password</span>
                            </label>
                            <div className="flex items-center relative">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    className="input input-bordered flex-1 pr-12"
                                    placeholder="Enter your password"
                                />
                                <button
                                    type="button"
                                    className="absolute right-3 z-10"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? (
                                        <FaRegEye className="w-5 h-5" />
                                    ) : (
                                        <FaRegEyeSlash className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="label">
                                <span className="label-text">Confirm Password</span>
                            </label>
                            <div className="flex items-center relative">
                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    className="input input-bordered flex-1 pr-12"
                                    placeholder="Enter your password to confirm"
                                />
                                <button
                                    type="button"
                                    className="absolute right-3 z-10"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                >
                                    {showConfirmPassword ? (
                                        <FaRegEye className="w-5 h-5" />
                                    ) : (
                                        <FaRegEyeSlash className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {error && <p className="text-red-500">{error}</p>}
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="btn bg-base-content text-amber-50 hover:bg-white hover:text-base-content w-full"
                            disabled={loading}
                        >
                            {loading ? "Creating Account..." : "Create account"}
                        </button>
                    </div>

                    <div className="text-center">
                        <Link to="/auth/login" className="text-primary hover:text-primary-focus font-medium">
                            Already have an account? <span className="text-base-content font-bold">Sign In</span>
                        </Link>
                    </div>
                </form>

                {/* Divider */}
                <div className="mt-6">
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-base-300"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-base-200 text-base-content/70">
                                Or continue with
                            </span>
                        </div>
                    </div>

                    <SocialSignin />
                </div>
            </div>
        </div >
    );
};

export default Signup;