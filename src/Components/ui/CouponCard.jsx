import { useState } from 'react';
import { Link } from 'react-router';
import { Slide, toast } from 'react-toastify';

const CouponCard = ({ coupon, brand }) => {
    const [copy, setCopy] = useState(true);

    // FIXED: Copy code functionality
    const handleCopyCode = () => {
        navigator.clipboard.writeText(coupon.coupon_code)
            .then(() => {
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
            })
            .catch(err => {
                console.error('Failed to copy: ', err);
                // Fallback for older browsers
                const textArea = document.createElement('textarea');
                textArea.value = coupon.coupon_code;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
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
            });
    };

    return (
        <div className="card bg-base-100 shadow-sm border-2 border-dashed border-primary">
            <div className="card-body">
                {/* Coupon Header */}
                <div className="flex justify-between items-start mb-3">
                    <div>
                        <h3 className="card-title text-lg">{brand.brand_name}</h3>
                        <p className="text-sm text-gray-600">{coupon.coupon_type}</p>
                    </div>
                    <div className="badge bg-base-content text-amber-50 py-4">{coupon.coupon_code}</div>
                </div>

                {/* Coupon Description */}
                <p className="text-sm mb-3">{coupon.description}</p>

                {/* Coupon Conditions */}
                <div className="space-y-1 mb-4">
                    <p className="text-xs"><strong>Condition:</strong> {coupon.condition}</p>
                    <p className="text-xs"><strong>Expires:</strong> {coupon.expiry_date}</p>
                </div>

                {/* Action Buttons */}
                <div className="card-actions justify-between">
                    {
                        copy ? (
                            <button
                                className="btn bg-base-content text-amber-50 hover:border-base-content hover:text-base-content hover:bg-transparent btn-sm"
                                onClick={handleCopyCode}
                            >
                                Copy Code
                            </button>
                        ) : (
                            <button
                                className="btn bg-base-content text-amber-50 hover:border-base-content hover:text-base-content hover:bg-transparent btn-sm"
                                onClick={handleCopyCode}
                            >
                                Copied!
                            </button>
                        )


                    }
                    <Link
                        to={`/coupon/${coupon.coupon_code}`}
                        className="btn hover:bg-base-content hover:text-amber-50 border-base-content btn-sm"
                    >
                        Details
                    </Link>
                </div>
            </div>
        </div >
    );
};

export default CouponCard;