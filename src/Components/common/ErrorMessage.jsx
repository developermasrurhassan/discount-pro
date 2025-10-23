// src/components/common/ErrorMessage.jsx
import { Link, useRouteError } from 'react-router';

const ErrorMessage = ({
    errorCode = 404,
    title = "Page Not Found",
    message = "Oops! The discount you're looking for seems to have expired.",
    showRetry = true
}) => {
    // If using with React Router error boundary
    const routeError = useRouteError();
    const displayError = routeError || { status: errorCode, statusText: title };

    // Error code specific configurations
    const errorConfigs = {
        404: {
            emoji: "🔍",
            title: "Page Not Found",
            message: "The coupon page you're looking for has been used or doesn't exist.",
            color: "amber"
        },
        500: {
            emoji: "⚡",
            title: "Server Error",
            message: "Our servers are taking a coffee break. Please try again soon!",
            color: "orange"
        },
        403: {
            emoji: "🔒",
            title: "Access Denied",
            message: "This exclusive deal is for members only. Please log in to continue.",
            color: "red"
        },
        default: {
            emoji: "😵",
            title: "Something Went Wrong",
            message: "We encountered an unexpected error while fetching your deals.",
            color: "gray"
        }
    };

    const config = errorConfigs[displayError.status] || errorConfigs.default;

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center p-6">
            <div className="max-w-2xl w-full text-center">
                {/* Animated Error Icon */}
                <div className="relative mb-8">
                    <div className="text-8xl mb-4 animate-bounce">
                        {config.emoji}
                    </div>

                    {/* Floating discount tags */}
                    <div className="absolute -top-4 -left-4 bg-red-500 text-amber-50 px-3 py-1 rounded-full text-sm rotate-12 animate-pulse">
                        -50%
                    </div>
                    <div className="absolute -top-2 -right-4 bg-green-500 text-amber-50 px-3 py-1 rounded-full text-sm -rotate-12 animate-pulse">
                        SALE
                    </div>
                    <div className="absolute -bottom-4 left-1/4 bg-blue-500 text-amber-50 px-3 py-1 rounded-full text-sm rotate-6 animate-pulse">
                        OFFER
                    </div>
                </div>

                {/* Error Code */}
                <div className={`text-6xl font-bold text-${config.color}-600 mb-4`}>
                    {displayError.status || errorCode}
                </div>

                {/* Error Title */}
                <h1 className="text-3xl font-bold text-gray-800 mb-4">
                    {config.title}
                </h1>

                {/* Error Message */}
                <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto leading-relaxed">
                    {displayError.statusText || config.message}
                </p>

                {/* Technical Details (for development) */}
                {process.env.NODE_ENV === 'development' && routeError && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-left max-w-md mx-auto">
                        <h3 className="font-semibold text-red-800 mb-2">Development Error:</h3>
                        <p className="text-red-600 text-sm font-mono">
                            {routeError.message || routeError.toString()}
                        </p>
                    </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                    {/* Go Home Button */}
                    <Link
                        to="/"
                        className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-amber-50 px-8 transform transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                    >
                        🏠 Back to Home
                    </Link>

                    {/* Retry Button */}
                    {showRetry && (
                        <button
                            onClick={() => window.location.reload()}
                            className="btn btn-outline border-amber-500 text-amber-600 hover:bg-amber-50 px-8 transform transition-all duration-300 hover:scale-105"
                        >
                            🔄 Try Again
                        </button>
                    )}

                    {/* Browse Brands Button */}
                    <Link
                        to="/brands"
                        className="btn bg-gradient-to-r from-orange-500 to-red-500 border-0 text-amber-50 px-8 transform transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                    >
                        🛍️ Browse Brands
                    </Link>
                </div>

                {/* Helpful Suggestions */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg max-w-md mx-auto">
                    <h3 className="font-semibold text-amber-800 mb-3">While you're here...</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                        <Link to="/brands" className="text-amber-600 hover:text-amber-700 transition-colors">
                            🔥 Hot Deals
                        </Link>
                        <Link to="/" className="text-amber-600 hover:text-amber-700 transition-colors">
                            🎯 Top Brands
                        </Link>
                        <Link to="/" className="text-amber-600 hover:text-amber-700 transition-colors">
                            ⭐ Featured Coupons
                        </Link>
                        <Link to="/" className="text-amber-600 hover:text-amber-700 transition-colors">
                            💰 Daily Offers
                        </Link>
                    </div>
                </div>

                {/* Contact Support */}
                <div className="mt-8 text-center">
                    <p className="text-gray-500 text-sm">
                        Need help?{' '}
                        <button className="link link-amber-500 hover:text-amber-600">
                            Contact our support team
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

// Specific error Components for different scenarios
export const NotFoundError = () => (
    <ErrorMessage
        errorCode={404}
        title="Deal Not Found"
        message="The coupon or brand you're looking for might have expired or been moved."
    />
);

export const ServerError = () => (
    <ErrorMessage
        errorCode={500}
        title="Server Busy"
        message="Our discount servers are working hard! Please try again in a moment."
    />
);

export const AccessError = () => (
    <ErrorMessage
        errorCode={403}
        title="Members Only"
        message="This exclusive deal requires you to be logged in. Sign up for free!"
        showRetry={false}
    />
);

export default ErrorMessage;