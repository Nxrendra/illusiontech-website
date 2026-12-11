'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { PlusCircle, Loader2, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { IServiceData } from '@/lib/models/Service';
import ServiceList from './ServiceList';
import ServiceForm from './ServiceForm';

type SerializedService = IServiceData & {
  _id: string;
};

interface ServiceManagerProps {
  initialServices: SerializedService[];
}

export default function ServiceManager({ initialServices }: ServiceManagerProps) {
  const [services, setServices] = useState(initialServices);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [editingService, setEditingService] = useState<SerializedService | null>(null);

  const handleAddClick = () => {
    setEditingService(null);
    setIsFormOpen(true);
  };

  const handleEditClick = (service: SerializedService) => {
    setEditingService(service);
    setIsFormOpen(true);
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingService(null);
  };

  const handleSave = (savedService: SerializedService) => {
    let updatedServices;
    if (editingService) {
      // Update existing service
      updatedServices = services.map((s) => (s._id === savedService._id ? savedService : s));
    } else {
      // Add new service
      updatedServices = [savedService, ...services];
    }
    // Re-sort the services array to match the server-side sorting
    updatedServices.sort((a, b) => {
      const posA = a.position ?? 99;
      const posB = b.position ?? 99;
      if (posA !== posB) return posA - posB;
      return a.name.localeCompare(b.name);
    });
    setServices(updatedServices);
    handleFormClose();
  };

  const handleRemove = async (serviceId: string) => {
    try {
      const response = await fetch(`/api/admin/services/${serviceId}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || 'Failed to delete service.');
      }

      setServices(services.filter((s) => s._id !== serviceId));
      toast.success('Service removed successfully!');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred.';
      toast.error(errorMessage);
    }
  };

  const handleSyncDefaults = async () => {
    setIsSyncing(true);
    try {
      const response = await fetch('/api/admin/services/sync-defaults', {
        method: 'POST',
        credentials: 'include',
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || 'Failed to sync default packages.');
      }
      setServices(result.services);
      toast.success('Default packages synced to database!');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred.';
      toast.error(errorMessage);
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="bg-muted/50 p-6 rounded-lg border">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
        <h2 className="text-2xl font-bold text-foreground">Service Offerings</h2>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={handleSyncDefaults} disabled={isSyncing}>
            {isSyncing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
            Sync Default Packages
          </Button>
          <Button onClick={handleAddClick}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Service
          </Button>
        </div>
      </div>

      <ServiceList services={services} onEdit={handleEditClick} onRemove={handleRemove} />

      <ServiceForm isOpen={isFormOpen} onClose={handleFormClose} onSave={handleSave} service={editingService} />
    </div>
  );
}
