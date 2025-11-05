import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import { mockAlerts } from '@/data/mockData';
import { AlertTriangle, MapPin, Clock, CheckCircle } from 'lucide-react';

const Alerts = () => {
  const [alerts, setAlerts] = useState(mockAlerts);
  const navigate = useNavigate();

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'critical';
      case 'Medium':
        return 'warning';
      case 'Low':
        return 'wellness';
      default:
        return 'muted';
    }
  };

  const unacknowledgedCount = alerts.filter(a => !a.acknowledged).length;

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header />
      
      <div className="pt-24 pb-12 px-4">
        <div className="container mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Alert Management</h1>
            <p className="text-muted-foreground text-lg">
              {unacknowledgedCount} unacknowledged alert{unacknowledgedCount !== 1 ? 's' : ''} requiring attention
            </p>
          </div>

          <div className="grid gap-4">
            {alerts.map((alert) => (
              <Card 
                key={alert.id}
                className={`shadow-medium hover:shadow-glow transition-smooth cursor-pointer border-${getPriorityColor(alert.priority)}/20`}
                onClick={() => navigate(`/alerts/${alert.id}`)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <AlertTriangle className={`h-5 w-5 text-${getPriorityColor(alert.priority)}`} />
                        <CardTitle className="text-xl">{alert.type}</CardTitle>
                        <Badge className={`bg-${getPriorityColor(alert.priority)}/10 text-${getPriorityColor(alert.priority)} border-${getPriorityColor(alert.priority)}/20`}>
                          {alert.priority} Priority
                        </Badge>
                        {alert.acknowledged && (
                          <Badge className="bg-wellness/10 text-wellness border-wellness/20">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Acknowledged
                          </Badge>
                        )}
                      </div>
                      <CardDescription className="text-base">{alert.seniorName}</CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="text-muted-foreground mb-4">{alert.description}</p>
                  
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>{alert.timestamp}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{alert.location}</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/alerts/${alert.id}`);
                      }}
                    >
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alerts;
