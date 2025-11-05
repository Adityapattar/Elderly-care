import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import { mockAlerts } from '@/data/mockData';
import { AlertTriangle, MapPin, Clock, CheckCircle, Volume2, Languages, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const AlertDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const alert = mockAlerts.find(a => a.id === id);
  const [acknowledged, setAcknowledged] = useState(alert?.acknowledged || false);

  if (!alert) {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Alert Not Found</CardTitle>
            <CardDescription>The requested alert could not be found.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate('/alerts')}>Back to Alerts</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'critical';
      case 'Medium': return 'warning';
      case 'Low': return 'wellness';
      default: return 'muted';
    }
  };

  const handleAcknowledge = () => {
    setAcknowledged(true);
    toast({
      title: "Alert Acknowledged",
      description: "The alert has been marked as acknowledged.",
    });
  };

  const handlePlayVoiceAlert = () => {
    const message = `Alert: ${alert.type}. ${alert.description}. Location: ${alert.location}.`;
    const speech = new SpeechSynthesisUtterance(message);
    window.speechSynthesis.speak(speech);
    toast({
      title: "Playing Voice Alert",
      description: "Alert message is being read aloud.",
    });
  };

  const handleTranslate = () => {
    toast({
      title: "Translation Feature",
      description: "Message would be translated to Hindi/Spanish in production.",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header />
      
      <div className="pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/alerts')}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Alerts
          </Button>

          <Card className={`shadow-glow border-${getPriorityColor(alert.priority)}/30`}>
            <CardHeader>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 bg-${getPriorityColor(alert.priority)}/10 rounded-full flex items-center justify-center`}>
                    <AlertTriangle className={`h-6 w-6 text-${getPriorityColor(alert.priority)}`} />
                  </div>
                  <div>
                    <CardTitle className="text-2xl mb-1">{alert.type}</CardTitle>
                    <CardDescription className="text-base">{alert.seniorName}</CardDescription>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Badge className={`bg-${getPriorityColor(alert.priority)}/10 text-${getPriorityColor(alert.priority)} border-${getPriorityColor(alert.priority)}/20`}>
                    {alert.priority} Priority
                  </Badge>
                  {acknowledged && (
                    <Badge className="bg-wellness/10 text-wellness border-wellness/20">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Acknowledged
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-2">Description</h3>
                <p className="text-base">{alert.description}</p>
              </div>

              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-2">Impact Assessment</h3>
                <p className="text-base">{alert.impact}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Timestamp
                  </h3>
                  <p className="text-base">{alert.timestamp}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Location
                  </h3>
                  <p className="text-base">{alert.location}</p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-3">Location Map</h3>
                <div className="w-full h-64 bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 text-primary mx-auto mb-2" />
                    <p className="text-muted-foreground">Map View</p>
                    <p className="text-sm text-muted-foreground">
                      Lat: {alert.coordinates.lat}, Lng: {alert.coordinates.lng}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
                {!acknowledged && (
                  <Button variant="wellness" onClick={handleAcknowledge}>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Acknowledge Alert
                  </Button>
                )}
                <Button variant="outline" onClick={handlePlayVoiceAlert}>
                  <Volume2 className="h-4 w-4 mr-2" />
                  Play Voice Alert
                </Button>
                <Button variant="outline" onClick={handleTranslate}>
                  <Languages className="h-4 w-4 mr-2" />
                  Translate Message
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AlertDetail;
