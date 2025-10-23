import React, { useContext } from 'react';
import { Link } from 'react-router';
import { FcBusinessman } from "react-icons/fc";
import { AuthContext } from '../services/AuthProvider';
import Navbar from '../src/Components/common/Header/Navbar';
import LoadingPage from '../src/Components/common/LoadingPage';


const Profile = () => {
    const { user, loading } = useContext(AuthContext);

    if (loading) {
        return <LoadingPage />;
    }

    return (

        <div className="min-h-screen bg-base-100 py-8" data-aos="zoom-out-up"
            data-aos-duration="2000">
            <div className="max-w-4xl mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-base-content mb-2">My Profile</h1>
                    <p className="text-base-content/70">Manage your account information</p>
                </div>

                {/* Profile Card */}
                <div className="card bg-base-200 shadow-xl">
                    <div className="card-body">
                        {/* Profile Header */}
                        <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
                            <div className="w-24 h-24 bg-base-300 rounded-full flex items-center justify-center">
                                {user?.photoURL ? (
                                    <img
                                        src={user.photoURL}
                                        alt="Profile"
                                        className="w-full h-full rounded-full object-cover"
                                    />
                                ) : (
                                    <FcBusinessman className="w-16 h-16" />
                                )}
                            </div>
                            <div className="text-center md:text-left">
                                <h2 className="text-2xl font-bold text-base-content">
                                    {user?.displayName || 'User'}
                                </h2>
                                <p className="text-base-content/70">{user?.email}</p>
                                <p className="text-sm text-base-content/60">
                                    Member since: {user?.metadata?.creationTime ?
                                        new Date(user.metadata.creationTime).toLocaleDateString() :
                                        'Unknown'}
                                </p>
                            </div>
                        </div>

                        {/* Profile Information */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div className="space-y-4">
                                <div className="bg-base-100 rounded-lg p-4">
                                    <label className="text-sm font-semibold text-base-content/70">Username</label>
                                    <p className="text-base-content font-medium">{user?.displayName || 'User'}</p>
                                </div>

                                <div className="bg-base-100 rounded-lg p-4">
                                    <label className="text-sm font-semibold text-base-content/70">Email Address</label>
                                    <p className="text-base-content font-medium">{user?.email}</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="bg-base-100 rounded-lg p-4">
                                    <label className="text-sm font-semibold text-base-content/70">Phone Number</label>
                                    <p className="text-base-content font-medium">
                                        {user?.phoneNumber || 'Not set'}
                                    </p>
                                </div>

                                <div className="bg-base-100 rounded-lg p-4">
                                    <label className="text-sm font-semibold text-base-content/70">User ID</label>
                                    <p className="text-base-content font-medium text-sm truncate">{user?.uid}</p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
                            <Link
                                to="/auth/update-profile"
                                className="btn btn-primary flex-1 max-w-xs mx-auto"
                            >
                                ✏️ Edit Profile
                            </Link>
                            <Link
                                to="/brands"
                                className="btn btn-outline flex-1 max-w-xs mx-auto"
                            >
                                🏪 Browse Brands
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Quick Stats (Optional) */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                    <div className="bg-base-200 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-primary">0</div>
                        <div className="text-sm text-base-content/70">Coupons Saved</div>
                    </div>
                    <div className="bg-base-200 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-secondary">0</div>
                        <div className="text-sm text-base-content/70">Brands Followed</div>
                    </div>
                    <div className="bg-base-200 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-accent">0</div>
                        <div className="text-sm text-base-content/70">Total Savings</div>
                    </div>
                    <div className="bg-base-200 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-neutral">0</div>
                        <div className="text-sm text-base-content/70">Days Active</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;