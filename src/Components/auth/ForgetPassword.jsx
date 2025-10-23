import React, { useContext, useState } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../../../services/AuthProvider';
import LoadingPage from '../common/LoadingPage';
import Navbar from '../common/Header/Navbar';

const ForgetPassword = () => {
    const { resetPassword, loading } = useContext(AuthContext);
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleForgetPassword = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        if (!email) {
            setError('Please enter your email address');
            return;
        }

        try {
            await resetPassword(email);
            setMessage('Password reset email sent! Check your inbox.');
            setEmail('');
        } catch (error) {
            setError(error.message);
        }
    };

    if (loading) {
        return <LoadingPage />;
    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-base-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8" data-aos="zoom-out-up" data-aos-duration="1500">
                {/* Header */}
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-base-content">Reset Password</h2>
                    <p className="mt-2 text-base-content/70">
                        Enter your email to receive a password reset link
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleForgetPassword} className="mt-8 space-y-6">
                    <div>
                        <label htmlFor="email" className="label">
                            <span className="label-text">Email address</span>
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="input input-bordered w-full"
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    {error && (
                        <div className="alert alert-error">
                            <div>
                                <span>{error}</span>
                            </div>
                        </div>
                    )}

                    {message && (
                        <div className="alert alert-base">
                            <div>
                                <span>{message} or check your spam folder</span>
                            </div>
                        </div>
                    )}

                    <div>
                        <button
                            type="submit"
                            className="btn bg-base-content text-amber-50 w-full"
                            disabled={loading}
                        >
                            {loading ? "Sending..." : 'Send Reset Link'}
                        </button>
                    </div>

                    <div className="text-center">
                        <Link to="/auth/login" className="text-primary hover:text-primary-focus font-medium">
                            ← Back to Sign In
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ForgetPassword;