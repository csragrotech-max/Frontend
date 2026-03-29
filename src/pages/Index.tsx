import { useState, useEffect, useCallback } from "react";
import Navbar from "@/components/Navbar";
import AddUserForm from "@/components/AddUserForm";
import UsersTable from "@/components/UsersTable";
import { fetchUsers, type User } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const { toast } = useToast();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchUsers();
      setUsers(data);
    } catch (err: unknown) {
      toast({
        title: "Error",
        description: err instanceof Error ? err.message : "Failed to load users",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container py-8 space-y-8">
        <AddUserForm onUserAdded={loadUsers} />
        <UsersTable users={users} loading={loading} onRefresh={loadUsers} />
      </main>
    </div>
  );
};

export default Index;
