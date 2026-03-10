import { useState } from 'react'
import { Save } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type {
  HomicidePoint,
  UpdateHomicidePointDto,
  HomicideGender,
  HomicideWeapon,
} from '@/common/types/api/homicides'

const DEPARTAMENTOS = [
  'Montevideo', 'Canelones', 'Maldonado', 'Rocha', 'Treinta y Tres',
  'Cerro Largo', 'Rivera', 'Artigas', 'Salto', 'Paysandu',
  'Rio Negro', 'Soriano', 'Colonia', 'San Jose', 'Flores',
  'Florida', 'Lavalleja', 'Durazno', 'Tacuarembo',
]

const WEAPONS: HomicideWeapon[] = [
  'Arma de Fuego', 'Arma Blanca', 'Objeto', 'Otras', 'Desconocido',
]

const GENDERS: HomicideGender[] = ['Hombre', 'Mujer', 'Otro']

function apiDateToHtml(apiDate: string): string {
  const parts = apiDate.split('/')
  if (parts.length === 3) return `${parts[2]}-${parts[1]}-${parts[0]}`
  return apiDate
}

function htmlDateToApi(htmlDate: string): string {
  const [year, month, day] = htmlDate.split('-')
  return `${day}/${month}/${year}`
}

interface EditPointSheetProps {
  point: HomicidePoint | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (id: string, data: UpdateHomicidePointDto) => void
  isSaving?: boolean
}

function buildInitialForm(point: HomicidePoint) {
  return {
    department: point.department,
    address: point.address,
    date: apiDateToHtml(point.date),
    age: String(point.age),
    gender: point.gender,
    weapon: point.weapon,
    sourceUrl: point.sourceUrl ?? '',
    description: point.description ?? '',
    lat: String(point.lat),
    lng: String(point.lng),
  }
}

function EditForm({ point, onSave, isSaving }: { point: HomicidePoint; onSave: EditPointSheetProps['onSave']; isSaving?: boolean }) {
  const [form, setForm] = useState(() => buildInitialForm(point))

  function handleChange(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    const dto: UpdateHomicidePointDto = {
      department: form.department,
      address: form.address,
      date: htmlDateToApi(form.date),
      gender: form.gender as HomicideGender,
      age: Number(form.age),
      weapon: form.weapon as HomicideWeapon,
      lat: Number(form.lat),
      lng: Number(form.lng),
      ...(form.sourceUrl.trim() && { sourceUrl: form.sourceUrl.trim() }),
      ...(form.description.trim() && { description: form.description.trim() }),
    }

    onSave(point.id, dto)
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-4">
      <div className="space-y-2">
        <Label className="text-white/70">Departamento</Label>
        <Select value={form.department} onValueChange={(v) => handleChange('department', v)}>
          <SelectTrigger className="bg-white/5 border-white/10 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {DEPARTAMENTOS.map((d) => (
              <SelectItem key={d} value={d}>{d}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="text-white/70">Direccion</Label>
        <Input
          value={form.address}
          onChange={(e) => handleChange('address', e.target.value)}
          className="bg-white/5 border-white/10 text-white"
        />
      </div>

      <div className="space-y-2">
        <Label className="text-white/70">Fecha</Label>
        <Input
          type="date"
          value={form.date}
          onChange={(e) => handleChange('date', e.target.value)}
          className="bg-white/5 border-white/10 text-white"
        />
      </div>

      <div className="space-y-2">
        <Label className="text-white/70">Edad</Label>
        <Input
          type="number"
          min={0}
          max={120}
          value={form.age}
          onChange={(e) => handleChange('age', e.target.value)}
          className="bg-white/5 border-white/10 text-white"
        />
      </div>

      <div className="space-y-2">
        <Label className="text-white/70">Sexo</Label>
        <Select value={form.gender} onValueChange={(v) => handleChange('gender', v)}>
          <SelectTrigger className="bg-white/5 border-white/10 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {GENDERS.map((g) => (
              <SelectItem key={g} value={g}>{g}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="text-white/70">Arma</Label>
        <Select value={form.weapon} onValueChange={(v) => handleChange('weapon', v)}>
          <SelectTrigger className="bg-white/5 border-white/10 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {WEAPONS.map((w) => (
              <SelectItem key={w} value={w}>{w}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-2">
          <Label className="text-white/70">Latitud</Label>
          <Input
            type="number"
            step="any"
            value={form.lat}
            onChange={(e) => handleChange('lat', e.target.value)}
            className="bg-white/5 border-white/10 text-white"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-white/70">Longitud</Label>
          <Input
            type="number"
            step="any"
            value={form.lng}
            onChange={(e) => handleChange('lng', e.target.value)}
            className="bg-white/5 border-white/10 text-white"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-white/70">Fuente URL</Label>
        <Input
          type="url"
          value={form.sourceUrl}
          onChange={(e) => handleChange('sourceUrl', e.target.value)}
          className="bg-white/5 border-white/10 text-white"
        />
      </div>

      <div className="space-y-2">
        <Label className="text-white/70">Descripcion</Label>
        <Textarea
          value={form.description}
          onChange={(e) => handleChange('description', e.target.value)}
          rows={3}
          className="bg-white/5 border-white/10 text-white resize-none"
        />
      </div>

      <Button
        type="submit"
        disabled={isSaving}
        className="w-full bg-purple-600 hover:bg-purple-700 text-white"
      >
        <Save className="size-4" />
        Guardar Cambios
      </Button>
    </form>
  )
}

export function EditPointSheet({ point, open, onOpenChange, onSave, isSaving }: EditPointSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="overflow-y-auto bg-[#0f0f23] text-white border-white/10">
        <SheetHeader>
          <SheetTitle className="text-white">Editar Punto</SheetTitle>
        </SheetHeader>
        {point && (
          <EditForm key={point.id} point={point} onSave={onSave} isSaving={isSaving} />
        )}
      </SheetContent>
    </Sheet>
  )
}
