import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'How It Works', path: '/how-it-works' },
  { label: 'Detection', path: '/detection' },
  { label: 'Explainability', path: '/explainability' },
];

function Navbar() {
  return (
    <header className="border-b border-slate-700 bg-[#06142f]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <div>
          <NavLink to="/" className="inline-flex items-center gap-3 text-lg font-semibold text-white">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-medical text-xl font-bold text-white">AI</span>
            Explainable Skin Detection
          </NavLink>
        </div>
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm transition ${
                  isActive ? 'bg-slate-200/10 text-white' : 'text-slate-300 hover:bg-slate-800/70'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
