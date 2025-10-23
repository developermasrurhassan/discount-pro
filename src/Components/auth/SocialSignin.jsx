import { FaFacebook, FaGoogle } from "react-icons/fa6";
import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../../../services/AuthProvider";

const SocialSignin = () => {
    const [error, setError] = useState('') // FIXED: Correct useState usage
    const { setUser, googleSignIn, FacebookSignIn } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleGoogleSignIn = () => {
        googleSignIn()
            .then((result) => {
                const user = result.user;
                setUser(user);
                navigate('/');
            })
            .catch((error) => {
                setError(error.message);
            });
    }

    const handleFacebookLogin = () => {
        FacebookSignIn()
            .then((result) => {
                const user = result.user;
                setUser(user);
                navigate('/');
            })
            .catch((error) => {
                setError(error.message);
            });
    };

    return (
        <div className="mt-6 grid grid-cols-2 gap-3">
            {error && <p className="text-red-500 col-span-2 text-center">{error}</p>}
            <button onClick={handleGoogleSignIn} className="btn btn-outline w-full">
                <FaGoogle className="w-5 h-5" /> Google
            </button>
            <button onClick={handleFacebookLogin} className="btn btn-outline w-full">
                <FaFacebook className="w-5 h-5" /> Facebook
            </button>
        </div>
    );
};

export default SocialSignin;