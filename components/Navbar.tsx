import { NavLink, useLocation } from "react-router-dom";

export function Navbar() {
    const location = useLocation();

    const getPageTitle = (): string => {
        if (location.pathname === "/") return "Dashboard";
        if (location.pathname === "/issues") return "Issues";
        if (location.pathname === "/issues/new") return "Create Issue";
        if (
            location.pathname.startsWith("/issues/") &&
            location.pathname.endsWith("/edit")
        ) {
            return "Edit Issue";
        }
        if (location.pathname.startsWith("/issues/")) return "Issue Details";
        return "BugBoard";
    };

    return (
        <>
        <header className="topbar">
        <div className="topbar-brand">BugBoard</div>
        <div className="topbar-page">{getPageTitle()}</div>
        </header>

        <aside className="sidebar">
        <nav className="sidebar-nav" aria-label="Main navigation">
        <NavLink
        to="/"
        end
        className={({ isActive }) =>
        isActive ? "nav-link nav-link-active" : "nav-link"
        }
        >
        Dashboard
        </NavLink>
        <NavLink
        to="/issues"
        end
        className={({ isActive }) =>
        isActive ? "nav-link nav-link-active" : "nav-link"
        }
        >
        Issues
        </NavLink>
        <NavLink
        to="/issues/new"
        className={({ isActive }) =>
        isActive ? "nav-link nav-link-active" : "nav-link"
        }
        >
        Create Issue
        </NavLink>
        </nav>
        </aside>
        </>
    );
}
