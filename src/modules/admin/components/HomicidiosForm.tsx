import { useState } from 'react'
import { Send } from 'lucide-react'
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
  CreateHomicidePointDto,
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
  'Arma de Fuego',
  'Arma Blanca',
  'Objeto',
  'Otras',
  'Desconocido',
]

const GENDERS: { label: string; value: HomicideGender }[] = [
  { label: 'Hombre', value: 'Hombre' },
  { label: 'Mujer', value: 'Mujer' },
  { label: 'Otro', value: 'Otro' },
]

interface FormState {
  department: string
  address: string
  date: string // HTML date input: YYYY-MM-DD
  age: string
  gender: string
  weapon: string
  sourceUrl: string
  description: string
  lat: string
  lng: string
}

const EMPTY_FORM: FormState = {
  department: '',
  address: '',
  date: '',
  age: '',
  gender: '',
  weapon: '',
  sourceUrl: '',
  description: '',
  lat: '',
  lng: '',
}

type FormField = keyof FormState

const REQUIRED_FIELDS: FormField[] = [
  'department', 'address', 'date', 'gender', 'weapon', 'lat', 'lng',
]

interface HomicidiosFormProps {
  onSubmit: (data: CreateHomicidePointDto) => void
  isSubmitting?: boolean
  initialCoords?: { lat: number; lng: number } | null
}

function formatDateToApi(htmlDate: string): string {
  const [year, month, day] = htmlDate.split('-')
  return `${day}/${month}/${year}`
}

export function HomicidiosForm({ onSubmit, isSubmitting, initialCoords }: HomicidiosFormProps) {
  const [form, setForm] = useState<FormState>({ ...EMPTY_FORM })
  const [errors, setErrors] = useState<Partial<Record<FormField, string>>>({})
  const [submitted, setSubmitted] = useState(false)

  // Update coords when map is clicked
  if (initialCoords) {
    const latStr = initialCoords.lat.toFixed(6)
    const lngStr = initialCoords.lng.toFixed(6)
    if (form.lat !== latStr || form.lng !== lngStr) {
      setForm((prev) => ({ ...prev, lat: latStr, lng: lngStr }))
    }
  }

  function handleChange(field: FormField, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (submitted) {
      validateField(field, value)
    }
  }

  function validateField(field: FormField, value: string) {
    let error = ''
    if (REQUIRED_FIELDS.includes(field) && !value.trim()) {
      error = 'Required field'
    }
    if (field === 'age' && value.trim()) {
      const num = Number(value)
      if (isNaN(num) || num < 0 || num > 120) {
        error = 'Age must be between 0 and 120'
      }
    }
    if (field === 'lat' && value.trim()) {
      const num = Number(value)
      if (isNaN(num) || num < -90 || num > 90) error = 'Invalid latitude'
    }
    if (field === 'lng' && value.trim()) {
      const num = Number(value)
      if (isNaN(num) || num < -180 || num > 180) error = 'Invalid longitude'
    }
    setErrors((prev) => ({ ...prev, [field]: error }))
    return !error
  }

  function validate(): boolean {
    const newErrors: typeof errors = {}
    let valid = true
    for (const field of Object.keys(form) as FormField[]) {
      const value = form[field]
      if (REQUIRED_FIELDS.includes(field) && !value.trim()) {
        newErrors[field] = 'Required field'
        valid = false
      }
    }
    if (form.age.trim()) {
      const num = Number(form.age)
      if (isNaN(num) || num < 0 || num > 120) {
        newErrors.age = 'Age must be between 0 and 120'
        valid = false
      }
    }
    if (form.lat.trim()) {
      const num = Number(form.lat)
      if (isNaN(num) || num < -90 || num > 90) { newErrors.lat = 'Invalid latitude'; valid = false }
    }
    if (form.lng.trim()) {
      const num = Number(form.lng)
      if (isNaN(num) || num < -180 || num > 180) { newErrors.lng = 'Invalid longitude'; valid = false }
    }
    setErrors(newErrors)
    return valid
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    if (!validate()) return

    const dto: CreateHomicidePointDto = {
      department: form.department,
      address: form.address,
      date: formatDateToApi(form.date),
      gender: form.gender as HomicideGender,
      age: form.age.trim() ? Number(form.age) : 0,
      weapon: form.weapon as HomicideWeapon,
      lat: Number(form.lat),
      lng: Number(form.lng),
      ...(form.sourceUrl.trim() && { sourceUrl: form.sourceUrl.trim() }),
      ...(form.description.trim() && { description: form.description.trim() }),
    }

    onSubmit(dto)
    setForm({ ...EMPTY_FORM })
    setSubmitted(false)
    setErrors({})
  }

  function fieldClass(field: FormField) {
    return errors[field] ? 'border-red-500/50' : ''
  }

  function requiredMark() {
    return <span className="text-red-400">*</span>
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="department" className="text-white/70">Departamento {requiredMark()}</Label>
          <Select value={form.department} onValueChange={(v) => handleChange('department', v)}>
            <SelectTrigger id="department" className={`bg-white/5 border-white/10 text-white ${fieldClass('department')}`}>
              <SelectValue placeholder="Seleccionar departamento" />
            </SelectTrigger>
            <SelectContent>
              {DEPARTAMENTOS.map((d) => (
                <SelectItem key={d} value={d}>{d}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.department && <p className="text-xs text-red-400">{errors.department}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="address" className="text-white/70">Direccion / Calle {requiredMark()}</Label>
          <Input
            id="address"
            value={form.address}
            onChange={(e) => handleChange('address', e.target.value)}
            placeholder="Escribe para buscar..."
            className={`bg-white/5 border-white/10 text-white placeholder:text-white/30 ${fieldClass('address')}`}
          />
          {errors.address && <p className="text-xs text-red-400">{errors.address}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="date" className="text-white/70">Fecha {requiredMark()}</Label>
          <Input
            id="date"
            type="date"
            value={form.date}
            onChange={(e) => handleChange('date', e.target.value)}
            className={`bg-white/5 border-white/10 text-white ${fieldClass('date')}`}
          />
          {errors.date && <p className="text-xs text-red-400">{errors.date}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="age" className="text-white/70">Edad</Label>
          <Input
            id="age"
            type="number"
            min={0}
            max={120}
            value={form.age}
            onChange={(e) => handleChange('age', e.target.value)}
            placeholder="Ej: 30"
            className={`bg-white/5 border-white/10 text-white placeholder:text-white/30 ${fieldClass('age')}`}
          />
          {errors.age && <p className="text-xs text-red-400">{errors.age}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="gender" className="text-white/70">Sexo {requiredMark()}</Label>
          <Select value={form.gender} onValueChange={(v) => handleChange('gender', v)}>
            <SelectTrigger id="gender" className={`bg-white/5 border-white/10 text-white ${fieldClass('gender')}`}>
              <SelectValue placeholder="Seleccionar" />
            </SelectTrigger>
            <SelectContent>
              {GENDERS.map((g) => (
                <SelectItem key={g.value} value={g.value}>{g.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.gender && <p className="text-xs text-red-400">{errors.gender}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="weapon" className="text-white/70">Arma {requiredMark()}</Label>
          <Select value={form.weapon} onValueChange={(v) => handleChange('weapon', v)}>
            <SelectTrigger id="weapon" className={`bg-white/5 border-white/10 text-white ${fieldClass('weapon')}`}>
              <SelectValue placeholder="Seleccionar" />
            </SelectTrigger>
            <SelectContent>
              {WEAPONS.map((w) => (
                <SelectItem key={w} value={w}>{w}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.weapon && <p className="text-xs text-red-400">{errors.weapon}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="lat" className="text-white/70">Latitud {requiredMark()}</Label>
          <Input
            id="lat"
            type="number"
            step="any"
            value={form.lat}
            onChange={(e) => handleChange('lat', e.target.value)}
            placeholder="-34.9011"
            className={`bg-white/5 border-white/10 text-white placeholder:text-white/30 ${fieldClass('lat')}`}
          />
          {errors.lat && <p className="text-xs text-red-400">{errors.lat}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="lng" className="text-white/70">Longitud {requiredMark()}</Label>
          <Input
            id="lng"
            type="number"
            step="any"
            value={form.lng}
            onChange={(e) => handleChange('lng', e.target.value)}
            placeholder="-56.1645"
            className={`bg-white/5 border-white/10 text-white placeholder:text-white/30 ${fieldClass('lng')}`}
          />
          {errors.lng && <p className="text-xs text-red-400">{errors.lng}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="sourceUrl" className="text-white/70">Fuente URL</Label>
        <Input
          id="sourceUrl"
          type="url"
          value={form.sourceUrl}
          onChange={(e) => handleChange('sourceUrl', e.target.value)}
          placeholder="https://..."
          className="bg-white/5 border-white/10 text-white placeholder:text-white/30"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description" className="text-white/70">Descripcion</Label>
        <Textarea
          id="description"
          value={form.description}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Descripcion del incidente..."
          rows={3}
          className="bg-white/5 border-white/10 text-white placeholder:text-white/30 resize-none"
        />
      </div>

      <p className="text-xs text-white/40">Haz click en el mapa para seleccionar coordenadas</p>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-purple-600 hover:bg-purple-700 text-white"
      >
        <Send className="size-4" />
        Publicar Homicidio
      </Button>
    </form>
  )
}
