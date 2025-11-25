import { Link } from "react-router-dom"

function Navbar() {
    return (
        <header className="pt-6 md:pt-8 pb-4 md:pb-6 px-4 md:px-8 max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <a className="flex items-center gap-2 md:gap-3" href="/">
                    <img
                        src="https://www.anto.bio/assets/logo-B8iOYd-b.png"
                        alt="Anto Biosciences logo"
                        className="h-12 w-12 md:h-16 md:w-16 object-contain flex-shrink-0"
                    />
                    <span className="text-2xl md:text-3xl font-serif">
                        Anto Biosciences
                    </span>
                </a>
                <nav className="flex gap-4 md:gap-6 text-base font-serif self-end sm:self-auto sm:pt-2">
                    <Link className="underline decoration-2 underline-offset-4" to="/">
                        Home
                    </Link>
                    <Link
                        className="hover:underline decoration-2 underline-offset-4"
                        to="/research"
                    >
                        Research
                    </Link>
                    <Link
                        className="hover:underline decoration-2 underline-offset-4"
                        to="/team"
                    >
                        Team
                    </Link>
                </nav>
            </div>
        </header>
    )
}

export default Navbar