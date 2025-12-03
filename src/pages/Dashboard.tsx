import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import { mockSeniors, mockAlerts } from "@/data/mockData";
import {
  Activity,
  AlertTriangle,
  Heart,
  MapPin,
  Phone,
  TrendingUp,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// camera + fall detection components (make sure file names match!)
import WebcamFeed from "@/components/WebcamFeed";
import SurveillanceFeed from "@/components/SurveillanceFeed";
import FallDetectionPanel from "@/components/FallDetectionPanel";
import React, { useState } from "react";

const Dashboard = () => {
  const navigate = useNavigate();
  const seniors = mockSeniors;
  const alerts = mockAlerts;

  // recent activity list in state
  const [recentActivities, setRecentActivities] = useState<
    { time: string; client: string; activity: string; type: string }[]
  >([
    {
      time: "2 min ago",
      client: "Margaret Thompson",
      activity: "Completed morning routine",
      type: "wellness",
    },
    {
      time: "15 min ago",
      client: "Dorothy Williams",
      activity: "Active in garden area",
      type: "wellness",
    },
    {
      time: "45 min ago",
      client: "Robert Chen",
      activity: "Unusual bathroom frequency detected",
      type: "warning",
    },
  ]);

  const handleFallDetected = () => {
    setRecentActivities((prev) => [
      {
        time: "Just now",
        client: "Unknown client",
        activity: "Fall detected by camera & sensors",
        type: "warning",
      },
      ...prev,
    ]);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "wellness":
        return "wellness";
      case "warning":
        return "warning";
      case "critical":
        return "critical";
      default:
        return "muted";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header />

      <div className="pt-24 pb-12 px-4">
        <div className="container mx-auto">
          {/* Dashboard Header */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">Caregiver Dashboard</h1>
              <p className="text-muted-foreground text-lg">
                Real-time monitoring and insights for all clients
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => navigate("/alerts")}>
                View All Alerts
              </Button>
              <Button variant="outline" onClick={() => navigate("/activity")}>
                Activity Trends
              </Button>
            </div>
          </div>

          {/* Stats Overview */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <Card className="shadow-soft border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Clients
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold">{seniors.length}</span>
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Heart className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-soft border-wellness/30 bg-wellness-light">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-wellness-foreground/80">
                  Healthy Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-wellness-foreground">
                    {seniors.filter((s) => s.status === "wellness").length}
                  </span>
                  <div className="w-10 h-10 bg-wellness/20 rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-wellness" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-soft border-warning/30 bg-warning-light">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-warning-foreground/80">
                  Need Attention
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-warning-foreground">
                    {
                      seniors.filter(
                        (s) => s.status === "warning" || s.status === "critical",
                      ).length
                    }
                  </span>
                  <div className="w-10 h-10 bg-warning/20 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="h-5 w-5 text-warning" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-soft border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Active Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold">
                    {alerts.filter((a) => !a.acknowledged).length}
                  </span>
                  <div className="w-10 h-10 bg-critical/10 rounded-lg flex items-center justify-center">
                    <Activity className="h-5 w-5 text-critical" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Monitoring Section – Camera & Fall Detection */}
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            <WebcamFeed />
            <SurveillanceFeed />
            <FallDetectionPanel onFallDetected={handleFallDetected} />
          </div>

          {/* Client Cards */}
          <div className="grid lg:grid-cols-3 gap-6">
            {seniors.map((senior) => (
              <Card
                key={senior.id}
                className={`shadow-medium hover:shadow-glow transition-smooth border-${getStatusColor(
                  senior.status,
                )}/20`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <CardTitle className="text-xl mb-1">{senior.name}</CardTitle>
                      <CardDescription>Age {senior.age}</CardDescription>
                    </div>
                    <Badge
                      className={`bg-${getStatusColor(
                        senior.status,
                      )}/10 text-${getStatusColor(
                        senior.status,
                      )} border-${getStatusColor(senior.status)}/20`}
                    >
                      {senior.status}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{senior.location}</span>
                    <span className="ml-auto">• {senior.lastActivity}</span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Wellness Score */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Wellness Score</span>
                      <span className="text-2xl font-bold text-primary">
                        {senior.wellnessScore}
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className={`h-2 rounded-full bg-gradient-${getStatusColor(
                          senior.status,
                        )}`}
                        style={{ width: `${senior.wellnessScore}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Vitals */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <div className="text-xs text-muted-foreground mb-1">
                        Heart Rate
                      </div>
                      <div className="font-semibold">
                        {senior.vitals.heartRate} bpm
                      </div>
                    </div>
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <div className="text-xs text-muted-foreground mb-1">
                        Steps
                      </div>
                      <div className="font-semibold">
                        {senior.vitals.steps.toLocaleString()}
                      </div>
                    </div>
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <div className="text-xs text-muted-foreground mb-1">
                        Sleep
                      </div>
                      <div className="font-semibold">{senior.vitals.sleep}h</div>
                    </div>
                  </div>

                  {/* Alerts */}
                  {senior.alerts.length > 0 && (
                    <div className="bg-warning-light border border-warning/20 rounded-lg p-3">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-warning flex-shrink-0 mt-0.5" />
                        <div className="text-sm text-warning-foreground">
                          {senior.alerts[0]}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => navigate("/activity")}
                    >
                      View Details
                    </Button>
                    <Button variant="ghost" size="sm" className="px-3">
                      <Phone className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recent Activity */}
          <Card className="mt-8 shadow-medium border-border/50">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Latest updates from all monitored clients
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 pb-4 border-b border-border/50 last:border-0 last:pb-0"
                  >
                    <div
                      className={`w-2 h-2 rounded-full bg-${activity.type} animate-pulse-glow`}
                    ></div>
                    <div className="flex-1">
                      <div className="font-medium">{activity.client}</div>
                      <div className="text-sm text-muted-foreground">
                        {activity.activity}
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {activity.time}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
