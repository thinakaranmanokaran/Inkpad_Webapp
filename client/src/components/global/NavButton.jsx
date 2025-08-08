// NavButton.jsx
import { Link } from "react-router-dom";

export default function NavButton({ as = "link", to, onClick, children, extraClasses = "" }) {
    const baseClasses =
        "border-l-1 h-18 flex items-center w-40 justify-center transition-colors duration-500 hover:text-light cursor-pointer before:w-full before:h-full before:absolute peer relative z-20";

    if (as === "button") {
        return (
            <div className="relative w-fit h-fit overflow-y-hidden">
                <button
                    onClick={onClick}
                    className={`${baseClasses} ${extraClasses}`}
                >
                    {children}
                </button>
                <span className="absolute top-0 translate-y-[100%] w-40 h-18 bg-dark peer-hover:-translate-y-0 left-0 transition-transform duration-500"></span>
            </div>
        );
    }

    // Link version with same wrapper + hover animation
    return (
        <div className="relative w-fit h-fit overflow-y-hidden">
            <Link
                to={to}
                className={`${baseClasses} ${extraClasses}`}
            >
                {children}
            </Link>
            <span className="absolute top-0 translate-y-[100%] w-40 h-18 bg-dark peer-hover:-translate-y-0 left-0 transition-transform duration-500"></span>
        </div>
    );
}
