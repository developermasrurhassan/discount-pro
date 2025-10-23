import { Link } from 'react-router';
import { FaGithub, FaLinkedin, FaEnvelope, FaCode, FaHeart } from 'react-icons/fa';
import developer from '../public/images/20240711_161624.jpg';
import { useEffect, useState } from 'react';
import LoadingPage from '../src/Components/common/LoadingPage';
import { FaFacebook } from 'react-icons/fa6';

const AboutDev = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(false)


    }, []);

    // FIXED: Loading check should be at the top level
    if (loading) {
        return <LoadingPage />;
    }

    return (
        <div className="min-h-screen bg-base-100 py-12">
            <div className="max-w-4xl mx-auto px-4">
                {/* Header Section */}
                <div className="text-center mb-12" data-aos="fade-up"
                    data-aos-duration="3000">
                    <h1 className="text-4xl font-bold text-base-content mb-4">
                        About the Developer
                    </h1>
                    <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
                        Passionate developer crafting digital experiences that make a difference
                    </p>
                </div>

                {/* Developer Profile Card */}
                <div className="card bg-base-200 shadow-xl mb-8">
                    <div className="card-body" data-aos="fade-left"
                        data-aos-duration="3000">
                        <div className="flex flex-col md:flex-row items-center gap-8" >
                            {/* Developer Avatar */}
                            <div className="avatar">
                                <div className="w-32 h-32 rounded-full bg-primary flex items-center justify-center overflow-hidden">
                                    <img
                                        src={developer}
                                        alt="Yusuf Mollah"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>

                            {/* Developer Info */}
                            <div className="flex-1 text-center md:text-left">
                                <h2 className="text-2xl font-bold text-base-content mb-2">
                                    Yusuf Mollah: the ultimate developer
                                </h2>
                                <p className="text-base-content/70 mb-4">
                                    Full Stack Developer (MERN)
                                </p>
                                <p className="text-base-content mb-4">
                                    Passionate about creating user-friendly applications that solve real-world problems.
                                    With expertise in modern web technologies and a keen eye for design.
                                </p>

                                {/* Skills */}
                                <div className="flex flex-wrap gap-2 mb-4 justify-center md:justify-start">
                                    <span className="badge badge-primary">React</span>
                                    <span className="badge badge-secondary">JavaScript</span>
                                    <span className="badge badge-accent">Firebase</span>
                                    <span className="badge badge-primary">Tailwind CSS</span>
                                    <span className="badge badge-secondary">Node.js</span>
                                    <span className="badge badge-accent">MongoDB</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Project Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8" data-aos="fade-up"
                    data-aos-duration="3000">
                    {/* Project Info Card */}
                    <div className="card bg-base-200 shadow-lg">
                        <div className="card-body">
                            <h3 className="card-title text-lg mb-4 flex items-center gap-2">
                                <FaCode className="text-primary" />
                                About Discount Pro
                            </h3>
                            <div className="space-y-3">
                                <p className="text-base-content">
                                    <strong>Discount Pro</strong> is a comprehensive coupon and discount platform
                                    designed to help users save money while shopping from their favorite brands.
                                </p>
                                <ul className="list-disc list-inside space-y-1 text-base-content/80">
                                    <li>Discover exclusive coupons and deals</li>
                                    <li>Browse popular brands and categories</li>
                                    <li>Save money with one-click copy codes</li>
                                    <li>User-friendly authentication system</li>
                                    <li>Responsive design for all devices</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Tech Stack Card */}
                    <div className="card bg-base-200 shadow-lg" data-aos="fade-up"
                        data-aos-duration="3000">
                        <div className="card-body">
                            <h3 className="card-title text-lg mb-4 flex items-center gap-2">
                                <FaHeart className="text-red-500" />
                                Built With Love Using
                            </h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <span>Frontend Framework</span>
                                    <span className="badge badge-outline">React.js</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span>Routing</span>
                                    <span className="badge badge-outline">React Router</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span>Authentication</span>
                                    <span className="badge badge-outline">Firebase Auth</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span>Styling</span>
                                    <span className="badge badge-outline">Tailwind CSS + DaisyUI</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span>Icons</span>
                                    <span className="badge badge-outline">React Icons</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span>Backend</span>
                                    <span className="badge badge-outline">Firebase</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Features Section */}
                <div className="card bg-base-200 shadow-lg mb-8" data-aos="fade-left"
                    data-aos-duration="3000">
                    <div className="card-body">
                        <h3 className="card-title text-lg mb-6 text-center">Key Features Implemented</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="text-center p-4 bg-base-100 rounded-lg">
                                <div className="text-2xl mb-2">🔐</div>
                                <h4 className="font-semibold mb-2">Secure Authentication</h4>
                                <p className="text-sm text-base-content/70">
                                    Email/password and social login with Firebase
                                </p>
                            </div>
                            <div className="text-center p-4 bg-base-100 rounded-lg">
                                <div className="text-2xl mb-2">🎯</div>
                                <h4 className="font-semibold mb-2">Smart Coupon System</h4>
                                <p className="text-sm text-base-content/70">
                                    One-click copy codes and detailed coupon information
                                </p>
                            </div>
                            <div className="text-center p-4 bg-base-100 rounded-lg">
                                <div className="text-2xl mb-2">📱</div>
                                <h4 className="font-semibold mb-2">Responsive Design</h4>
                                <p className="text-sm text-base-content/70">
                                    Works perfectly on all devices and screen sizes
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact & Links */}
                <div className="card bg-base-200 shadow-lg" data-aos="fade-right"
                    data-aos-duration="3000">
                    <div className="card-body">
                        <h3 className="card-title text-lg mb-6 text-center">Get In Touch</h3>
                        <div className="flex justify-center gap-6 mb-6">
                            <Link
                                to="https://github.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-ghost btn-circle text-2xl hover:text-primary transition-colors"
                                title="GitHub"
                            >
                                <FaGithub />
                            </Link>
                            <Link
                                to="https://www.facebook.com/yousuf.mollah.9210"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-ghost btn-circle text-2xl hover:text-primary transition-colors"
                                title="LinkedIn"
                            >
                                <FaFacebook />
                            </Link>
                            <Link
                                to="https://mail.google.com/mail/u/0/"
                                className="btn btn-ghost btn-circle text-2xl hover:text-primary transition-colors"
                                title="Email"
                            >
                                <FaEnvelope />
                            </Link>
                        </div>

                        <div className="text-center">
                            <p className="text-base-content/70 mb-4">
                                Interested in collaboration or have questions about the project?
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/brands" className="btn btn-primary">
                                    Explore Brands
                                </Link>
                                <Link to="/coupons" className="btn btn-outline">
                                    View All Coupons
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Note */}
                <div className="text-center mt-8">
                    <p className="text-base-content/60 text-sm">
                        Made with ❤️ using React.js and modern web technologies
                    </p>

                </div>
            </div>
        </div>
    );
};

export default AboutDev;