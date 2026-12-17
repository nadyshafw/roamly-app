import { useNavigate } from "react-router";

function Navbar() {
    const navigate = useNavigate();

    function handleLogout() {
        localStorage.clear();
        navigate("/login");
    }

    return (
        <nav className="sticky top-0 z-50">
            <div className="flex w-full border border-[#EEF0E9] justify-between bg-[#DDE2D5] px-10 py-5">
                <h1 className="text-[#354638] font-serif font-semibold text-2xl">ROAMLY</h1>
                <button
                    onClick={handleLogout}
                    type="button"
                    className="bg-[#66745D] text-white rounded-lg px-3 py-2 hover:bg-[#354638] transition duration-150"
                >
                    Log Out ➜]
                </button>
            </div>
        </nav>

    );
}

export default Navbar;