import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { FcBusinessman } from "react-icons/fc";
import { AuthContext } from '../services/AuthProvider';
import LoadingPage from '../src/Components/common/LoadingPage';
import Navbar from '../src/Components/common/Header/Navbar';


const UpdateProfile = () => {
    const { user, updateUserProfile, loading } = useContext(AuthContext);
    const navigate = useNavigate();
    const [saving, setSaving] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        displayName: '',
        phoneNumber: '',
        photoURL: ''
    });

    // Load existing user data from Firebase
    useEffect(() => {
        setFormData({
            displayName: user?.displayName || '',
            phoneNumber: user?.phoneNumber || '',
            photoURL: user?.photoURL || ''
        });
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        setSuccess('');

        // Phone number validation
        if (formData.phoneNumber && !/^\d{11}$/.test(formData.phoneNumber)) {
            setError('Phone number must be exactly 11 digits');
            setSaving(false);
            return;
        }

        // Update profile in Firebase
        updateUserProfile({
            displayName: formData.displayName,
            phoneNumber: formData.phoneNumber,
            photoURL: formData.photoURL
        })
            .then(() => {
                setSuccess('Profile updated successfully!');
                setTimeout(() => {
                    navigate('/auth/my-profile');
                }, 2000);
            })
            .catch((error) => {
                setError(error.message);
            })
            .finally(() => {
                setSaving(false);
            });
    };

    if (loading) {
        return <LoadingPage />;
    }

    return (

        <div className="min-h-screen bg-base-100 py-8">
            <div className="max-w-2xl mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-base-content mb-2">Update Profile</h1>
                    <p className="text-base-content/70">Edit your account information</p>
                </div>

                {/* Update Form */}
                <div className="card bg-base-200 shadow-xl" data-aos="zoom-in-up"
                    data-aos-duration="2000">
                    <div className="card-body">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Profile Picture Section */}
                            <div className="text-center">
                                <div className="avatar mb-4">
                                    <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center mx-auto">
                                        {formData.photoURL ? (
                                            <img
                                                src={formData.photoURL}
                                                alt="Profile"
                                                className="w-full h-full rounded-full object-cover"
                                            />
                                        ) : (
                                            <FcBusinessman className="w-10 h-10" />
                                        )}
                                    </div>
                                </div>
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Profile Photo URL</span>
                                    </label>
                                    <input
                                        type="url"
                                        name="photoURL"
                                        value={formData.photoURL}
                                        onChange={handleChange}
                                        placeholder="https://example.com/photo.jpg"
                                        className="input input-bordered"
                                    />
                                </div>
                            </div>

                            {/* Form Fields */}
                            <div className="space-y-4">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Display Name</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="displayName"
                                        value={formData.displayName}
                                        onChange={handleChange}
                                        placeholder="Enter your display name"
                                        className="input input-bordered"
                                    />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Email Address</span>
                                    </label>
                                    <input
                                        type="email"
                                        value={user?.email || ''}
                                        className="input input-bordered bg-base-300"
                                        disabled
                                    />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text">Phone Number</span>
                                    </label>
                                    <input
                                        type="tel"
                                        name="phoneNumber"
                                        value={formData.phoneNumber}
                                        onChange={handleChange}
                                        placeholder="Enter 11-digit phone number"
                                        className="input input-bordered"
                                        pattern="\d{11}"
                                        maxLength="11"
                                    />
                                    <label className="label">
                                        <span className="label-text-alt text-base-content/60">
                                            Must be exactly 11 digits
                                        </span>
                                    </label>
                                </div>
                            </div>

                            {/* Messages */}
                            {error && (
                                <div className="alert alert-error">
                                    <div>
                                        <span>{error}</span>
                                    </div>
                                </div>
                            )}

                            {success && (
                                <div className="alert bg-base-200">
                                    <div>
                                        <span>{success}</span>
                                    </div>
                                </div>
                            )}

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
                                <button
                                    type="submit"
                                    className="btn btn-primary flex-1"
                                    disabled={saving}
                                >
                                    {saving ? (
                                        <>
                                            <span className="loading loading-spinner"></span>
                                            Saving...
                                        </>
                                    ) : (
                                        '💾 Save Changes'
                                    )}
                                </button>

                                <Link
                                    to="/auth/my-profile"
                                    className="btn btn-outline flex-1"
                                >
                                    ↩️ Cancel
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UpdateProfile;