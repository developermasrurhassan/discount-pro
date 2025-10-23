import React from 'react';
import { useLoaderData, Link } from 'react-router';
import CouponCard from '../src/components/ui/CouponCard';

const BrandsDetails = () => {
    const { brand } = useLoaderData();



    return (
        <div className="max-w-6xl mx-auto p-4" data-aos="zoom-out-up" data-aos-duration="1500">
            {/* Brand Header */}
            <div className="bg-base-200 rounded-lg p-6 mb-6">
                <div className="flex items-center gap-4">
                    <img
                        src={brand.brand_logo}
                        alt={brand.brand_name}
                        className="w-20 h-20 object-contain"
                    />
                    <div>
                        <h1 className="text-3xl font-bold">{brand.brand_name}</h1>
                        <p className="text-lg">{brand.description}</p>
                        <div className="flex gap-2 mt-2">
                            <span className="badge badge-secondary">{brand.rating} ★ Rating</span>
                            <span className="badge badge-outline">{brand.category}</span>
                            {brand.isSaleOn && <span className="badge badge-accent">SALE ON</span>}
                        </div>
                    </div>
                </div>
            </div>

            {/* Back Button */}
            <Link to="/brands" className="btn btn-ghost mb-6">
                ← Back to Brands
            </Link>

            {/* All Coupons Section */}
            <div className="mb-6">
                <h2 className="text-2xl font-bold mb-4">
                    All Coupons ({brand.coupons?.length || 0})
                </h2>

                {!brand.coupons || brand.coupons.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">No coupons available</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {brand.coupons.map(coupon => (
                            <CouponCard key={coupon.coupon_code} coupon={coupon} brand={brand} />
                        ))}
                    </div>
                )}
            </div>

            {/* Shop Link */}
            <div className="text-center mt-8">
                <Link
                    to={brand.shop_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-lg"
                >
                    🛒 Visit {brand.brand_name} Store
                </Link>
            </div>
        </div>
    );
};

export default BrandsDetails;