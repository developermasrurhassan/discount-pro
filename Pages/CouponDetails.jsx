import { useState } from 'react';
import { useLoaderData, Link } from 'react-router';
import { Slide, toast } from 'react-toastify';

const CouponDetails = () => {
    const { coupon } = useLoaderData();
    const [copy, setCopy] = useState(true);



    // Handle case where coupon is empty
    if (!coupon || !coupon.coupon_code) {
        return (
            <div className="max-w-4xl mx-auto p-4">
                <Link to="/brands" className="btn btn-ghost mb-4">
                    ← Back to Brands
                </Link>
                <div className="alert alert-error">
                    <div>
                        <span>Coupon not found!</span>
                    </div>
                </div>
            </div>
        );
    }

    const handleCopyCode = () => {
        navigator.clipboard.writeText(coupon.coupon_code);


        toast.success(`Coupon code ${coupon.coupon_code} copied to clipboard!`, {
            position: "top-center",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            transition: Slide,
        });
        setCopy(false);
        setTimeout(() => {
            setCopy(true);
        }, 3000);
    };

    return (
        <div className="max-w-4xl mx-auto p-4" data-aos="zoom-out-up" data-aos-duration="1500">
            {/* Header with Back Button */}
            <div className="mb-6">
                <Link to="/brands" className="btn btn-ghost mb-4">
                    ← Back to Brands
                </Link>

                <div className="bg-gradient-to-r from-base-content to-base-300 text-amber-50 rounded-lg p-6">
                    <h1 className="text-3xl font-bold mb-2">{coupon.coupon_code}</h1>
                    <p className="text-lg opacity-90">{coupon.description}</p>
                </div>
            </div>

            {/* Coupon Details Card */}
            <div className="card bg-base-100 shadow-xl mb-6">
                <div className="card-body">
                    {/* Coupon Code Section */}
                    <div className="text-center mb-6">
                        <div className="inline-block border-4 border-dashed border-primary rounded-lg p-6 bg-base-200">
                            <p className="text-sm text-gray-600 mb-2">Your Coupon Code</p>
                            <h2 className="text-4xl font-bold text-primary font-mono">
                                {coupon.coupon_code}
                            </h2>
                        </div>
                    </div>

                    {/* Copy Code Button */}
                    <div className="text-center mb-6">


                        {
                            copy ? (
                                <button
                                    className="btn bg-base-content text-amber-50 hover:border-base-content hover:text-base-content hover:bg-transparent btn-lg"
                                    onClick={handleCopyCode}
                                >
                                    📋 Copy Coupon Code
                                </button>
                            ) : (
                                <button
                                    className="btn bg-base-content text-amber-50 hover:border-base-content hover:text-base-content hover:bg-transparent btn-lg"
                                    onClick={handleCopyCode}
                                >
                                    📋 Copied Coupon Code
                                </button>
                            )


                        }

                    </div>

                    {/* Coupon Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="bg-base-200 rounded-lg p-4">
                            <h3 className="font-semibold text-lg mb-2">💡 How to Use</h3>
                            <ol className="list-decimal list-inside space-y-1 text-sm">
                                <li>Visit the store website</li>
                                <li>Add products to your cart</li>
                                <li>Paste this code at checkout</li>
                                <li>Enjoy your discount!</li>
                            </ol>
                        </div>

                        <div className="bg-base-200 rounded-lg p-4">
                            <h3 className="font-semibold text-lg mb-2">📝 Terms & Conditions</h3>
                            <ul className="space-y-1 text-sm">
                                <li>• {coupon.condition}</li>
                                <li>• Valid until: {coupon.expiry_date}</li>
                                <li>• {coupon.coupon_type}</li>
                                <li>• One use per customer</li>
                            </ul>
                        </div>
                    </div>

                    {/* Detailed Information */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-base-200 rounded">
                            <span className="font-semibold">Coupon Type:</span>
                            <span className="badge bg-base-content text-amber-50  ">{coupon.coupon_type}</span>
                        </div>

                        <div className="flex justify-between items-center p-3 bg-base-200 rounded">
                            <span className="font-semibold">Expiry Date:</span>
                            <span className="text-warning">{coupon.expiry_date}</span>
                        </div>

                        <div className="flex justify-between items-center p-3 bg-base-200 rounded">
                            <span className="font-semibold">Condition:</span>
                            <span className="text-right">{coupon.condition}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-center">
                <button
                    onClick={handleCopyCode}
                    className="btn hover:bg-base-content hover:text-amber-50 border-base-content"
                >
                    Copy Code Again
                </button>

                <Link
                    to={coupon.brand?.shop_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn bg-base-content text-amber-50 hover:border-base-content hover:text-base-content hover:bg-transparent "
                >
                    🛒 Go to Store
                </Link>

                <Link to="/brands" className="btn hover:bg-base-content hover:text-amber-50 border-base-content">
                    Find More Coupons
                </Link>
            </div>

            {/* Reminder */}
            <div className="alert bg-base-300 mt-6">
                <div>
                    <span>💡 Remember to apply this code at checkout to get your discount!</span>
                </div>
            </div>
        </div>
    );
};

export default CouponDetails;