import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  FolderPlus, 
  Play, 
  Pause, 
  Square,
  Settings,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { useState } from 'react';

const Scan = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  const scanDirectories = [
    { path: 'C:\\Program Files', status: 'completed', files: 1247 },
    { path: 'C:\\Program Files (x86)', status: 'scanning', files: 89 },
    { path: 'C:\\Users\\%USER%\\AppData', status: 'pending', files: 0 },
    { path: 'D:\\Applications', status: 'pending', files: 0 }
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Application Scanner</h1>
            <p className="text-muted-foreground mt-1">
              Scan directories to discover and analyze applications
            </p>
          </div>
          <Button variant="outline" className="border-border hover:bg-secondary">
            <Settings className="h-4 w-4 mr-2" />
            Scan Settings
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Scan Configuration */}
          <div className="lg:col-span-2 space-y-6">
            {/* Add Directory */}
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FolderPlus className="h-5 w-5 mr-2 text-primary" />
                  Scan Directories
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex space-x-2">
                  <Input 
                    placeholder="Enter directory path to scan..." 
                    className="flex-1"
                  />
                  <Button variant="outline">Browse</Button>
                  <Button className="bg-gradient-primary">Add</Button>
                </div>
                
                <div className="space-y-2">
                  {scanDirectories.map((dir, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg bg-card hover:bg-secondary/50 transition-smooth">
                      <div className="flex items-center space-x-3">
                        {dir.status === 'completed' && <CheckCircle className="h-5 w-5 text-accent" />}
                        {dir.status === 'scanning' && <Search className="h-5 w-5 text-primary animate-spin" />}
                        {dir.status === 'pending' && <AlertCircle className="h-5 w-5 text-muted-foreground" />}
                        <div>
                          <p className="font-medium text-foreground">{dir.path}</p>
                          <p className="text-sm text-muted-foreground">
                            {dir.files > 0 ? `${dir.files} applications found` : 'Not scanned'}
                          </p>
                        </div>
                      </div>
                      <Badge variant={
                        dir.status === 'completed' ? 'default' :
                        dir.status === 'scanning' ? 'secondary' : 'outline'
                      }>
                        {dir.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Scan Progress */}
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Search className="h-5 w-5 mr-2 text-primary" />
                    Scan Progress
                  </div>
                  <div className="flex space-x-2">
                    <Button 
                      size="sm" 
                      onClick={() => setIsScanning(!isScanning)}
                      className="bg-gradient-primary"
                    >
                      {isScanning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                    <Button size="sm" variant="outline">
                      <Square className="h-4 w-4" />
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Overall Progress</span>
                    <span className="text-foreground font-medium">67%</span>
                  </div>
                  <Progress value={67} className="h-3" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Files Scanned:</span>
                    <span className="text-foreground font-medium ml-2">1,336</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Applications Found:</span>
                    <span className="text-foreground font-medium ml-2">1,247</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Duplicates Detected:</span>
                    <span className="text-warning font-medium ml-2">89</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Time Elapsed:</span>
                    <span className="text-foreground font-medium ml-2">2m 34s</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Scan Results Summary */}
          <div>
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="text-lg">Scan Results</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-4 border border-border rounded-lg bg-card">
                  <div className="text-2xl font-bold text-foreground">1,247</div>
                  <div className="text-sm text-muted-foreground">Total Applications</div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Executables</span>
                    <span className="text-sm font-medium text-foreground">856</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Installers</span>
                    <span className="text-sm font-medium text-foreground">234</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Portable Apps</span>
                    <span className="text-sm font-medium text-foreground">157</span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-2">
                    <span className="text-sm text-destructive">Duplicates</span>
                    <span className="text-sm font-medium text-destructive">89</span>
                  </div>
                </div>

                <Button className="w-full bg-gradient-accent hover:shadow-accent transition-smooth">
                  View Detailed Results
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Scan;