import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Zap, Mail, Lock, ArrowRight, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const success = await login(email, password);
    
    if (success) {
      toast.success('Welcome back!', {
        description: 'Redirecting to dashboard...',
      });
      navigate('/dashboard');
    } else {
      toast.error('Invalid credentials', {
        description: 'Please check your email and password.',
      });
    }
    
    setLoading(false);
  };

  const handleDemoLogin = async (role: 'admin' | 'mentor' | 'reviewer') => {
    const emails = {
      admin: 'admin@sparkhack.com',
      mentor: 'mentor@sparkhack.com',
      reviewer: 'reviewer@sparkhack.com',
    };
    setEmail(emails[role]);
    setPassword('demo123');
    setLoading(true);
    
    const success = await login(emails[role], 'demo123');
    if (success) {
      toast.success(`Logged in as ${role}`, {
        description: 'Welcome to SparkHack Command!',
      });
      navigate('/dashboard');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex particles-bg">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-spark-magenta/20 via-spark-purple/20 to-spark-cyan/20" />
        <div className="absolute inset-0">
          {/* Animated particles */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary/40 rounded-full float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 6}s`,
                animationDuration: `${4 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>
        
        <div className="relative z-10 flex flex-col justify-center px-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-spark-magenta via-spark-purple to-spark-cyan flex items-center justify-center glow">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-foreground">SparkHack</h1>
              <p className="text-lg text-muted-foreground">Command Center</p>
            </div>
          </div>
          
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Empower Your <span className="gradient-text">Hackathon</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-md mb-8">
            Real-time team monitoring, rich media review, feedback workflows, and powerful analytics — all in one place.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-spark-success/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-spark-success" />
              </div>
              <div>
                <p className="font-medium text-foreground">Live Activity Tracking</p>
                <p className="text-sm text-muted-foreground">Monitor team progress in real-time</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-spark-cyan/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-spark-cyan" />
              </div>
              <div>
                <p className="font-medium text-foreground">Smart Feedback System</p>
                <p className="text-sm text-muted-foreground">Review and score submissions efficiently</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-spark-magenta/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-spark-magenta" />
              </div>
              <div>
                <p className="font-medium text-foreground">Advanced Analytics</p>
                <p className="text-sm text-muted-foreground">Data-driven insights for better decisions</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-spark-magenta via-spark-purple to-spark-cyan flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">SparkHack</h1>
              <p className="text-sm text-muted-foreground">Command Center</p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-2">Welcome back</h2>
            <p className="text-muted-foreground">Sign in to access your mentor dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-12 bg-secondary/50 border-border/50 focus:border-primary/50 input-glow"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 h-12 bg-secondary/50 border-border/50 focus:border-primary/50 input-glow"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-gradient-to-r from-spark-magenta via-spark-purple to-spark-cyan text-white font-semibold hover:opacity-90 transition-opacity gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </Button>
          </form>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Quick Demo Access</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleDemoLogin('admin')}
                disabled={loading}
                className="h-auto py-3 flex flex-col items-center gap-1 border-primary/30 hover:bg-primary/10 hover:border-primary/50"
              >
                <span className="text-xs font-semibold text-primary">Admin</span>
                <span className="text-[10px] text-muted-foreground">Full Access</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleDemoLogin('mentor')}
                disabled={loading}
                className="h-auto py-3 flex flex-col items-center gap-1 border-spark-cyan/30 hover:bg-spark-cyan/10 hover:border-spark-cyan/50"
              >
                <span className="text-xs font-semibold text-spark-cyan">Mentor</span>
                <span className="text-[10px] text-muted-foreground">Team Review</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleDemoLogin('reviewer')}
                disabled={loading}
                className="h-auto py-3 flex flex-col items-center gap-1 border-spark-magenta/30 hover:bg-spark-magenta/10 hover:border-spark-magenta/50"
              >
                <span className="text-xs font-semibold text-spark-magenta">Reviewer</span>
                <span className="text-[10px] text-muted-foreground">Judging Only</span>
              </Button>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Need help?{' '}
            <a href="#" className="text-primary hover:underline">
              Contact Support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
