

const StepOne = () => {
    return (
        <div className="grid grid-cols-3 gap-3 w-10/12 mx-auto justify-center items-center py-10">
            <div className="cart-1">
                <div className="bg-amber-50">
                    <img className="w-24 h-24 items-center " src="../../assets/rocket.png" alt="" />
                    <h3 className="text-xl font-bold">Create Account</h3>
                    <p>Sign up for free in seconds. No credit card required to get started.</p>
                </div>
            </div>
            <div className="cart-2">
                <div className="bg-amber-50">
                    <img className="w-24 h-24 items-center " src="../../assets/vite.svg" alt="" />
                    <h3  className="text-xl font-bold">Choose Products</h3>
                    Browse our catalog and select the tools that fit your needs
                </div>
            </div>
            <div className="cart-3 bg-amber-50">
                <img className="w-24 h-24 items-center" src="../../assets/user.png" alt="" />
                <h3  className="text-xl font-bold">Start Creating</h3>
                <p>Download and start using your premium tools immediately.</p>
            </div>
        </div>
)};

export default StepOne;

