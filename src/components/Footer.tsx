import { Link } from "@tanstack/react-router";
import logo from "@/assets/navbar-logo.png";
import highSoftwareLogo from "@/assets/highsoftware.png";

export function Footer() {
  return (
    <footer className="border-t border-border/40 py-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <img src={logo} alt="PREPEAK" className="h-12 w-auto" />
            <p className="mt-2 text-sm text-white/80">We act before the peak.</p>
          </div>
          <a
            href="https://high-software.org"
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-80 hover:opacity-100 transition-opacity"
            aria-label="High Software"
          >
            <img src={highSoftwareLogo} alt="High Software" className="h-10 w-auto" />
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/40 pt-6 text-xs text-white/80">
          <p>© {new Date().getFullYear()} PREPEAK.ai</p>
          <div className="flex flex-wrap gap-6">
            <Link to="/privacy" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-foreground transition-colors">
              Terms of Use
            </Link>
            <Link to="/cookies" className="hover:text-foreground transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
