import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { PieChart } from 'lucide-react';

const categories = [
  { name: 'Development Tools', count: 89, percentage: 28, color: 'bg-primary' },
  { name: 'Media & Graphics', count: 67, percentage: 21, color: 'bg-accent' },
  { name: 'Office & Productivity', count: 54, percentage: 17, color: 'bg-warning' },
  { name: 'Games', count: 43, percentage: 14, color: 'bg-destructive' },
  { name: 'System Utilities', count: 38, percentage: 12, color: 'bg-secondary' },
  { name: 'Other', count: 25, percentage: 8, color: 'bg-muted' }
];

export const CategoryBreakdown = () => {
  return (
    <Card className="bg-gradient-card shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center">
          <PieChart className="h-5 w-5 mr-2 text-primary" />
          Category Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {categories.map((category) => (
            <div key={category.name} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${category.color}`} />
                  <span className="text-foreground">{category.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-muted-foreground">{category.count}</span>
                  <span className="text-xs text-muted-foreground">({category.percentage}%)</span>
                </div>
              </div>
              <Progress 
                value={category.percentage} 
                className="h-2" 
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};