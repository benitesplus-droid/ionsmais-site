import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    let hasInitializedSession = false;

    const applySignedOutState = () => {
      if (!isMounted) return;
      setUser(null);
      setIsAdmin(false);
      setLoading(false);
    };

    const fetchAdminStatus = async (currentUser: User) => {
      if (!isMounted) return;

      setUser(currentUser);
      setLoading(true);

      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", currentUser.id)
        .eq("role", "admin")
        .maybeSingle();

      if (!isMounted) return;

      setIsAdmin(!error && !!data);
      setLoading(false);
    };

    const syncAuthState = (currentUser: User | null) => {
      if (!currentUser) {
        applySignedOutState();
        return;
      }

      void fetchAdminStatus(currentUser);
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (!hasInitializedSession && event === "INITIAL_SESSION") {
          return;
        }

        if (!hasInitializedSession && !session?.user) {
          return;
        }

        syncAuthState(session?.user ?? null);
      }
    );

    void supabase.auth.getSession().then(({ data: { session } }) => {
      hasInitializedSession = true;
      syncAuthState(session?.user ?? null);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signIn = (email: string, password: string) =>
    supabase.auth.signInWithPassword({ email, password });

  const signOut = () => supabase.auth.signOut();

  return { user, isAdmin, loading, signIn, signOut };
}
