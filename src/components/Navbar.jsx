import { useEffect } from "react"
import logo from "../assets/kpFavicon.png"

export const Navbar = ({menuOpen, setMenuOpen}) => {
    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        if (!menuOpen) return;
        const onKeyDown = (e) => {
            if (e.key === "Escape") setMenuOpen(false);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [menuOpen, setMenuOpen]);

    const linkClass = "text-gray-300 hover:text-white transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400";
    return (
        <nav aria-label="Main" className= "fixed top-0 w-full z-40 bg-[rgba(10, 10, 10, 0.8)] backdrop-blur-lg border-b border-white/10 shadow-lg">
            <div className="max-w-5xl mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <a href="#home" aria-label="Kieran Paauwe, back to top" className="font-mono text-xl font-bold text-white flex rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400">
                        <img src={logo} alt=""
                                             className='h-10 w-10 rounded-full text-center'/>
                    </a>

                    <button
                        type="button"
                        className="w-7 h-7 relative cursor-pointer z-40 md:hidden text-white text-xl leading-none rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        >
                        <span aria-hidden="true">&#9776;</span>
                    </button>

                    <div className="hidden md:flex items-center space-x-8">
                        <a href="#home" 
                            className={linkClass}>
                            Home
                        </a>
                        <a href="#about" 
                            className={linkClass}>
                            About
                        </a>
                        <a href="#projects" 
                            className={linkClass}>
                            Projects
                        </a>
                        <a href="#contact" 
                            className={linkClass}>
                            Contact
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    )
}