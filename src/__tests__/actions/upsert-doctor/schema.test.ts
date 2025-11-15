import { upsertDoctorSchema } from '@/actions/upsert-doctor/schema'

describe('upsertDoctorSchema', () => {
  const validData = {
    name: 'Dr. João Silva',
    specialty: 'Cardiologia',
    appointmentPriceInCents: 15000,
    availableFromWeekDay: 1,
    availableToWeekDay: 5,
    availableFromTime: '08:00:00',
    availableToTime: '18:00:00',
  }

  it('deve validar dados corretos', () => {
    const result = upsertDoctorSchema.safeParse(validData)
    expect(result.success).toBe(true)
  })

  it('deve rejeitar nome vazio', () => {
    const result = upsertDoctorSchema.safeParse({
      ...validData,
      name: '',
    })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].path).toContain('name')
    }
  })

  it('deve rejeitar nome apenas com espaços', () => {
    const result = upsertDoctorSchema.safeParse({
      ...validData,
      name: '   ',
    })
    expect(result.success).toBe(false)
  })

  it('deve rejeitar especialidade vazia', () => {
    const result = upsertDoctorSchema.safeParse({
      ...validData,
      specialty: '',
    })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].path).toContain('specialty')
    }
  })

  it('deve rejeitar preço zero', () => {
    const result = upsertDoctorSchema.safeParse({
      ...validData,
      appointmentPriceInCents: 0,
    })
    expect(result.success).toBe(false)
  })

  it('deve rejeitar preço negativo', () => {
    const result = upsertDoctorSchema.safeParse({
      ...validData,
      appointmentPriceInCents: -100,
    })
    expect(result.success).toBe(false)
  })

  it('deve rejeitar horário de término anterior ao início', () => {
    const result = upsertDoctorSchema.safeParse({
      ...validData,
      availableFromTime: '18:00:00',
      availableToTime: '08:00:00',
    })
    expect(result.success).toBe(false)
    if (!result.success) {
      const errorPath = result.error.issues[0].path
      expect(errorPath).toContain('availableToTime')
    }
  })

  it('deve rejeitar horários iguais', () => {
    const result = upsertDoctorSchema.safeParse({
      ...validData,
      availableFromTime: '08:00:00',
      availableToTime: '08:00:00',
    })
    expect(result.success).toBe(false)
  })

  it('deve aceitar ID opcional válido', () => {
    const result = upsertDoctorSchema.safeParse({
      ...validData,
      id: '123e4567-e89b-12d3-a456-426614174000',
    })
    expect(result.success).toBe(true)
  })

  it('deve rejeitar ID inválido', () => {
    const result = upsertDoctorSchema.safeParse({
      ...validData,
      id: 'invalid-uuid',
    })
    expect(result.success).toBe(false)
  })

  it('deve aceitar dados sem ID (criação)', () => {
    const result = upsertDoctorSchema.safeParse(validData)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.id).toBeUndefined()
    }
  })

  it('deve validar dias da semana (0-6)', () => {
    const result1 = upsertDoctorSchema.safeParse({
      ...validData,
      availableFromWeekDay: -1,
    })
    expect(result1.success).toBe(false)

    const result2 = upsertDoctorSchema.safeParse({
      ...validData,
      availableToWeekDay: 7,
    })
    expect(result2.success).toBe(false)
  })

  it('deve trimar espaços em branco no nome e especialidade', () => {
    const result = upsertDoctorSchema.safeParse({
      ...validData,
      name: '  Dr. João Silva  ',
      specialty: '  Cardiologia  ',
    })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.name).toBe('Dr. João Silva')
      expect(result.data.specialty).toBe('Cardiologia')
    }
  })
})

