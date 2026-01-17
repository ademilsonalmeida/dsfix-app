"use client";

import { useSession, signOut } from "next-auth/react";
import { useEffect, useState, useCallback } from "react";
import { RequestsList } from "@/components/admin/requests-list";
import { RequestFilters } from "@/components/admin/request-filters";
import { RequestDetail } from "@/components/admin/request-detail";
import {
  getRequests,
  getRequestDetail,
  getAdminUsers,
  type RequestFilters as Filters,
} from "@/lib/actions/requests";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Package, LogOut, Home } from "lucide-react";

interface Request {
  id: string;
  numero: string;
  solicitanteNome: string;
  solicitanteDepartamento: string;
  descricao: string;
  urgencia: string;
  status: string;
  criadoEm: Date;
  equipamento?: { nome: string; codigo: string; local: string } | null;
  responsavel?: { id: string; nome: string } | null;
}

interface AdminUser {
  id: string;
  nome: string;
  email: string;
}

interface RequestDetail {
  id: string;
  numero: string;
  solicitanteNome: string;
  solicitanteDepartamento: string;
  descricao: string;
  urgencia: string;
  status: string;
  fotoUrl?: string | null;
  criadoEm: Date;
  equipamento?: { nome: string; codigo: string; local: string } | null;
  responsavel?: { id: string; nome: string } | null;
  historico?: Array<{
    id: string;
    statusAnterior: string | null;
    statusNovo: string;
    observacao: string | null;
    criadoEm: Date;
    alteradoPor?: { nome: string } | null;
  }>;
}

export default function AdminDashboard() {
  const { data: session } = useSession();
  const [requests, setRequests] = useState<Request[]>([]);
  const [filteredRequests, setFilteredRequests] = useState<Request[]>([]);
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<RequestDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState<Filters>({});

  // Stats
  const [stats, setStats] = useState({
    pendente: 0,
    emAndamento: 0,
    total: 0,
  });

  const loadRequests = async () => {
    setIsLoading(true);
    try {
      const result = await getRequests();
      if (result.success && result.data) {
        setRequests(result.data as Request[]);
      }
    } catch (error) {
      console.error("Error loading requests:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadAdminUsers = async () => {
    try {
      const result = await getAdminUsers();
      if (result.success && result.data) {
        setAdminUsers(result.data as AdminUser[]);
      }
    } catch (error) {
      console.error("Error loading admin users:", error);
    }
  };

  const applyFilters = useCallback(() => {
    let filtered = [...requests];

    if (filters.status) {
      filtered = filtered.filter((r) => r.status === filters.status);
    }

    if (filters.urgencia) {
      filtered = filtered.filter((r) => r.urgencia === filters.urgencia);
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(
        (r) =>
          r.solicitanteNome.toLowerCase().includes(searchLower) ||
          r.numero.toLowerCase().includes(searchLower)
      );
    }

    setFilteredRequests(filtered);
  }, [requests, filters]);

  const calculateStats = useCallback(() => {
    const pendente = filteredRequests.filter((r) => r.status === "PENDENTE").length;
    const emAndamento = filteredRequests.filter((r) => r.status === "EM_ANDAMENTO").length;
    setStats({
      pendente,
      emAndamento,
      total: filteredRequests.length,
    });
  }, [filteredRequests]);

  useEffect(() => {
    loadRequests();
    loadAdminUsers();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  useEffect(() => {
    calculateStats();
  }, [calculateStats]);

  const handleFilterChange = (newFilters: Filters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleRequestClick = async (id: string) => {
    try {
      const result = await getRequestDetail(id);
      if (result.success && result.data) {
        setSelectedRequest(result.data as RequestDetail);
      }
    } catch (error) {
      console.error("Error loading request detail:", error);
    }
  };

  const handleCloseDetail = () => {
    setSelectedRequest(null);
  };

  const handleUpdate = () => {
    loadRequests();
    handleCloseDetail();
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8 bg-muted">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex">
            <Link href="/" className="sm:w-auto mr-4 flex items-center">
              <Home className="w-8 h-8 text-primary" />
            </Link>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold">Dashboard Admin</h1>
              <p className="text-sm sm:text-base text-muted-foreground mt-2">
                Bem-vindo{session?.user?.name ? `, ${session.user.name}` : ""}!
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="w-full sm:w-auto"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sair
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base sm:text-lg">Solicitações Pendentes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl sm:text-3xl font-bold text-primary">{stats.pendente}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base sm:text-lg">Em Andamento</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl sm:text-3xl font-bold text-accent-foreground">
                {stats.emAndamento}
              </p>
            </CardContent>
          </Card>

          <Card className="sm:col-span-2 lg:col-span-1">
            <CardHeader className="pb-3">
              <CardTitle className="text-base sm:text-lg">Total de Solicitações</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl sm:text-3xl font-bold text-foreground">{stats.total}</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base sm:text-lg">Ações Rápidas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              <Link href="/admin/equipamentos">
                <Button
                  variant="outline"
                  className="w-full h-16 sm:h-20 flex flex-col items-center justify-center gap-2"
                >
                  <Package className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                  <span className="text-sm sm:text-base font-semibold">Gerenciar Equipamentos</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Filtros</CardTitle>
          </CardHeader>
          <CardContent>
            <RequestFilters onFilterChange={handleFilterChange} />
          </CardContent>
        </Card>

        {/* Requests List */}
        <Card>
          <CardHeader>
            <CardTitle>Solicitações</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Carregando solicitações...</p>
              </div>
            ) : (
              <RequestsList requests={filteredRequests} onRequestClick={handleRequestClick} />
            )}
          </CardContent>
        </Card>
      </div>

      {/* Request Detail Modal */}
      {selectedRequest && (
        <RequestDetail
          request={selectedRequest}
          adminUsers={adminUsers}
          onClose={handleCloseDetail}
          onUpdate={handleUpdate}
        />
      )}
    </div>
  );
}
