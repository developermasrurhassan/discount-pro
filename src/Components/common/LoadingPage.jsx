// src/components/common/LoadingPage.jsx
import logo from "../../../public/images/disconut pro.png";
const LoadingPage = ({ message = "Loading amazing discounts..." }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex flex-col items-center justify-center p-6">
      {/* Animated Logo */}
      <div className="relative mb-2">
        {/* Outer rotating circle */}
        <div className="w-40 h-40 border-4 border-amber-200 border-t-amber-500 rounded-full  animate-spin"></div>

        {/* Inner logo */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-30 h-30  rounded-2xl flex items-center justify-center ">
            <img className="w-full " src={logo}></img>
          </div>
        </div>
      </div>

      {/* Website Title */}
      <h1 className="text-5xl font-bold text-amber-800 mb-4 text-center">
        Discount <span className="text-orange-600">Pro</span>
      </h1>

      {/* Loading Message */}
      <p className="text-amber-600 text-lg mb-8 text-center">{message}</p>

      {/* Animated Progress Dots */}
      <div className="flex space-x-2 mb-12">
        <div className="w-3 h-3 bg-amber-400 rounded-full animate-bounce"></div>
        <div className="w-3 h-3 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-3 h-3 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
      </div>

      {/* Loading Stats - Shows what's being loaded */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg max-w-md w-full">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-amber-700">Hot Deals</span>
            <div className="w-20 bg-amber-200 rounded-full h-2">
              <div className="bg-amber-500 h-2 rounded-full animate-pulse w-3/4"></div>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-amber-700">Brand Coupons</span>
            <div className="w-20 bg-amber-200 rounded-full h-2">
              <div className="bg-orange-500 h-2 rounded-full animate-pulse w-1/2" style={{ animationDelay: '0.5s' }}></div>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-amber-700">Exclusive Offers</span>
            <div className="w-20 bg-amber-200 rounded-full h-2">
              <div className="bg-red-500 h-2 rounded-full animate-pulse w-5/6" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Fun Facts Section */}
      <div className="mt-8 text-center">
        <p className="text-amber-500 text-sm">
          💡 Did you know? Our users save an average of ৳1,500 monthly!
        </p>
      </div>
    </div>
  );
};

// Specific loading Components for different scenarios
export const BrandLoading = () => (
  <LoadingPage message="Discovering the best brand deals for you..." />
);

export const CouponLoading = () => (
  <LoadingPage message="Unlocking exclusive coupon codes..." />
);

export const AuthLoading = () => (
  <LoadingPage message="Securing your account access..." />
);

export default LoadingPage;