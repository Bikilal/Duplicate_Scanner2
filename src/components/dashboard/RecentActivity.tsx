import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, CheckCircle, AlertTriangle, Trash2 } from 'lucide-react';

const activities = [
  {
    id: 1,
    action: 'Duplicate scan completed',
    details: 'Found 23 duplicate applications in Development folder',
    time: '2 minutes ago',
    type: 'scan',
    icon: CheckCircle,
    status: 'success'
  },
  {
    id: 2,
    action: 'Applications categorized',
    details: '156 apps organized into 8 categories',
    time: '15 minutes ago',
    type: 'categorize',
    icon: CheckCircle,
    status: 'success'
  },
  {
    id: 3,
    action: 'Duplicates removed',
    details: 'Removed 5 duplicate instances, freed 1.2 GB',
    time: '1 hour ago',
    type: 'cleanup',
    icon: Trash2,
    status: 'success'
  },
  {
    id: 4,
    action: 'Permission issue detected',
    details: 'Cannot access C:\\System32 directory',
    time: '2 hours ago',
    type: 'error',
    icon: AlertTriangle,
    status: 'warning'
  }
];

export const RecentActivity = () => {
  return (
    <Card className="bg-gradient-card shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Clock className="h-5 w-5 mr-2 text-primary" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-3">
              <div className={`mt-1 p-1 rounded-full ${
                activity.status === 'success' ? 'bg-accent/10' :
                activity.status === 'warning' ? 'bg-warning/10' : 'bg-muted'
              }`}>
                <activity.icon className={`h-4 w-4 ${
                  activity.status === 'success' ? 'text-accent' :
                  activity.status === 'warning' ? 'text-warning' : 'text-muted-foreground'
                }`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">
                  {activity.action}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {activity.details}
                </p>
                <div className="flex items-center mt-2 space-x-2">
                  <Badge variant="secondary" className="text-xs">
                    {activity.time}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};