import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  LogOut,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { roleNavConfig } from '../../config/navConfig';
import Avatar from '../common/Avatar';
import Badge from '../common/Badge';

export default function Sidebar() {
  const {
    currentRole,
    currentUser,
    sidebarOpen,
    setSidebarOpen,
    mobileSidebarOpen,
    setMobileSidebarOpen,
    logout,
  } = useApp();
  const navItems = roleNavConfig[currentRole] || [];
  const navigate = useNavigate();

  const handleLogout = () => {
    setMobileSidebarOpen(false);
    logout();
    navigate('/login', { replace: true });
  };

  const NavItems = () => (
    <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-0.5">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => setMobileSidebarOpen(false)}
            className={({ isActive }) =>
              `group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all
              ${isActive
                ? 'bg-brand-600 text-white shadow-sm'
                : 'text-navy-200 hover:text-white hover:bg-navy-800/70'
              }
              ${!sidebarOpen ? 'justify-center' : ''}`
            }
            title={!sidebarOpen ? item.label : undefined}
          >
            <Icon className="w-[18px] h-[18px] flex-shrink-0" />
            {sidebarOpen && <span className="truncate">{item.label}</span>}
          </NavLink>
        );
      })}
    </nav>
  );

  // Shared sidebar inner content
  const SidebarContent = ({ mobile = false }) => (
    <div
      className={`flex flex-col h-full bg-navy-900 ${
        mobile ? 'w-72' : sidebarOpen ? 'w-64' : 'w-[72px]'
      } transition-all duration-300`}
    >
      {/* Brand Header */}
      <div
        className={`h-16 flex items-center border-b border-navy-800 flex-shrink-0 ${
          sidebarOpen || mobile ? 'px-4 gap-3 justify-between' : 'justify-center'
        }`}
      >
        <div className={`flex items-center gap-3 ${!sidebarOpen && !mobile ? 'justify-center w-full' : ''}`}>
          <div className="w-9 h-9 rounded-lg bg-brand-600 flex items-center justify-center flex-shrink-0">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          {(sidebarOpen || mobile) && (
            <div className="min-w-0">
              <h1 className="font-semibold text-sm text-white leading-tight tracking-wide">MENTOR ONE</h1>
              <p className="text-[11px] text-navy-300 font-normal leading-tight">
                University Mentoring
              </p>
            </div>
          )}
        </div>
        {/* Mobile close */}
        {mobile && (
          <button
            onClick={() => setMobileSidebarOpen(false)}
            className="p-1.5 text-navy-400 hover:text-white hover:bg-navy-800 rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Role badge and User info */}
      {(sidebarOpen || mobile) && (
        <div className="px-4 pt-4 pb-2">
          <div className="bg-navy-800/60 rounded-lg px-3 py-2.5 flex items-center gap-2.5 border border-navy-700/50">
            <Avatar user={currentUser} size="sm" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">{currentUser?.name || 'User'}</p>
              {currentRole && (
                <Badge role={currentRole} size="sm" className="mt-0.5">
                  {currentRole}
                </Badge>
              )}
            </div>
          </div>
        </div>
      )}
      {!sidebarOpen && !mobile && (
        <div className="px-3 pt-3 pb-1 flex justify-center">
          <Avatar user={currentUser} size="sm" />
        </div>
      )}

      {/* Nav section label */}
      {(sidebarOpen || mobile) && (
        <div className="px-6 pt-4 pb-1">
          <p className="text-[10px] font-semibold tracking-widest text-navy-500 uppercase">Menu</p>
        </div>
      )}

      <NavItems />

      {/* Footer / Logout */}
      <div
        className={`flex-shrink-0 border-t border-navy-800 ${
          sidebarOpen || mobile ? 'p-4' : 'p-3 flex justify-center'
        }`}
      >
        {sidebarOpen || mobile ? (
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-navy-400 hover:text-rose-400 transition-colors w-full px-2 py-2 rounded-lg hover:bg-navy-800/50 text-left"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        ) : (
          <button
            onClick={handleLogout}
            className="p-2 text-navy-400 hover:text-rose-400 hover:bg-navy-800/50 rounded-lg transition-colors"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden lg:flex flex-shrink-0 h-screen sticky top-0 relative z-40">
        <SidebarContent />
        {/* Edge-anchored collapse / expand toggle */}
        <button
          type="button"
          onClick={() => setSidebarOpen((prev) => !prev)}
          className="absolute -right-[15px] top-[13px] z-40 w-[30px] h-[38px] rounded-lg bg-white border border-slate-200 shadow-sm flex items-center justify-center text-navy-800 hover:bg-brand-50 hover:border-brand-200 hover:text-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/30 transition-all duration-200 cursor-pointer"
          aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          {sidebarOpen ? (
            <ChevronLeft className="w-[18px] h-[18px]" strokeWidth={1.75} />
          ) : (
            <ChevronRight className="w-[18px] h-[18px]" strokeWidth={1.75} />
          )}
        </button>
      </div>

      {/* Mobile sidebar drawer */}
      {mobileSidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileSidebarOpen(false)} />
          <div className="relative flex-shrink-0">
            <SidebarContent mobile />
          </div>
        </div>
      )}
    </>
  );
}
