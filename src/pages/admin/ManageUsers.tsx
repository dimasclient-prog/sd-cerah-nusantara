import { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Users, Search, Shield, ShieldOff } from "lucide-react";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { useSchoolMock } from "@/context/SchoolMockContext";

const ManageUsers = () => {
  const { users, toggleUserAdmin } = useSchoolMock();
  const [searchQuery, setSearchQuery] = useState("");

  const handleToggle = (userId: string, currentlyAdmin: boolean) => {
    toggleUserAdmin(userId);
    toast.success(
      currentlyAdmin ? "Hak admin dicabut (Mockup)" : "Hak admin diberikan (Mockup)"
    );
  };

  const filteredUsers = users.filter(
    (u) =>
      u.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.role_label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Kelola Pengguna</h1>
          <p className="text-muted-foreground mt-1">
            Daftar akun pengelola dan staf sekolah (Data Mockup)
          </p>
        </div>

        <Card className="border-border">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Daftar Pengguna ({filteredUsers.length})
              </CardTitle>
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Cari pengguna..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="max-w-xs"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama</TableHead>
                  <TableHead>Jabatan</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Terdaftar</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium text-foreground">{user.full_name}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </TableCell>
                    <TableCell>{user.role_label}</TableCell>
                    <TableCell>
                      <span
                        className={`text-xs font-semibold ${
                          user.is_admin ? "text-primary" : "text-muted-foreground"
                        }`}
                      >
                        {user.is_admin ? "Admin" : "Staf"}
                      </span>
                    </TableCell>
                    <TableCell className="tabular-nums text-sm text-muted-foreground">
                      {format(new Date(user.created_at), "dd MMM yyyy", {
                        locale: localeId,
                      })}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant={user.is_admin ? "outline" : "default"}
                        size="sm"
                        onClick={() => handleToggle(user.user_id, user.is_admin)}
                        className="gap-1.5"
                      >
                        {user.is_admin ? (
                          <>
                            <ShieldOff className="h-4 w-4" />
                            Cabut Admin
                          </>
                        ) : (
                          <>
                            <Shield className="h-4 w-4" />
                            Jadikan Admin
                          </>
                        )}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default ManageUsers;
