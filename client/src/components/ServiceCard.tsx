import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  delay?: number;
  colorClass?: string;
}

export function ServiceCard({ title, description, icon: Icon, delay = 0, colorClass = "text-primary" }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      viewport={{ once: true }}
      className="h-full"
    >
      <Card className="h-full border-none shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group overflow-hidden bg-white/50 backdrop-blur-sm">
        <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${colorClass} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
        
        <CardHeader className="space-y-4">
          <div className={`w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-300`}>
            <Icon className={`w-6 h-6 ${colorClass}`} />
          </div>
          <CardTitle className="text-xl font-bold tracking-tight">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-base leading-relaxed text-muted-foreground">
            {description}
          </CardDescription>
        </CardContent>
      </Card>
    </motion.div>
  );
}
