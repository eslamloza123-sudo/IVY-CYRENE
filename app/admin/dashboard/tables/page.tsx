'use client'

import { useEffect, useState } from 'react'
import { Plus, Edit, Trash2, Users, TableProperties } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import { useLanguageStore } from '@/lib/store/language-store'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import type { Table, Restaurant } from '@/lib/types/database'

interface TableWithRestaurant extends Table {
  restaurant?: Restaurant
}

export default function AdminTablesPage() {
  const { t } = useLanguageStore()
  const [tables, setTables] = useState<TableWithRestaurant[]>([])
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedRestaurant, setSelectedRestaurant] = useState<string>('all')
  const [editingTable, setEditingTable] = useState<TableWithRestaurant | null>(null)
  const [isNew, setIsNew] = useState(false)
  const [deleteTable, setDeleteTable] = useState<TableWithRestaurant | null>(null)
  const [saving, setSaving] = useState(false)

  const fetchData = async () => {
    const supabase = createClient()

    const [tablesRes, restaurantsRes] = await Promise.all([
      supabase
        .from('tables')
        .select('*, restaurant:restaurants(*)')
        .order('restaurant_id')
        .order('table_number'),
      supabase.from('restaurants').select('*').order('name'),
    ])

    setTables(tablesRes.data || [])
    setRestaurants(restaurantsRes.data || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchData()
  }, [])

  const filteredTables = selectedRestaurant === 'all'
    ? tables
    : tables.filter((t) => t.restaurant_id === selectedRestaurant)

  const handleAddTable = () => {
    setIsNew(true)
    setEditingTable({
      id: '',
      restaurant_id: selectedRestaurant !== 'all' ? selectedRestaurant : restaurants[0]?.id || '',
      table_number: Math.max(...tables.map(t => t.table_number), 0) + 1,
      capacity: 4,
      position_x: 0,
      position_y: 0,
      status: 'available',
      created_at: '',
      updated_at: '',
    })
  }

  const handleSave = async () => {
    if (!editingTable) return
    setSaving(true)

    try {
      const supabase = createClient()

      if (isNew) {
        const { error } = await supabase.from('tables').insert({
          restaurant_id: editingTable.restaurant_id,
          table_number: editingTable.table_number,
          capacity: editingTable.capacity,
          position_x: editingTable.position_x,
          position_y: editingTable.position_y,
          status: editingTable.status,
        })
        if (error) throw error
        toast.success('Table added successfully')
      } else {
        const { error } = await supabase
          .from('tables')
          .update({
            table_number: editingTable.table_number,
            capacity: editingTable.capacity,
            position_x: editingTable.position_x,
            position_y: editingTable.position_y,
            status: editingTable.status,
          })
          .eq('id', editingTable.id)
        if (error) throw error
        toast.success('Table updated successfully')
      }

      setEditingTable(null)
      setIsNew(false)
      fetchData()
    } catch (error) {
      toast.error('Failed to save table')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!deleteTable) return

    try {
      const supabase = createClient()
      const { error } = await supabase.from('tables').delete().eq('id', deleteTable.id)
      if (error) throw error

      toast.success('Table deleted successfully')
      setDeleteTable(null)
      fetchData()
    } catch (error) {
      toast.error('Failed to delete table')
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'available':
        return <Badge className="bg-emerald-100 text-emerald-700">Available</Badge>
      case 'reserved':
        return <Badge className="bg-amber-100 text-amber-700">Reserved</Badge>
      case 'blocked':
        return <Badge variant="destructive">Blocked</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  // Group tables by restaurant
  const tablesByRestaurant = restaurants.map((restaurant) => ({
    restaurant,
    tables: tables.filter((t) => t.restaurant_id === restaurant.id),
  }))

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t.admin.tables.title}</h1>
          <p className="text-muted-foreground">
            Manage table configurations for each restaurant
          </p>
        </div>
        <Button onClick={handleAddTable}>
          <Plus className="h-4 w-4" />
          {t.admin.tables.addTable}
        </Button>
      </div>

      {/* Restaurant Filter */}
      <div className="flex gap-4">
        <Select value={selectedRestaurant} onValueChange={setSelectedRestaurant}>
          <SelectTrigger className="w-[250px]">
            <TableProperties className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filter by Restaurant" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t.common.all} Restaurants</SelectItem>
            {restaurants.map((r) => (
              <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Tables Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {Array(12).fill(0).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      ) : selectedRestaurant === 'all' ? (
        // Show tables grouped by restaurant
        <div className="space-y-8">
          {tablesByRestaurant.map(({ restaurant, tables }) => (
            <div key={restaurant.id}>
              <h3 className="text-lg font-semibold mb-4">{restaurant.name}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {tables.map((table) => (
                  <TableCard
                    key={table.id}
                    table={table}
                    onEdit={() => {
                      setIsNew(false)
                      setEditingTable(table)
                    }}
                    onDelete={() => setDeleteTable(table)}
                    getStatusBadge={getStatusBadge}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredTables.map((table) => (
            <TableCard
              key={table.id}
              table={table}
              onEdit={() => {
                setIsNew(false)
                setEditingTable(table)
              }}
              onDelete={() => setDeleteTable(table)}
              getStatusBadge={getStatusBadge}
            />
          ))}
        </div>
      )}

      {/* Edit/Add Dialog */}
      <Dialog open={!!editingTable} onOpenChange={() => { setEditingTable(null); setIsNew(false); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {isNew ? t.admin.tables.addTable : t.admin.tables.editTable}
            </DialogTitle>
          </DialogHeader>

          {editingTable && (
            <div className="space-y-4">
              {isNew && (
                <FieldGroup>
                  <Field>
                    <FieldLabel>Restaurant</FieldLabel>
                    <Select
                      value={editingTable.restaurant_id}
                      onValueChange={(value) => setEditingTable({ ...editingTable, restaurant_id: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {restaurants.map((r) => (
                          <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </FieldGroup>
              )}

              <div className="grid grid-cols-2 gap-4">
                <FieldGroup>
                  <Field>
                    <FieldLabel>{t.admin.tables.tableNumber}</FieldLabel>
                    <Input
                      type="number"
                      min="1"
                      value={editingTable.table_number}
                      onChange={(e) => setEditingTable({ ...editingTable, table_number: parseInt(e.target.value) || 1 })}
                    />
                  </Field>
                </FieldGroup>

                <FieldGroup>
                  <Field>
                    <FieldLabel>{t.admin.tables.capacity}</FieldLabel>
                    <Input
                      type="number"
                      min="1"
                      max="20"
                      value={editingTable.capacity}
                      onChange={(e) => setEditingTable({ ...editingTable, capacity: parseInt(e.target.value) || 1 })}
                    />
                  </Field>
                </FieldGroup>
              </div>

              <FieldGroup>
                <Field>
                  <FieldLabel>{t.admin.tables.status}</FieldLabel>
                  <Select
                    value={editingTable.status}
                    onValueChange={(value: 'available' | 'reserved' | 'blocked') =>
                      setEditingTable({ ...editingTable, status: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="available">Available</SelectItem>
                      <SelectItem value="reserved">Reserved</SelectItem>
                      <SelectItem value="blocked">Blocked</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              </FieldGroup>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => { setEditingTable(null); setIsNew(false); }}>
              {t.common.cancel}
            </Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? t.common.loading : t.common.save}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteTable} onOpenChange={() => setDeleteTable(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.common.delete}</AlertDialogTitle>
            <AlertDialogDescription>
              {t.admin.tables.deleteConfirm}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t.common.cancel}</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
              {t.common.delete}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

function TableCard({
  table,
  onEdit,
  onDelete,
  getStatusBadge,
}: {
  table: TableWithRestaurant
  onEdit: () => void
  onDelete: () => void
  getStatusBadge: (status: string) => React.ReactNode
}) {
  return (
    <Card className={cn(
      'hover:shadow-lg transition-shadow',
      table.status === 'blocked' && 'opacity-60'
    )}>
      <CardContent className="p-4 text-center">
        <div className="text-3xl font-bold text-foreground mb-2">
          {table.table_number}
        </div>
        <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground mb-3">
          <Users className="h-4 w-4" />
          <span>{table.capacity} seats</span>
        </div>
        {getStatusBadge(table.status)}
        <div className="flex justify-center gap-2 mt-4">
          <Button variant="ghost" size="icon-sm" onClick={onEdit}>
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon-sm" className="text-destructive" onClick={onDelete}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
