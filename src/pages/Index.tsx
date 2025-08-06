import { AppLayout } from '@/components/layout/AppLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { CategoryBreakdown } from '@/components/dashboard/CategoryBreakdown';
import { 
  HardDrive, 
  Copy, 
  FolderTree, 
  AlertTriangle,
  TrendingUp,
  Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Index = () => {
  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Monitor your application organization and duplicate detection
            </p>
          </div>
          <Button className="bg-gradient-primary hover:shadow-primary transition-smooth">
            <TrendingUp className="h-4 w-4 mr-2" />
            Full System Scan
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Applications"
            value="1,247"
            change="+23 from last scan"
            changeType="positive"
            icon={HardDrive}
          />
          <StatsCard
            title="Duplicates Found"
            value="89"
            change="23 new duplicates"
            changeType="negative"
            icon={Copy}
          />
          <StatsCard
            title="Categories"
            value="12"
            change="2 auto-created"
            changeType="positive"
            icon={FolderTree}
          />
          <StatsCard
            title="Space Wasted"
            value="3.7 GB"
            change="+500 MB this week"
            changeType="negative"
            icon={AlertTriangle}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Recent Activity */}
          <div className="lg:col-span-2">
            <RecentActivity />
          </div>
          
          {/* Right Column - Category Breakdown */}
          <div>
            <CategoryBreakdown />
          </div>
        </div>

        {/* Quick Actions */}
        <Card className="bg-gradient-card shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="h-5 w-5 mr-2 text-primary" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-20 flex-col space-y-2 hover:bg-secondary transition-smooth">
                <HardDrive className="h-6 w-6" />
                <span>Scan Directory</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col space-y-2 hover:bg-secondary transition-smooth">
                <Copy className="h-6 w-6" />
                <span>Find Duplicates</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col space-y-2 hover:bg-secondary transition-smooth">
                <FolderTree className="h-6 w-6" />
                <span>Manage Categories</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Index;
