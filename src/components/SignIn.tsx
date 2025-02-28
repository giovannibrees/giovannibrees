
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast({
        variant: "destructive",
        title: "Authentication Failed",
        description: "Email or password is incorrect. Please try again.",
      });
    }, 1000);
  };

  return (
    <div className="w-full max-w-md mx-auto my-16 relative z-10">
      <div className="glass-effect rounded-2xl px-8 py-10 shadow-2xl border border-white/10 backdrop-blur-xl relative overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-accent/5 rounded-full blur-3xl"></div>
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2 animate-fade-in">Sign In</h2>
          <p className="text-white/60 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Access your account
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <label htmlFor="email" className="block text-sm font-medium text-white/80">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
              placeholder="your@email.com"
            />
          </div>
          
          <div className="space-y-2 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="flex justify-between">
              <label htmlFor="password" className="block text-sm font-medium text-white/80">
                Password
              </label>
              <a href="#" className="text-sm text-accent hover:text-accent/80 transition-colors">
                Forgot password?
              </a>
            </div>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
              placeholder="••••••••"
            />
          </div>
          
          <Button
            type="submit"
            className="w-full py-6 mt-8 bg-white text-black hover:bg-white/90 flex items-center justify-center gap-2 hover:scale-[1.02] transition-all duration-300 animate-fade-in shadow-lg hover:shadow-xl"
            disabled={isLoading}
            style={{ animationDelay: '0.4s' }}
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </Button>
          
          <p className="text-center text-white/60 mt-6 text-sm animate-fade-in" style={{ animationDelay: '0.5s' }}>
            Don't have an account?{" "}
            <a href="#" className="text-accent hover:text-accent/80 transition-colors">
              Sign up
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignIn;
