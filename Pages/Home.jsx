import Slider from "../src/Components/common/Slider.jsx"
import LoadingPage from "../src/Components/common/LoadingPage.jsx";
import { useContext } from "react";
import { AuthContext } from "../services/AuthProvider.jsx";

const Home = () => {
    const { loading } = useContext(AuthContext);

    if (loading) {
        return <LoadingPage />;
    }

    return (
        <div>
            <section data-aos="zoom-in-up" className="my-30">
                <Slider />
            </section>
        </div>
    );
};

export default Home;