import { Link, NavLink } from "react-router";
import logo from '../../../../public/images/disconut pro.png'
import { useContext } from "react";
import { HiMenuAlt2 } from "react-icons/hi";
import { AuthContext } from "../../../../services/AuthProvider";
import { IoIosArrowDropdownCircle } from "react-icons/io";
import { FcBusinessman } from "react-icons/fc";

const Navbar = () => {
    const navLinks = <>
        <li><NavLink to={'/'}>Home</NavLink></li>
        <li><NavLink to={'/coupons'}>Coupons</NavLink></li>
        <li><NavLink to={'/brands'}>Brands</NavLink></li>
        <li><NavLink to={'/aboutdev'}>About Dev</NavLink></li>
        <li><NavLink to={'/auth/my-profile'}>My profile</NavLink></li>
    </>

    const { user, signOutUser } = useContext(AuthContext);


    const handleSignOut = () => {
        signOutUser()
            .then(() => {
            })
            .catch(error => {
                console.error("Sign out error:", error);
            });
    };

    return (
        <div className="navbar bg-base-100 shadow-sm sticky top-0 p-5 md:px-10 md: py-5  z-50">
            <div className="navbar-start w-11/12 ">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <HiMenuAlt2 className="w-7 h-7" />
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {navLinks}
                    </ul>
                </div>
                <Link to={'/'}>
                    <img src={logo} className="w-32 md:w-36 lg:w-40 " alt="Discount Pro" />
                </Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-10">
                    {navLinks}
                </ul>
            </div>
            <div className="navbar-end">
                {user?.email ?
                    <div className="flex items-center gap-4">
                        {/* User Dropdown */}
                        <div className="dropdown dropdown-left">
                            <div
                                tabIndex={0}
                                role="button"
                                className="btn btn-ghost btn-circle avatar placeholder flex items-center gap-2 hover:bg-base-200 transition-all duration-300"
                            >
                                {user.photoURL ? (
                                    <img
                                        src={user.photoURL}
                                        alt="Profile"
                                        className="w-full h-full rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="flex items-center gap-2">

                                        <FcBusinessman className="w-8 h-8" />
                                        <IoIosArrowDropdownCircle className="w-4 h-4 text-base-content/70 transition-transform duration-300 group-hover:rotate-180" />
                                    </div>
                                )}

                            </div>
                            <div
                                tabIndex={0}
                                className="mt-3 z-1 p-2 shadow  dropdown-content bg-base-100 rounded-box w-64 border border-base-300 transform transition-all duration-300 origin-top-right"
                            >
                                {/* User Info Section */}
                                <div className="px-2 py-3 border-b border-base-300">
                                    <div className="flex items-center gap-3 mb-2">

                                        <div className="bg-base-300 text-amber-50 rounded-full w-10 h-10 flex items-center justify-center">
                                            {user.photoURL ? (
                                                <img
                                                    src={user.photoURL}
                                                    alt="Profile"
                                                    className="w-full h-full rounded-full object-cover"
                                                />
                                            ) : (
                                                <FcBusinessman className="w-10 h-10" />
                                            )}

                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-semibold text-sm  truncate" title={user.username}>
                                                {user.displayName || user.username}
                                            </p>
                                            <p className="text-xs text-base-content/60 truncate" title={user.email}>
                                                {user.email}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Menu Items */}
                                <ul className="py-2">
                                    <li>
                                        <Link
                                            to={'/auth/my-profile'}
                                            className="flex items-center gap-3 px-4 py-2 hover:bg-base-200 rounded-lg transition-colors duration-200"
                                        >
                                            <div className="w-6 h-6 flex items-center justify-center">
                                                👤
                                            </div>
                                            <span className="text-sm">My Profile</span>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            to={'/auth/update-profile'}
                                            className="flex items-center gap-3 px-4 py-2 hover:bg-base-200 rounded-lg transition-colors duration-200"
                                        >
                                            <div className="w-6 h-6 flex items-center justify-center">
                                                ⚙️
                                            </div>
                                            <span className="text-sm">Update Profile</span>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            to={'/brands'}
                                            className="flex items-center gap-3 px-4 py-2 hover:bg-base-200 rounded-lg transition-colors duration-200"
                                        >
                                            <div className="w-6 h-6 flex items-center justify-center">
                                                🏪
                                            </div>
                                            <span className="text-sm">My Favorites</span>
                                        </Link>
                                    </li>
                                </ul>

                                {/* Logout Section */}
                                <div className="pt-2 border-t border-base-300">
                                    <button
                                        onClick={handleSignOut}
                                        className="w-full flex items-center gap-3 px-4 py-2 text-error hover:bg-error/10 rounded-lg transition-colors duration-200"
                                    >
                                        <div className="w-6 h-6 flex items-center justify-center">
                                            🚪
                                        </div>
                                        <span className="text-sm font-medium">Logout</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    :
                    <Link to={'/auth/login'} className="btn bg-base-content text-amber-50 hover:border-base-content hover:text-base-content hover:bg-transparent ">Login/Sign Up</Link>
                }
            </div>
        </div>
    );
};

export default Navbar;