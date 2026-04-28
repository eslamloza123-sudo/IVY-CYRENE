'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Clock, Edit, ImageIcon, Save, X } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { Skeleton } from '@/components/ui/skeleton'
import { useLanguageStore } from '@/lib/store/language-store'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import type { Restaurant, Hotel } from '@/lib/types/database'

const restaurantImages: Record<string, string> = {
  italian: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
  mexican: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80',
  seafood: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80',
  oriental: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
}

interface RestaurantWithHotel extends Restaurant {
  hotel?: Hotel
}

export default function AdminRestaurantsPage() {
  const { t } = useLanguageStore()
  const [restaurants, setRestaurants] = useState<RestaurantWithHotel[]>([])
  const [loading, setLoading] = useState(true)
  const [editingRestaurant, setEditingRestaurant] = useState<RestaurantWithHotel | null>(null)
  const [saving, setSaving] = useState(false)

  const fetchRestaurants = async () => {
    const supabase = createClient()
    const { data } = await supabase
      .from('restaurants')
      .select('*, hotel:hotels(*)')
      .order('name')

    setRestaurants(data || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchRestaurants()
  }, [])

  const handleSave = async () => {
    if (!editingRestaurant) return
    setSaving(true)

    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('restaurants')
        .update({
          name: editingRestaurant.name,
          description: editingRestaurant.description,
          opening_time: editingRestaurant.opening_time,
          closing_time: editingRestaurant.closing_time,
          status: editingRestaurant.status,
          image_url: editingRestaurant.image_url,
        })
        .eq('id', editingRestaurant.id)

      if (error) throw error

      toast.success(t.admin.restaurants.updateSuccess)
      setEditingRestaurant(null)
      fetchRestaurants()
    } catch (error) {
      toast.error('Failed to update restaurant')
    } finally {
      setSaving(false)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'open':
        return <Badge className="bg-emerald-100 text-emerald-700">{t.restaurants.status.open}</Badge>
      case 'closed':
        return <Badge variant="secondary">{t.restaurants.status.closed}</Badge>
      case 'fully_booked':
        return <Badge variant="destructive">{t.restaurants.status.fullyBooked}</Badge>
      default:
        return null
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t.admin.restaurants.title}</h1>
        <p className="text-muted-foreground">
          Manage restaurant details, images, and availability
        </p>
      </div>

      {/* Restaurant Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array(6).fill(0).map((_, i) => (
            <Card key={i}>
              <Skeleton className="h-48 rounded-t-lg" />
              <CardContent className="p-4">
                <Skeleton className="h-6 w-32 mb-2" />
                <Skeleton className="h-4 w-full mb-4" />
                <Skeleton className="h-10 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map((restaurant) => (
            <Card key={restaurant.id} className="overflow-hidden">
              <div className="relative h-48">
                <Image
                  src={restaurant.image_url || restaurantImages[restaurant.slug] || restaurantImages.italian}
                  alt={restaurant.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-3 right-3">
                  {getStatusBadge(restaurant.status)}
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-lg">{restaurant.name}</h3>
                    <p className="text-sm text-muted-foreground">{restaurant.hotel?.name}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {restaurant.description}
                </p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <Clock className="h-4 w-4" />
                  <span>{restaurant.opening_time} - {restaurant.closing_time}</span>
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setEditingRestaurant(restaurant)}
                >
                  <Edit className="h-4 w-4" />
                  {t.common.edit}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={!!editingRestaurant} onOpenChange={() => setEditingRestaurant(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{t.admin.restaurants.editRestaurant}</DialogTitle>
          </DialogHeader>
          
          {editingRestaurant && (
            <div className="space-y-4">
              <FieldGroup>
                <Field>
                  <FieldLabel>{t.admin.restaurants.name}</FieldLabel>
                  <Input
                    value={editingRestaurant.name}
                    onChange={(e) => setEditingRestaurant({ ...editingRestaurant, name: e.target.value })}
                  />
                </Field>
              </FieldGroup>

              <FieldGroup>
                <Field>
                  <FieldLabel>{t.admin.restaurants.description}</FieldLabel>
                  <Textarea
                    value={editingRestaurant.description || ''}
                    onChange={(e) => setEditingRestaurant({ ...editingRestaurant, description: e.target.value })}
                    rows={3}
                  />
                </Field>
              </FieldGroup>

              <FieldGroup>
                <Field>
                  <FieldLabel>{t.admin.restaurants.image}</FieldLabel>
                  <Input
                    value={editingRestaurant.image_url || ''}
                    onChange={(e) => setEditingRestaurant({ ...editingRestaurant, image_url: e.target.value })}
                    placeholder="https://..."
                  />
                </Field>
              </FieldGroup>

              <div className="grid grid-cols-2 gap-4">
                <FieldGroup>
                  <Field>
                    <FieldLabel>{t.admin.restaurants.openingTime}</FieldLabel>
                    <Input
                      type="time"
                      value={editingRestaurant.opening_time}
                      onChange={(e) => setEditingRestaurant({ ...editingRestaurant, opening_time: e.target.value })}
                    />
                  </Field>
                </FieldGroup>

                <FieldGroup>
                  <Field>
                    <FieldLabel>{t.admin.restaurants.closingTime}</FieldLabel>
                    <Input
                      type="time"
                      value={editingRestaurant.closing_time}
                      onChange={(e) => setEditingRestaurant({ ...editingRestaurant, closing_time: e.target.value })}
                    />
                  </Field>
                </FieldGroup>
              </div>

              <FieldGroup>
                <Field>
                  <FieldLabel>{t.admin.restaurants.status}</FieldLabel>
                  <Select
                    value={editingRestaurant.status}
                    onValueChange={(value: 'open' | 'closed' | 'fully_booked') => 
                      setEditingRestaurant({ ...editingRestaurant, status: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="open">{t.restaurants.status.open}</SelectItem>
                      <SelectItem value="closed">{t.restaurants.status.closed}</SelectItem>
                      <SelectItem value="fully_booked">{t.restaurants.status.fullyBooked}</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              </FieldGroup>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingRestaurant(null)}>
              {t.common.cancel}
            </Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? t.common.loading : t.common.save}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
