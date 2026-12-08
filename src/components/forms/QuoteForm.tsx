import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/Button'
import { FormField } from '@/components/ui/FormField'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import {
  REQUIREMENT_OPTIONS,
  quoteFormSchema,
  type QuoteFormValues,
} from '@/lib/schemas/quote'

const MAX_IMAGE_BYTES = 5 * 1024 * 1024
const IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])

type QuoteFormProps = {
  defaultIntent?: QuoteFormValues['intent']
  defaultRequirement?: string
  onSubmitSuccess?: (values: QuoteFormValues) => void
}

export function QuoteForm({
  defaultIntent = 'enquiry',
  defaultRequirement = '',
  onSubmitSuccess,
}: QuoteFormProps) {
  const [imageError, setImageError] = useState<string | null>(null)
  const [imageName, setImageName] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      intent: defaultIntent,
      name: '',
      phone: '',
      email: '',
      city: '',
      requirement: defaultRequirement,
      message: '',
      website: '',
    },
  })

  function onImageChange(file: File | undefined) {
    if (!file) {
      setImageName(null)
      setImageError(null)
      return
    }
    if (!IMAGE_TYPES.has(file.type)) {
      setImageName(null)
      setImageError('Upload a JPG, PNG, or WebP image.')
      return
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setImageName(null)
      setImageError('Image must be 5 MB or smaller.')
      return
    }
    setImageError(null)
    setImageName(file.name)
  }

  async function onSubmit(values: QuoteFormValues) {
    if (values.website) return
    if (imageError) return
    await new Promise((r) => setTimeout(r, 400))
    onSubmitSuccess?.(values)
    reset({
      intent: defaultIntent,
      name: '',
      phone: '',
      email: '',
      city: '',
      requirement: defaultRequirement,
      message: '',
      website: '',
    })
    setImageName(null)
  }

  return (
    <form
      className="relative space-y-4"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Enquiry form"
    >
      <input type="hidden" {...register('intent')} />

      <FormField id="name" label="Full Name" required error={errors.name?.message}>
        <Input autoComplete="name" invalid={!!errors.name} {...register('name')} />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          id="phone"
          label="Mobile Number"
          required
          error={errors.phone?.message}
        >
          <Input
            type="tel"
            autoComplete="tel"
            invalid={!!errors.phone}
            {...register('phone')}
          />
        </FormField>
        <FormField
          id="email"
          label="Email Address"
          required
          error={errors.email?.message}
        >
          <Input
            type="email"
            autoComplete="email"
            invalid={!!errors.email}
            {...register('email')}
          />
        </FormField>
      </div>

      <FormField
        id="city"
        label="City / Location"
        required
        error={errors.city?.message}
      >
        <Input autoComplete="address-level2" invalid={!!errors.city} {...register('city')} />
      </FormField>

      <FormField
        id="requirement"
        label="Requirement"
        required
        error={errors.requirement?.message}
      >
        <Select invalid={!!errors.requirement} {...register('requirement')}>
          <option value="">Select…</option>
          {REQUIREMENT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </FormField>

      <FormField id="message" label="Message" required error={errors.message?.message}>
        <Textarea invalid={!!errors.message} {...register('message')} />
      </FormField>

      <FormField
        id="reference-image"
        label="Upload Reference Image (Optional)"
        error={imageError ?? undefined}
      >
        <Input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="h-auto py-2"
          onChange={(event) => onImageChange(event.target.files?.[0])}
        />
      </FormField>
      {imageName ? <p className="text-xs text-subtle">{imageName}</p> : null}

      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <Input
          id="website"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>

      <Button type="submit" loading={isSubmitting} className="w-full sm:w-auto">
        Submit enquiry
      </Button>

      {isSubmitSuccessful ? (
        <p className="text-sm text-success" role="status">
          Thank you. Your enquiry has been recorded (demo submit). The reference image is not uploaded.
        </p>
      ) : null}
    </form>
  )
}
