import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/config/supabaseClient";

export interface SupabaseUser {
  id:string,
  email?:string | null
}

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  // redirect if already logged in
  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (data?.user) navigate("/dashboard");
    };
    checkUser();
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (!isLogin) {
        // ✅ Check if email is already registered
        const { data: allUsers, error: listError } =
          await supabase.auth.admin.listUsers();
          const users: SupabaseUser[] = allUsers?.users || []; 
        if (listError) throw listError;

        const exists = users?.some(
          (u) => u.email?.toLowerCase() === email.toLowerCase()
        );

        if (exists) {
          toast({
            title: "Email already exists",
            description:
              "This email is already registered. Please sign in instead.",
            variant: "destructive",
          });
          setIsLoading(false);
          return;
        }
      }

      // ✅ Continue to login or signup
      let response:
        | Awaited<ReturnType<typeof supabase.auth.signInWithPassword>>
        | Awaited<ReturnType<typeof supabase.auth.signUp>>;

      if (isLogin) {
        response = await supabase.auth.signInWithPassword({ email, password });
      } else {
        response = await supabase.auth.signUp({ email, password });
      }

      if (response.error) {
        toast({
          title: "Error",
          description: response.error.message,
          variant: "destructive",
        });
        return;
      }

      toast({
        title: isLogin ? "Login successful!" : "Account created!",
        description: isLogin
          ? "Welcome back!"
          : "Check your email for confirmation if required.",
      });

      navigate("/dashboard");
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message || "Something went wrong.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-latte via-cream to-latte p-4">
      <Card className="w-full max-w-md p-8 shadow-medium">
        <div className="flex flex-col items-center mb-8">
          <Coffee className="h-16 w-16 text-primary mb-4" />
          <h1 className="text-3xl font-bold text-foreground">Coffee POS</h1>
          <p className="text-muted-foreground mt-2">
            {isLogin ? "Sign in to your account" : "Create a new account"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : isLogin ? "Sign In" : "Sign Up"}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm text-primary hover:underline"
          >
            {isLogin
              ? "Don't have an account? Sign up"
              : "Already have an account? Sign in"}
          </button>
        </div>
      </Card>
    </div>
  );
}
