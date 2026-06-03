import { Link, Outlet } from "react-router-dom";

export default function Layout() {
    const links = [
        { to: "/", label: "Dashboard" },
        { to: "/contas", label: "Contas" },
        { to: "/cartoes", label: "Cartões" },
        { to: "/faturas", label: "Faturas" },
        { to: "/transacoes", label: "Transações" },
    ];

    return (
        <>
            <div className="flex h-screen">
                <nav className="w-56 bg-slate-800 flex flex-col items-center">
                    <div className="p-6">
                        <h1 className="text-white text-2xl font-bold">Vynx</h1>
                    </div>
                    <div className="flex flex-col gap-1 p-4 w-full">
                        {links.map(link => (
                            <Link key={link.to} to={link.to} className="text-white hover:bg-slate-700 p-4 w-full rounded-2xl block text-center">
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </nav>
                <main className="flex-1 bg-slate-100 p-8 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </>
    );
}