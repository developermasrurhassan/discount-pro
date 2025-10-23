import { useLoaderData } from 'react-router';
import LoadingPage from '../src/Components/common/LoadingPage';
import BrandCard from '../src/components/ui/BrandCard';

const Brands = () => {
    const { brands } = useLoaderData();

    // If brands is undefined or null, show loading
    if (!brands) {
        return <LoadingPage />;
    }

    return (
        <div className="max-w-5xl mx-auto p-4" data-aos="zoom-out-up">
            <h2 className="text-3xl font-bold mb-4">Brands</h2>

            {brands.length === 0 ? (
                <p>No brands found</p>
            ) : (
                brands.map(brand => (
                    <BrandCard key={brand._id} brand={brand}></BrandCard>
                ))
            )}
        </div>
    );
};

export default Brands;