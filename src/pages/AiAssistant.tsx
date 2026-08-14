import React, { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import Header from "@/components/Header";
import { 
  Bot, 
  User, 
  Send, 
  AlertTriangle, 
  Sparkles, 
  RefreshCw, 
  HeartPulse, 
  Info,
  ChevronRight,
  Moon,
  Droplet,
  Footprints,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Volume1,
  Baby,
  Smile
} from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: Date;
  isEmergency?: boolean;
}

interface QuickTopic {
  id: string;
  title: string;
  icon: React.ReactNode;
  query: string;
  color: string;
  borderColor: string;
}

const AiAssistant = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "Hello! I am your **ElderAI Care Assistant**. I can provide caregiving suggestions, wellness tips, and information for common symptoms. \n\nHow can I help you support your loved one today?",
      timestamp: new Date()
    }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isElderMode, setIsElderMode] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [activeSpeechId, setActiveSpeechId] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const utteranceRef = useRef<any>(null);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = "en-US";

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInputVal(transcript);
          handleSend(transcript);
        }
      };

      recognitionRef.current = recognition;
    }

    return () => {
      // Cleanup speech synthesis on unmount
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Voice speech recognition is not supported in this browser. Please use Google Chrome, Microsoft Edge, or Safari.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      // Stop speech synthesis if it's currently reading
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        setActiveSpeechId(null);
      }
      recognitionRef.current.start();
    }
  };

  const speakMessage = (msgId: string, text: string) => {
    if (!('speechSynthesis' in window)) {
      alert("Read Aloud voice is not supported in this browser.");
      return;
    }

    // Stop speaking if clicked again
    if (activeSpeechId === msgId) {
      window.speechSynthesis.cancel();
      setActiveSpeechId(null);
      return;
    }

    // Cancel current speaking
    window.speechSynthesis.cancel();

    // Clean markdown before reading
    const cleanText = text
      .replace(/\*\*/g, '')
      .replace(/###/g, '')
      .replace(/##/g, '')
      .replace(/#/g, '')
      .replace(/\*/g, '')
      .replace(/🤕|🦵|😴|💧|🦴|🚨/g, '')
      .replace(/-\s+/g, ' ')
      .replace(/\d\.\s+/g, ' ');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utteranceRef.current = utterance;

    // Adjust rate and pitch to be slower and clearer for seniors
    utterance.rate = isElderMode ? 0.85 : 0.95; 
    utterance.pitch = 1.0;

    utterance.onend = () => {
      setActiveSpeechId(null);
    };

    utterance.onerror = () => {
      setActiveSpeechId(null);
    };

    setActiveSpeechId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  const quickTopics: QuickTopic[] = [
    {
      id: "headache",
      title: "Headache Care",
      icon: <Sparkles className={`${isElderMode ? "h-6 w-6" : "h-4 w-4"} text-amber-500`} />,
      query: "My senior is complaining of a headache. What should I do?",
      color: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      borderColor: "border-amber-500/20"
    },
    {
      id: "leg-pain",
      title: "Leg Pain & Cramps",
      icon: <Footprints className={`${isElderMode ? "h-6 w-6" : "h-4 w-4"} text-emerald-500`} />,
      query: "What are some suggestions for relieving sudden leg pain or cramps in elderly adults?",
      color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      borderColor: "border-emerald-500/20"
    },
    {
      id: "sleep",
      title: "Insomnia & Sleep",
      icon: <Moon className={`${isElderMode ? "h-6 w-6" : "h-4 w-4"} text-blue-500`} />,
      query: "The patient is having trouble sleeping at night. How can we improve their sleep hygiene?",
      color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
      borderColor: "border-blue-500/20"
    },
    {
      id: "hydration",
      title: "Dehydration Signs",
      icon: <Droplet className={`${isElderMode ? "h-6 w-6" : "h-4 w-4"} text-cyan-500`} />,
      query: "How do I recognize and handle dehydration in an older adult?",
      color: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
      borderColor: "border-cyan-500/20"
    },
    {
      id: "joint-pain",
      title: "Sore Joints",
      icon: <HeartPulse className={`${isElderMode ? "h-6 w-6" : "h-4 w-4"} text-rose-500`} />,
      query: "What gentle treatments help with joint pain or stiff arthritis in the morning?",
      color: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
      borderColor: "border-rose-500/20"
    }
  ];

  // Scroll to bottom whenever messages list updates
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const generateAiResponse = (userQuery: string): { text: string; isEmergency: boolean } => {
    const query = userQuery.toLowerCase();

    // Check emergency indicators
    const emergencyKeywords = [
      "chest pain", "shortness of breath", "breathing difficulty", "difficulty breathing",
      "stroke", "paralysis", "heart attack", "unconscious", "unresponsive", "heavy bleeding",
      "sudden numbness", "slurred speech", "choking", "seizure", "passed out"
    ];

    const hasEmergency = emergencyKeywords.some(keyword => query.includes(keyword));

    if (hasEmergency) {
      return {
        text: `🚨 **CRITICAL EMERGENCY WARNING**\n\nBased on the symptoms described (**${userQuery}**), this could be a life-threatening medical emergency. \n\n**Please take the following actions immediately:**\n1. **Call 911 or your local emergency services immediately.**\n2. Do NOT drive the patient to the hospital yourself if chest pain or severe shortness of breath is present; wait for paramedics.\n3. Keep the patient sitting upright and calm.\n4. If they are conscious and not allergic, ask if they have prescribed emergency medications (like nitroglycerin for heart conditions or an inhaler for asthma).\n\n*This assistant is an information helper. Do not delay professional emergency response.*`,
        isEmergency: true
      };
    }

    // Check Headache
    if (query.includes("headache") || query.includes("head pain")) {
      return {
        text: `### 🤕 Care Suggestions for Senior Headaches

Headaches in older adults can be triggered by fatigue, dehydration, stress, mild eye strain, or sudden changes in blood pressure. Here is a list of gentle remedies:

1. **Check Vitals First:**
   * Measure their **blood pressure** and pulse. A sudden spike in blood pressure can cause headaches and requires professional attention if highly elevated.
2. **Hydrate Slowly:**
   * Give them a tall glass of cool water or water with a slice of lemon. Offer small, frequent sips. Dehydration is one of the most common causes of headaches in seniors.
3. **Provide a Restful Environment:**
   * Encourage them to lie down in a **quiet, darkened, and cool room**.
   * Turn off TVs, tablets, or computers, and draw the curtains to eliminate glare.
4. **Apply a Compress:**
   * Place a cool, damp washcloth across their forehead or on the back of the neck.
   * If it feels more like tension/stiffness, a warm compress or heating pad on the shoulders might help.
5. **Gentle Massage:**
   * Gently massage their temples, neck, and shoulders to release tension.

⚠️ **When to contact a physician:** If the headache is sudden and extremely intense (described as the "worst headache of their life"), is accompanied by a stiff neck, high fever, confusion, difficulty speaking, or weakness on one side, seek emergency medical care immediately.`,
        isEmergency: false
      };
    }

    // Check Leg Pain
    if (query.includes("leg pain") || query.includes("cramp") || query.includes("leg cramp")) {
      return {
        text: `### 🦵 Relief Suggestions for Leg Pain and Night Cramps

Leg discomfort or cramps in older adults are frequently due to muscle fatigue, circulatory issues, mild joint strain, or dehydration.

1. **Elevate and Rest:**
   * Have the senior sit or lie down and **elevate their legs** on pillows (preferably above the heart level). This improves venous return and reduces swelling.
2. **Apply Heat or Ice:**
   * For acute muscle cramps, gently stretch the calf muscle (pull the toes upward toward the knee) and apply a warm heating pad to relax the muscle.
   * For minor strains or swelling, a cold pack wrapped in a cloth for 15 minutes is more effective.
3. **Gentle Massage and Movement:**
   * Encourage them to gently flex and rotate their ankles while sitting.
   * A gentle massage of the calf or thigh muscles with light upward strokes can stimulate circulation.
4. **Assess Hydration & Electrolytes:**
   * Ensure they are drinking sufficient fluids throughout the day. Low levels of potassium, magnesium, or calcium can also cause nighttime spasms.
5. **Inspect the Leg:**
   * Look for any visible changes: swelling, localized warmth, redness, or blue discoloration.

⚠️ **Safety Warning:** If you notice **asymmetric swelling** (one leg is significantly larger than the other), or a localized red, warm area on the calf, **do not massage it**. This could indicate a Deep Vein Thrombosis (blood clot). Contact a doctor or go to urgent care immediately.`,
        isEmergency: false
      };
    }

    // Check Sleep
    if (query.includes("sleep") || query.includes("insomnia") || query.includes("wake up") || query.includes("night")) {
      return {
        text: `### 😴 Tips for Improving Senior Sleep & Managing Insomnia

It is common for older adults to experience shifts in their sleep patterns, but poor sleep sleep impacts cognitive function and increases fall risk. Try these sleep hygiene tips:

1. **Maintain a Consistent Schedule:**
   * Keep sleep and wake times the same every day, including weekends.
2. **Optimize the Bedroom Environment:**
   * Keep the room dark, quiet, and cool (65°F to 69°F or 18°C to 20°C is generally optimal).
   * Consider white noise machines if they are easily awakened by household sounds.
3. **Limit Late Fluids & Heavy Meals:**
   * Restrict fluids 2 hours before bed to reduce the frequency of nighttime bathroom trips, which are a major source of falls.
   * Avoid large meals, sugar, and caffeine in the late afternoon and evening.
4. **Promote Daytime Activity:**
   * Encourage safe physical exercise and exposure to natural daylight in the morning or early afternoon to help set their circadian rhythm.
   * Keep daytime naps short (under 30 minutes) and early in the afternoon.
5. **Wind-Down Routine:**
   * Establish a calming routine 1 hour before bedtime: reading a physical book, listening to soft music, or taking a warm bath. Avoid phone, TV, or tablet screens.`,
        isEmergency: false
      };
    }

    // Check Hydration
    if (query.includes("hydrate") || query.includes("hydration") || query.includes("dehydration") || query.includes("water") || query.includes("drink")) {
      return {
        text: `### 💧 Managing Hydration in Seniors

Seniors have a reduced sensation of thirst and their bodies hold less water, making them highly susceptible to dehydration.

1. **Recognize the Signs of Dehydration:**
   * Dry mouth, chapped lips.
   * Increased confusion, lethargy, or sleepiness.
   * Dark-colored urine (pale straw/yellow is healthy).
   * Sunken eyes or dry, inelastic skin (gently pinch skin on back of hand; if it doesn't snap back quickly, they may be dehydrated).
2. **Effective Rehydration Steps:**
   * Offer water in **small, frequent sips** rather than a large glass all at once.
   * Keep a filled cup or bottle within their reach and sight at all times.
   * Serve water-rich foods: cucumbers, watermelon, grapes, oranges, strawberries, or low-sodium broths.
   * Try natural fruit-infused water or herbal decaf teas if they dislike plain water.
3. **Track Intake:**
   * Aim for about 6 to 8 cups of fluids daily, unless restricted by a physician due to heart failure or kidney disease.
   * Limit diuretic beverages like coffee, caffeinated tea, or sodas.`,
        isEmergency: false
      };
    }

    // Check Joint Pain
    if (query.includes("joint") || query.includes("arthritis") || query.includes("stiff") || query.includes("bone") || query.includes("back pain")) {
      return {
        text: `### 🦴 Suggestions for Joint Stiffness and Arthritis Pain

Morning stiffness and joint pain are very common in seniors. Here are ways to preserve mobility and ease pain:

1. **Apply Therapeutic Heat:**
   * A warm shower, bath, or a warm moist compress for 15-20 minutes in the morning can relax muscles and stiff joints.
2. **Keep Moving (Low-Impact):**
   * Avoid prolonged periods of sitting still. Encourage gentle, low-impact movements like walking, stretching, or chair yoga.
   * Joint stiffness often worsens with static positions.
3. **Cold Therapy for Swelling:**
   * If a joint is actively swollen, hot, or inflamed (usually after activity), apply an ice pack wrapped in a towel for 10-15 minutes instead of heat.
4. **Use Supportive Aids:**
   * Make sure they wear well-fitting, supportive shoes with non-slip soles.
   * Utilize walking aids (canes, walkers) properly to distribute weight off painful joints.
5. **Anti-Inflammatory Nutrition:**
   * Encourage foods rich in omega-3 fatty acids (like salmon, walnuts, chia seeds) which can help reduce inflammation naturally.`,
        isEmergency: false
      };
    }

    // Default or general queries
    return {
      text: `### 💡 Caregiver Suggestion Center

Thank you for your question. Here are general helper suggestions for **"${userQuery}"**:

* **Check Vitals:** Always check if the senior has a fever, abnormal pulse, or unusual blood pressure when they complain of new discomfort.
* **Review Medications:** Check if this is a potential side effect of any newly prescribed medication, or if they missed a dose.
* **Keep Comfort First:** Focus on rest, hydration, and creating a calm, safe environment.
* **Document Symptoms:** Write down when the symptoms started, their severity, and what makes them better or worse. This will be invaluable for their doctor.

**Need specific advice?** Try asking about:
* *Headache remedy options*
* *How to relieve leg cramps*
* *Dealing with joint pain*
* *Preventing dehydration in seniors*
* *Improving sleep hygiene*

*Disclaimer: I am an AI assistant helper, not a doctor. If symptoms persist or cause worry, please consult a healthcare professional.*`,
      isEmergency: false
    };
  };

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputVal;
    if (!query.trim()) return;

    // Add user message
    const userMsg: Message = {
      id: Math.random().toString(),
      sender: "user",
      text: query,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputVal("");
    setIsTyping(true);

    // Simulate AI thinking and typing latency
    setTimeout(() => {
      const response = generateAiResponse(query);
      const aiMsg: Message = {
        id: Math.random().toString(),
        sender: "ai",
        text: response.text,
        timestamp: new Date(),
        isEmergency: response.isEmergency
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
      
      // Auto speak responses if in Elder Mode
      if (isElderMode) {
        speakMessage(aiMsg.id, aiMsg.text);
      }
    }, 1000);
  };

  const handleQuickTopicClick = (query: string) => {
    handleSend(query);
  };

  const clearChat = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setActiveSpeechId(null);
    setMessages([
      {
        id: "welcome",
        sender: "ai",
        text: "Chat cleared. I am ready for any new questions! How can I help you support your loved one today?",
        timestamp: new Date()
      }
    ]);
  };

  // Helper to render markdown-like lists and bold tags
  const renderMessageText = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, index) => {
      let content: React.ReactNode = line;

      // Handle Bold text (**text**)
      const boldRegex = /\*\*(.*?)\*\*/g;
      if (boldRegex.test(line)) {
        const parts = line.split(boldRegex);
        content = parts.map((part, i) => {
          if (i % 2 === 1) {
            return <strong key={i} className="font-bold text-foreground">{part}</strong>;
          }
          return part;
        });
      }

      // Handle Headings (### title or ## title or # title)
      if (line.startsWith("### ")) {
        return (
          <h4 key={index} className={`font-bold text-primary mt-3 mb-2 flex items-center gap-1 ${isElderMode ? "text-2xl" : "text-lg"}`}>
            {line.replace("### ", "")}
          </h4>
        );
      }
      if (line.startsWith("## ") || line.startsWith("# ")) {
        return (
          <h3 key={index} className={`font-bold text-primary mt-4 mb-2 flex items-center gap-1 ${isElderMode ? "text-3xl" : "text-xl"}`}>
            {line.replace(/^(#|##)\s/, "")}
          </h3>
        );
      }

      // Handle Bullet Lists (* item or - item)
      if (line.trim().startsWith("* ") || line.trim().startsWith("- ")) {
        const bulletText = line.trim().replace(/^(\*|-)\s/, "");
        // Check for nested bold in bullet
        let bulletContent: React.ReactNode = bulletText;
        if (boldRegex.test(bulletText)) {
          const parts = bulletText.split(boldRegex);
          bulletContent = parts.map((part, i) => {
            if (i % 2 === 1) {
              return <strong key={i} className="font-semibold text-foreground">{part}</strong>;
            }
            return part;
          });
        }
        return (
          <ul key={index} className={`list-disc pl-5 my-1.5 space-y-1 text-foreground/90 ${isElderMode ? "text-xl pl-8 space-y-2" : "text-sm"}`}>
            <li>{bulletContent}</li>
          </ul>
        );
      }

      // Handle Numbered Lists (1. item)
      const numListRegex = /^(\d+)\.\s(.*)/;
      const match = line.trim().match(numListRegex);
      if (match) {
        const num = match[1];
        const numText = match[2];
        let numContent: React.ReactNode = numText;
        if (boldRegex.test(numText)) {
          const parts = numText.split(boldRegex);
          numContent = parts.map((part, i) => {
            if (i % 2 === 1) {
              return <strong key={i} className="font-semibold text-foreground">{part}</strong>;
            }
            return part;
          });
        }
        return (
          <ol key={index} className={`list-decimal pl-5 my-2 space-y-1.5 text-foreground/90 ${isElderMode ? "text-xl pl-8 space-y-2.5" : "text-sm"}`}>
            <li value={parseInt(num)}>{numContent}</li>
          </ol>
        );
      }

      // Default paragraph
      return line.trim() === "" ? (
        <div key={index} className={isElderMode ? "h-4" : "h-2"} />
      ) : (
        <p key={index} className={`leading-relaxed mb-2 text-foreground/90 ${isElderMode ? "text-xl mb-3" : "text-sm"}`}>
          {content}
        </p>
      );
    });
  };

  return (
    <div className="min-h-screen bg-gradient-subtle flex flex-col">
      <Header />

      <div className="pt-24 pb-6 px-4 flex-1 flex flex-col">
        <div className="container mx-auto max-w-6xl flex-1 flex flex-col gap-4">
          
          {/* Elder Mode Banner Control */}
          <div className="flex items-center justify-between p-4 bg-primary/5 border border-primary/20 rounded-2xl shadow-soft">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-full ${isElderMode ? "bg-wellness text-wellness-foreground animate-bounce" : "bg-primary/10 text-primary"}`}>
                <Smile className="h-6 w-6" />
              </div>
              <div>
                <h2 className={`font-bold text-foreground ${isElderMode ? "text-2xl" : "text-base"}`}>
                  Elder-Friendly View
                </h2>
                <p className={`text-muted-foreground ${isElderMode ? "text-lg" : "text-xs"}`}>
                  Make text larger, buttons bigger, and automatically speak recommendations out loud.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className={`font-bold uppercase tracking-wider ${isElderMode ? "text-xl text-wellness" : "text-sm text-muted-foreground"}`}>
                {isElderMode ? "On 👵" : "Off"}
              </span>
              <Switch 
                checked={isElderMode}
                onCheckedChange={(checked) => {
                  setIsElderMode(checked);
                  // stop any ongoing voice if toggling
                  if ('speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                  }
                  setActiveSpeechId(null);
                }}
                className={`scale-125 mx-2 ${isElderMode ? "data-[state=checked]:bg-wellness" : ""}`}
              />
            </div>
          </div>

          <div className="flex-1 flex flex-col lg:flex-row gap-6">
            
            {/* Left Sidebar - Templates and Disclaimer (Hidden on mobile or smaller if Elder Mode is active, to reduce clutter) */}
            <div className={`w-full lg:w-80 flex flex-col gap-4 ${isElderMode ? "hidden lg:flex" : "flex"}`}>
              
              {/* AI Assistant Info Card */}
              <Card className="shadow-medium border-border/50 bg-card/60 backdrop-blur-md">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-gradient-hero flex items-center justify-center shadow-medium">
                        <Bot className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-wellness border-2 border-card rounded-full animate-pulse-glow"></span>
                    </div>
                    <div>
                      <CardTitle className="text-lg">ElderAI Copilot</CardTitle>
                      <CardDescription className="text-xs">Caregiver Assistant</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Interact with our AI Assistant to get practical care suggestions, home remedies, and guide notes for common health issues.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <Badge variant="outline" className="text-[10px] bg-primary/5 text-primary border-primary/20">
                      Voice Support
                    </Badge>
                    <Badge variant="outline" className="text-[10px] bg-wellness/5 text-wellness border-wellness/20">
                      Safety Guard
                    </Badge>
                    <Badge variant="outline" className="text-[10px] bg-warning/5 text-warning border-warning/20">
                      Symptom Guides
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Symptom Suggestion Cards */}
              <Card className="shadow-medium border-border/50 flex-1 flex flex-col">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                    Quick Care Guides
                  </CardTitle>
                  <CardDescription className="text-xs">Select a concern to get immediate care advice</CardDescription>
                </CardHeader>
                <CardContent className="p-3 flex-1 flex flex-col gap-2">
                  {quickTopics.map((topic) => (
                    <button
                      key={topic.id}
                      onClick={() => handleQuickTopicClick(topic.query)}
                      className={`w-full text-left p-3 rounded-lg border ${topic.borderColor} bg-card hover:bg-muted/40 transition-smooth flex items-center justify-between group shadow-sm`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-md ${topic.color}`}>
                          {topic.icon}
                        </div>
                        <span className="text-sm font-medium text-foreground/90 group-hover:text-primary transition-smooth">
                          {topic.title}
                        </span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground/60 group-hover:text-primary group-hover:translate-x-0.5 transition-smooth" />
                    </button>
                  ))}
                </CardContent>
              </Card>

              {/* Medical Disclaimer */}
              <Card className="shadow-soft border-warning/20 bg-warning/5">
                <CardContent className="p-3.5 flex gap-3">
                  <Info className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-warning-foreground/90 leading-relaxed">
                    <strong>Important Medical Disclaimer:</strong> Suggestions provided are for informational support and caregiver convenience only. They are not a replacement for professional medical diagnosis, advice, or treatment.
                  </div>
                </CardContent>
              </Card>

            </div>

            {/* Main Chat Interface */}
            <Card className="flex-1 flex flex-col shadow-medium border-border/50 bg-card/40 backdrop-blur-md overflow-hidden min-h-[500px]">
              
              {/* Chat Header */}
              <CardHeader className="border-b border-border/40 py-4 px-6 flex flex-row items-center justify-between bg-card">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${isListening ? "bg-red-500 animate-ping" : "bg-wellness animate-pulse-glow"}`} />
                  <div>
                    <CardTitle className={`flex items-center gap-2 ${isElderMode ? "text-2xl" : "text-lg"}`}>
                      <Bot className="h-5 w-5 text-primary" />
                      AI Assistant Chat
                    </CardTitle>
                    <CardDescription className={isElderMode ? "text-base" : "text-xs"}>
                      {isListening ? "Voice active: Speaking now..." : "Speak or type questions below"}
                    </CardDescription>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={clearChat}
                  className={`text-muted-foreground hover:text-destructive flex items-center gap-1.5 ${isElderMode ? "text-lg py-2 px-3 h-auto" : "text-xs"}`}
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Clear Chat
                </Button>
              </CardHeader>

              {/* Chat Message Area */}
              <div className={`flex-1 overflow-y-auto p-6 space-y-6 ${isElderMode ? "max-h-[50vh] min-h-[400px]" : "max-h-[55vh] min-h-[300px]"}`}>
                {messages.map((msg) => {
                  const isAi = msg.sender === "ai";
                  const isSpeaking = activeSpeechId === msg.id;
                  
                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-3 max-w-[85%] ${
                        isAi ? "mr-auto" : "ml-auto flex-row-reverse"
                      }`}
                    >
                      {/* Avatar */}
                      <div
                        className={`rounded-full flex items-center justify-center flex-shrink-0 shadow-soft ${
                          isElderMode ? "w-12 h-12" : "w-8 h-8"
                        } ${
                          isAi 
                            ? msg.isEmergency 
                              ? "bg-critical text-critical-foreground animate-pulse" 
                              : "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground"
                        }`}
                      >
                        {isAi ? <Bot className={isElderMode ? "h-6 w-6" : "h-4.5 w-4.5"} /> : <User className={isElderMode ? "h-6 w-6" : "h-4.5 w-4.5"} />}
                      </div>

                      {/* Message Bubble Container */}
                      <div className="flex flex-col gap-1.5 max-w-full">
                        {/* Bubble */}
                        <div
                          className={`rounded-2xl px-5 py-4 shadow-soft border ${
                            isAi
                              ? msg.isEmergency
                                ? "bg-critical/10 border-critical/30 text-foreground"
                                : "bg-card border-border/60 text-foreground"
                              : "bg-primary text-primary-foreground border-transparent"
                          }`}
                        >
                          <div className="prose prose-sm dark:prose-invert max-w-none">
                            {isAi ? renderMessageText(msg.text) : <p className={`leading-relaxed ${isElderMode ? "text-xl font-medium" : "text-sm"}`}>{msg.text}</p>}
                          </div>
                          
                          {/* Timestamp and controls */}
                          <div className="flex items-center justify-between mt-2.5 border-t border-border/10 pt-1.5">
                            <span
                              className={`text-[10px] ${
                                isAi 
                                  ? msg.isEmergency 
                                    ? "text-critical/75" 
                                    : "text-muted-foreground"
                                  : "text-primary-foreground/75"
                              } ${isElderMode ? "text-sm" : ""}`}
                            >
                              {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>

                            {/* Voice Speak buttons for AI response */}
                            {isAi && (
                              <Button
                                size="sm"
                                variant={isSpeaking ? "default" : "outline"}
                                onClick={() => speakMessage(msg.id, msg.text)}
                                className={`rounded-full h-8 flex items-center gap-1.5 border-primary/20 ${
                                  isSpeaking 
                                    ? "bg-amber-500 hover:bg-amber-600 text-white animate-pulse" 
                                    : "bg-primary/5 hover:bg-primary/10 text-primary"
                                } ${isElderMode ? "h-11 px-4 text-base font-bold" : "text-xs px-3"}`}
                              >
                                {isSpeaking ? <VolumeX className="h-4.5 w-4.5" /> : <Volume2 className="h-4.5 w-4.5" />}
                                {isSpeaking ? "Stop Voice" : "Read Aloud"}
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex gap-3 max-w-[80%] mr-auto">
                    <div className={`rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 shadow-soft ${isElderMode ? "w-12 h-12" : "w-8 h-8"}`}>
                      <Bot className={isElderMode ? "h-6 w-6" : "h-4.5 w-4.5"} />
                    </div>
                    <div className="rounded-2xl px-5 py-4 bg-card border border-border/60 shadow-soft flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 bg-primary/30 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                      <div className="w-2.5 h-2.5 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                      <div className="w-2.5 h-2.5 bg-primary/70 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Listening Overlay for Elder Voice Command */}
              {isListening && (
                <div className="bg-red-500/10 border-t border-b border-red-500/20 py-3 px-6 flex items-center justify-between text-red-600 dark:text-red-400 animate-pulse-glow">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-red-600 rounded-full animate-ping" />
                    <span className={`font-bold ${isElderMode ? "text-xl" : "text-sm"}`}>
                      Listening... Speak your concern clearly.
                    </span>
                  </div>
                  <Button 
                    variant="destructive" 
                    size="sm" 
                    onClick={toggleListening}
                    className={isElderMode ? "text-lg py-1 px-4 h-auto font-bold" : "text-xs"}
                  >
                    Tap to Stop
                  </Button>
                </div>
              )}

              {/* Input Bar */}
              <div className="p-4 border-t border-border/40 bg-card">
                
                {/* Elder-Friendly Quick Templates for easy tapping when in Elder Mode */}
                {isElderMode && (
                  <div className="mb-4">
                    <p className="text-base font-bold text-muted-foreground mb-2">💡 Quick Help Tap buttons:</p>
                    <div className="flex flex-wrap gap-2.5">
                      {quickTopics.map((topic) => (
                        <Button
                          key={topic.id}
                          variant="outline"
                          onClick={() => handleQuickTopicClick(topic.query)}
                          className={`rounded-2xl border-2 border-primary/20 bg-card hover:bg-muted text-foreground flex items-center gap-2 shadow-soft font-bold text-lg py-3.5 px-5 h-auto`}
                        >
                          {topic.icon}
                          {topic.title}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className="flex items-center gap-3"
                >
                  {/* Speech to Text Microphone Trigger */}
                  <Button
                    type="button"
                    onClick={toggleListening}
                    variant={isListening ? "destructive" : "default"}
                    className={`rounded-full shadow-soft transition-smooth flex-shrink-0 ${
                      isListening ? "animate-pulse" : "bg-rose-500 hover:bg-rose-600 text-white"
                    } ${isElderMode ? "w-16 h-16" : "w-12 h-12"}`}
                    title={isListening ? "Stop listening" : "Start voice dictation"}
                  >
                    {isListening ? (
                      <MicOff className={isElderMode ? "h-7 w-7" : "h-5 w-5"} />
                    ) : (
                      <Mic className={isElderMode ? "h-7 w-7 animate-pulse" : "h-5 w-5"} />
                    )}
                  </Button>

                  {/* Text Input */}
                  <Input
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    placeholder={isListening ? "Listening..." : "Tap microphone to speak OR type symptoms here..."}
                    disabled={isTyping || isListening}
                    className={`flex-1 bg-background border-border/60 hover:border-border focus-visible:ring-primary shadow-inner ${
                      isElderMode ? "text-xl py-7 px-4 rounded-xl border-2" : "py-5 rounded-lg"
                    }`}
                  />

                  {/* Send Button */}
                  <Button 
                    type="submit" 
                    disabled={isTyping || isListening || !inputVal.trim()} 
                    className={`bg-primary hover:bg-primary-glow text-primary-foreground shadow-soft transition-smooth ${
                      isElderMode ? "w-16 h-16 rounded-xl" : "w-12 h-12 rounded-lg"
                    }`}
                    size="icon"
                  >
                    <Send className={isElderMode ? "h-7 w-7" : "h-5 w-5"} />
                  </Button>
                </form>
                
                <div className="flex justify-between items-center mt-3 px-1">
                  <span className={`text-muted-foreground flex items-center gap-1.5 ${isElderMode ? "text-base font-medium" : "text-[10px]"}`}>
                    <HeartPulse className="h-4.5 w-4.5 text-wellness flex-shrink-0" />
                    AI suggestions are not medical diagnoses. If urgent, call emergency.
                  </span>
                  {inputVal.trim() && !isElderMode && (
                    <span className="text-[10px] text-muted-foreground">
                      Press Enter to send
                    </span>
                  )}
                </div>
              </div>

            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiAssistant;
