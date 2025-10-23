import { Link } from 'react-router';
import CouponCard from './CouponCard';

const BrandCard = ({ brand }) => {
    return (
        <div className="card bg-base-100 shadow-sm mb-6">
            {/* Brand Header */}
            <div className="flex items-center p-4 bg-gray-50">
                <figure className="w-12 h-12 mr-4">
                    <img
                        src={brand.brand_logo}
                        alt={brand.brand_name}
                        className="w-full h-full object-contain" />
                </figure>
                <div>
                    <h2 className="card-title text-xl">{brand.brand_name}</h2>
                    <div className="flex items-center gap-2">
                        <span className="badge badge-secondary">{brand.rating} ★</span>
                        <span className="badge badge-outline">{brand.category}</span>
                        {brand.isSaleOn && <span className="badge badge-accent">Sale ON</span>}
                    </div>
                </div>
            </div>

            <div className="card-body">
                <p className="mb-4">{brand.description}</p>

                {/* Coupons Section */}
                <div className="mb-4">
                    <h3 className="font-semibold mb-2">Available Coupons ({brand.coupons?.length || 0})</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {brand.coupons?.slice(0, 2).map(coupon => (
                            <CouponCard key={coupon.coupon_code} coupon={coupon} brand={brand} />
                        ))}
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="card-actions justify-between">
                    <Link
                        to={brand.shop_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn  bg-base-content text-amber-50 hover:border-base-content hover:text-base-content hover:bg-transparent "
                    >
                        Visit Shop
                    </Link>
                    <Link
                        to={`/brand/${brand._id}`}
                        className="btn hover:bg-base-content hover:text-amber-50 border-base-content"
                    >
                        View All Coupons ({brand.coupons?.length || 0})
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default BrandCard;