import { 
  ShieldAlert, 
  TrendingUp, 
  MessageSquare, 
  Clock, 
  Layers, 
  Smartphone,
  CheckCircle,
  CloudLightning,
  HeartHandshake,
  RefreshCw,
  MessageCircleCode,
  MonitorSmartphone,
  Check
} from "lucide-react";

interface LucideIconProps {
  name: string;
  className?: string;
}

export function LucideIcon({ name, className = "h-6 w-6" }: LucideIconProps) {
  switch (name) {
    case "ShieldAlert": return <ShieldAlert className={className} />;
    case "TrendingUp": return <TrendingUp className={className} />;
    case "MessageSquare": return <MessageSquare className={className} />;
    case "Clock": return <Clock className={className} />;
    case "Layers": return <Layers className={className} />;
    case "Smartphone": return <Smartphone className={className} />;
    case "CheckCircle": return <CheckCircle className={className} />;
    case "CloudLightning": return <CloudLightning className={className} />;
    case "HeartHandshake": return <HeartHandshake className={className} />;
    case "RefreshCw": return <RefreshCw className={className} />;
    case "MessageCircleCode": return <MessageCircleCode className={className} />;
    case "MonitorSmartphone": return <MonitorSmartphone className={className} />;
    case "Check": return <Check className={className} />;
    default: return <Check className={className} />;
  }
}
