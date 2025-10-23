import { createBrowserRouter, Navigate } from 'react-router';
import Home from '../Pages/Home';
import ErrorMessage from '../src/Components/common/ErrorMessage';
import Brands from '../Pages/Brands';
import Coupons from '../Pages/Coupons';
import PrivateRoutes from './PrivateRoutes';
import CouponDetails from '../Pages/CouponDetails';
import Login from '../src/Components/auth/Login';
import Signup from '../src/Components/auth/SignUp';
import AuthProvider from '../services/AuthProvider';
import BrandsDetails from '../Pages/BrandsDetails';
import UpdateProfile from '../Pages/UpdateProfile';
import Profile from '../Pages/Profile';
import AboutDev from '../Pages/AboutDev';
import ForgetPassword from '../src/Components/auth/ForgetPassword';
import AuthLayout from '../src/Components/layout/AuthLayout';
import Root from '../Pages/Root';


const Routes = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorMessage />,
    children: [

      {
        path: "/",
        element: <Home />
      },
      {
        path: "/brands",
        element: <Brands />,
        loader: async () => {
          try {
            const response = await fetch('/brand.json');
            if (!response.ok) {
              throw new Error('Failed to fetch data');
            }
            const data = await response.json();


            return {
              brands: Array.isArray(data) ? data : []
            };
          } catch (error) {
            console.error('Loader error:', error);
            return { brands: [] };
          }
        },
      },

      {
        path: "/coupons",
        element: <Coupons />,
        loader: async () => {
          try {
            const response = await fetch('/brand.json');
            if (!response.ok) {
              throw new Error('Failed to fetch data');
            }
            const data = await response.json();

            return {
              brands: Array.isArray(data) ? data : []
            };
          } catch (error) {
            console.error('Loader error:', error);
            return { brands: [] };
          }
        },
      },
      {
        path: "/brand/:id",
        element: <PrivateRoutes><BrandsDetails /></PrivateRoutes>,
        /*************  ✨ Windsurf Command ⭐  *************/
        /**
         * Fetches the brand data from the JSON file and returns the brand object
         * corresponding to the given id.
         * If the brand is not found, it throws an error.
         * If an error occurs while fetching the data, it logs the error and returns
         * an object with a null brand.
         *
         * @param {Object} params - The params object containing the id of the brand to fetch.
         * @returns {Object} - The object containing the brand data or null if an error occurs.
         */
        /*******  4cb48757-3d03-473d-a55d-74390b7525a8  *******/
        loader: async ({ params }) => {
          try {
            const response = await fetch('/brand.json');
            const brands = await response.json();

            const brand = brands.find(b => b._id === params.id);

            if (brand) {
              return { brand };
            } else {
              throw new Error('Brand not found');
            }
          } catch (error) {
            console.error('Loader error:', error);
            return { brand: null };
          }
        },
      },
      {
        path: "/coupon/:couponCode",
        element: <PrivateRoutes><CouponDetails /></PrivateRoutes>,
        loader: async ({ params }) => {
          try {
            const response = await fetch('/brand.json');
            const brands = await response.json();

            let foundCoupon = null;
            let foundBrand = null;

            // Search through all brands and coupons
            for (const brand of brands) {
              if (brand.coupons && Array.isArray(brand.coupons)) {
                for (const coupon of brand.coupons) {
                  if (coupon.coupon_code === params.couponCode) {
                    foundCoupon = coupon;
                    foundBrand = brand;
                    break;
                  }
                }
              }
              if (foundCoupon) break;
            }

            if (foundCoupon && foundBrand) {
              return { coupon: { ...foundCoupon, brand: foundBrand } };
            } else {
              throw new Error('Coupon not found');
            }
          } catch (error) {
            console.error('Loader error:', error);
            return { coupon: null };
          }
        },
      },

      {
        path: "",
        element: <Navigate to="/" replace />
      },

      {
        path: "/aboutdev",
        element: <AboutDev />,
      },
    ],
  },


  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "/auth/login",
        element: <Login />,
      },
      {
        path: "/auth/signup",
        element: <Signup />,
      },
      {
        path: "/auth/forget-password",
        element: <ForgetPassword />,
      },

      {
        path: "/auth/my-profile",
        element: <PrivateRoutes><Profile /></PrivateRoutes>,
      },
      {
        path: "/auth/update-profile",
        element: <PrivateRoutes><UpdateProfile /></PrivateRoutes>,
      },
    ]
  },


  // FIXED: Added missing routes from navbar

  {
    path: "*",
    element: <ErrorMessage />,
  },
]);

export default Routes;