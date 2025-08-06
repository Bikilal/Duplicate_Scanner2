import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Menu, Bell, RefreshCw } from 'lucide-react';

interface HeaderProps {
  onToggleSidebar: () => void;
}

export const Header = ({ onToggleSidebar }: HeaderProps) => {
  return (
    <header className="h-16 border-b border-border bg-gradient-card px-6 flex items-center justify-between shadow-card">
      <div className="flex items-center space-x-4">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onToggleSidebar}
          className="hover:bg-secondary"
        >
          <Menu className="h-5 w-5" />
        </Button>
        
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="bg-gradient-primary text-primary-foreground">
            Last Scan: 2 hours ago
          </Badge>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Button variant="outline" size="sm" className="border-border hover:bg-secondary">
          <RefreshCw className="h-4 w-4 mr-2" />
          Quick Scan
        </Button>
        
        <Button variant="ghost" size="icon" className="relative hover:bg-secondary">
          <Bell className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 h-3 w-3 bg-destructive rounded-full text-xs"></span>
        </Button>
      </div>
    </header>
  );
};