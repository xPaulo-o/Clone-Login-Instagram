function Footer() {
    // 1. Criamos um array com os textos dos links
    const links = [
        "Meta", "Sobre", "Blog", "Ajuda", "API",
        "Privacidade", "Termos", "Principais Contas",
        "Hashtags", "Localização", "Instagram Lite"
    ];

    return (
        <footer className="flex flex-col text-zinc-500 text-xs m-10">

            <nav>

                <ul className="flex justify-center items-center gap-4 flex-wrap" id="footer-links">

                    {links.map((link) => (
                        <li key={link}>

                            <a href="#" className="hover:underline">
                                {link}
                            </a>

                        </li>

                    ))}
                </ul>

            </nav>
            
            <p className="text-center mt-4" id="copyright">
                &copy;{new Date().getFullYear()} Instagram from Meta
            </p>
        </footer>
    );
}

export default Footer;