

const Navbar = () => {
    return (
        <div className="flex justify-between items-center">
            <h2>DigiTools</h2>

            <div className="flex gap-2 justify-between items-center">
                <a href="#">Products</a>
                <a href="#">Features</a>
                <a href="#">Pricing</a>
                <a href="#">Testimonials</a>
                <a href="#">FAQ</a>
            </div>

            <div className="flex gap-2 justify-between items-center">
                <p>Login</p>
                <button className="btn btn-primary rounded-full">Get Started</button>
            </div>
        </div>
    );
};

export default Navbar;