import logo from '../../../public/images/disconut pro.png'
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import Navbar from "../common/Header/Navbar";
import { useContext, useState } from "react";
import { AuthContext } from "../../../services/AuthProvider";
import SocialSignin from './SocialSignin';
import LoadingPage from '../common/LoadingPage';
// Login.jsx



const Login = () => {
    const { signInUser, setUser, loading } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const [error, setError] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();
        const email = e.target.email.value;

        const password = e.target.password.value;




        setError("");
        signInUser(email, password)
            .then((result) => {
                const user = result.user;
                setUser(user);
                user && navigate(location?.state ? location.state : '/');
            })
            .catch((errorr) => {
                setError(errorr.code);
            });

        const form = e.target;
        form.reset();
    }

    if (loading) {
        return <LoadingPage />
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
                        Sign in to your account
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleLogin} className="mt-8 space-y-6">
                    <div className="space-y-4">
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
                            <input
                                id="password"
                                name="password"
                                type="password"
                                className="input input-bordered w-full"
                                placeholder="Enter your password"
                            />
                        </div>
                    </div>
                    {error ? <p className="text-red-500">{error}</p> : ''}

                    <div className="flex items-center justify-between">
                        <label className="cursor-pointer label">
                            <input type="checkbox" className="checkbox checkbox-sm" />
                            <span className="label-text ml-2">Remember me</span>
                        </label>
                        <Link to={"/auth/forget-password"} className="text-sm text-primary hover:text-primary-focus">
                            Forgot password?
                        </Link>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="btn bg-base-content hover:text-base-content text-amber-50 hover:bg-white w-full"
                            disabled={loading} // ADDED: Disable button when loading
                        >
                            {loading ? "Signing In..." : "Sign in"}
                        </button>
                    </div>

                    <div className="text-center">
                        <Link to="/auth/signup" className="text-primary hover:text-primary-focus font-medium">
                            Don't have an account? <span className="text-base-content font-bold">Sign up</span>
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
        </div>
    );
};

export default Login;