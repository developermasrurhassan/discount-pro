import React from 'react';
import { useLoaderData } from 'react-router';
import LoadingPage from '../src/Components/common/LoadingPage';
import CouponCard from '../src/components/ui/CouponCard';

const Coupons = () => {
    const { brands } = useLoaderData();

    // FIXED: Better loading and error handling
    if (!brands) {
        return <LoadingPage />;
    }

    // Get all coupons from all brands
    const allCoupons = brands.flatMap(brand =>
        (brand.coupons && Array.isArray(brand.coupons))
            ? brand.coupons.map(coupon => ({ ...coupon, brand }))
            : []
    );


    return (
        <div className="max-w-7xl mx-auto mt-40 p-4" data-aos="zoom-out-down">

            {allCoupons.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No coupons found</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {allCoupons.map(coupon => (
                        <CouponCard
                            key={`${coupon.brand?._id}-${coupon.coupon_code}`}
                            coupon={coupon}
                            brand={coupon.brand}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Coupons;