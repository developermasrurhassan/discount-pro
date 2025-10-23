import moment from 'moment';
import logo from '../../../public/images/disconut pro.png'
import { Link } from 'react-router';
import { FaFacebook, FaInstagram, FaXTwitter, FaYoutube } from 'react-icons/fa6';

const Footer = () => {
    return (
        <div>
            <footer className="footer footer-horizontal bg-base-200 text-base-content  mx-sm:justify-between px-5 md:px-10 py-4 md:p-10">
                <nav>
                    <h6 className="footer-title">Services</h6>
                    <Link className="link link-hover">Branding</Link>
                    <Link className="link link-hover">Design</Link>
                    <Link className="link link-hover">Marketing</Link>
                    <Link className="link link-hover">Advertisement</Link>
                </nav>
                <nav>
                    <h6 className="footer-title">Company</h6>
                    <Link className="link link-hover">About us</Link>
                    <Link className="link link-hover">Contact</Link>
                    <Link className="link link-hover">Jobs</Link>
                    <Link className="link link-hover">Press kit</Link>
                </nav>
                <nav>
                    <h6 className="footer-title">Legal</h6>
                    <Link className="link link-hover">Terms of use</Link>
                    <Link className="link link-hover">Privacy policy</Link>
                    <Link className="link link-hover">Cookie policy</Link>
                </nav>
            </footer>
            <footer className="footer bg-base-200 text-base-content border-base-300 border-t px-2 md:px-10 py-4 flex justify-between">
                <aside className=" items-center">
                    <img className='w-30 md:w-40' src={logo} alt="" />
                    <p>
                        All rights reserved © {moment().format("YYYY")}
                    </p>
                </aside>
                <nav className="md:place-self-center md:justify-self-end">
                    <div className="grid grid-flow-col gap-5 items-center">
                        <Link>
                            <FaFacebook className="fill-current w-7 h-7" />
                        </Link>
                        <Link>
                            <FaYoutube className="fill-current w-7 h-7" />
                        </Link>
                        <Link>
                            <FaInstagram className="fill-current w-7 h-7" />
                        </Link>
                        <Link>
                            <FaXTwitter className="fill-current w-7 h-7" />
                        </Link>



                    </div>
                </nav>
            </footer>
        </div>
    );
};

export default Footer;