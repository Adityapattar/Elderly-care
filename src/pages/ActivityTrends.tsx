import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header';
import { mockActivityData } from '@/data/mockData';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingDown, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const ActivityTrends = () => {
  const avgRoomVisits = mockActivityData.reduce((sum, d) => sum + d.roomVisits, 0) / mockActivityData.length;
  const latestRoomVisits = mockActivityData[mockActivityData.length - 1].roomVisits;
  const deviation = ((latestRoomVisits - avgRoomVisits) / avgRoomVisits * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header />
      
      <div className="pt-24 pb-12 px-4">
        <div className="container mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Activity Trends</h1>
            <p className="text-muted-foreground text-lg">
              7-day activity patterns and behavioral insights
            </p>
          </div>

          {parseFloat(deviation) < -20 && (
            <Alert className="mb-6 border-warning/50 bg-warning-light">
              <AlertCircle className="h-4 w-4 text-warning" />
              <AlertTitle className="text-warning-foreground">Activity Deviation Detected</AlertTitle>
              <AlertDescription className="text-warning-foreground/80">
                Room visits are down {Math.abs(parseFloat(deviation))}% from baseline. Consider wellness check.
              </AlertDescription>
            </Alert>
          )}

          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle>Daily Room Visits</CardTitle>
                <CardDescription>Movement patterns throughout living space</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mockActivityData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis 
                      dataKey="date" 
                      tickFormatter={(value) => new Date(value).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                      className="text-muted-foreground"
                    />
                    <YAxis className="text-muted-foreground" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}
                      labelFormatter={(value) => new Date(value).toLocaleDateString('en', { month: 'long', day: 'numeric', year: 'numeric' })}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="roomVisits" stroke="hsl(var(--primary))" strokeWidth={2} name="Room Visits" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle>Bathroom Frequency</CardTitle>
                <CardDescription>Daily bathroom visit patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={mockActivityData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis 
                      dataKey="date" 
                      tickFormatter={(value) => new Date(value).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                      className="text-muted-foreground"
                    />
                    <YAxis className="text-muted-foreground" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}
                      labelFormatter={(value) => new Date(value).toLocaleDateString('en', { month: 'long', day: 'numeric', year: 'numeric' })}
                    />
                    <Legend />
                    <Bar dataKey="bathroomVisits" fill="hsl(var(--wellness))" name="Bathroom Visits" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle>Kitchen Activity</CardTitle>
                <CardDescription>Meal preparation and eating patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mockActivityData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis 
                      dataKey="date" 
                      tickFormatter={(value) => new Date(value).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                      className="text-muted-foreground"
                    />
                    <YAxis className="text-muted-foreground" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}
                      labelFormatter={(value) => new Date(value).toLocaleDateString('en', { month: 'long', day: 'numeric', year: 'numeric' })}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="kitchenVisits" stroke="hsl(var(--warning))" strokeWidth={2} name="Kitchen Visits" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle>Daily Steps</CardTitle>
                <CardDescription>Physical activity levels from wearable device</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={mockActivityData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis 
                      dataKey="date" 
                      tickFormatter={(value) => new Date(value).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                      className="text-muted-foreground"
                    />
                    <YAxis className="text-muted-foreground" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}
                      labelFormatter={(value) => new Date(value).toLocaleDateString('en', { month: 'long', day: 'numeric', year: 'numeric' })}
                    />
                    <Legend />
                    <Bar dataKey="steps" fill="hsl(var(--primary))" name="Steps" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle>Activity Insights</CardTitle>
              <CardDescription>Key findings from the past 7 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                  <TrendingDown className="h-5 w-5 text-warning mt-0.5" />
                  <div>
                    <h4 className="font-medium mb-1">Declining Room Activity</h4>
                    <p className="text-sm text-muted-foreground">
                      Room visits decreased from 52 to 28 over 7 days. May indicate reduced mobility or energy levels.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                  <AlertCircle className="h-5 w-5 text-critical mt-0.5" />
                  <div>
                    <h4 className="font-medium mb-1">Elevated Bathroom Frequency</h4>
                    <p className="text-sm text-muted-foreground">
                      Bathroom visits doubled from 7 to 14 per day. Possible UTI or digestive issue requiring medical attention.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                  <TrendingDown className="h-5 w-5 text-warning mt-0.5" />
                  <div>
                    <h4 className="font-medium mb-1">Reduced Physical Activity</h4>
                    <p className="text-sm text-muted-foreground">
                      Daily steps decreased 44% from 3,800 to 1,800. Consider encouraging light exercise or outdoor time.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ActivityTrends;
