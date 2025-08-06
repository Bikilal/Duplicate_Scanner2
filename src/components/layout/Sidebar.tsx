import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, 
  Search, 
  Copy, 
  FolderTree, 
  Settings, 
  FileText,
  HardDrive
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
}

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Scan Apps', href: '/scan', icon: Search },
  { name: 'Duplicates', href: '/duplicates', icon: Copy },
  { name: 'Categories', href: '/categories', icon: FolderTree },
  { name: 'Reports', href: '/reports', icon: FileText },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export const Sidebar = ({ open, onToggle }: SidebarProps) => {
  const location = useLocation();

  return (
    <div className={cn(
      "fixed left-0 top-0 z-40 h-screen bg-gradient-card border-r border-border transition-all duration-300 shadow-card",
      open ? "w-64" : "w-16"
    )}>
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center border-b border-border px-4">
          <HardDrive className="h-8 w-8 text-primary" />
          {open && (
            <div className="ml-3">
              <h1 className="font-bold text-lg text-foreground">AppOrganizer</h1>
              <p className="text-xs text-muted-foreground">Content-based deduplication</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-2">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link key={item.name} to={item.href}>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  size={open ? "default" : "icon"}
                  className={cn(
                    "w-full justify-start transition-smooth",
                    isActive && "bg-primary text-primary-foreground shadow-primary",
                    !isActive && "hover:bg-secondary"
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  {open && <span className="ml-3">{item.name}</span>}
                </Button>
              </Link>
            );
          })}
        </nav>

        {/* Stats Summary */}
        {open && (
          <div className="border-t border-border p-4 space-y-2">
            <div className="text-xs text-muted-foreground">Quick Stats</div>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span>Total Apps:</span>
                <span className="text-foreground font-medium">1,247</span>
              </div>
              <div className="flex justify-between">
                <span>Duplicates:</span>
                <span className="text-warning font-medium">89</span>
              </div>
              <div className="flex justify-between">
                <span>Space Saved:</span>
                <span className="text-accent font-medium">2.4 GB</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};