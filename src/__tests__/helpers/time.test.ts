import { generateTimeSlots } from '@/helpers/time'

describe('generateTimeSlots', () => {
  it('deve gerar slots de 30 em 30 minutos', () => {
    const slots = generateTimeSlots()

    expect(slots).toHaveLength(38) // 5:00 até 23:30 = 38 slots
    expect(slots[0]).toBe('05:00:00')
    expect(slots[slots.length - 1]).toBe('23:30:00')
  })

  it('deve ter formato HH:mm:ss', () => {
    const slots = generateTimeSlots()

    slots.forEach((slot) => {
      expect(slot).toMatch(/^\d{2}:\d{2}:\d{2}$/)
    })
  })

  it('deve ter intervalos de 30 minutos', () => {
    const slots = generateTimeSlots()

    for (let i = 0; i < slots.length - 1; i++) {
      const [hour1, minute1] = slots[i].split(':').map(Number)
      const [hour2, minute2] = slots[i + 1].split(':').map(Number)

      const diff = hour2 * 60 + minute2 - (hour1 * 60 + minute1)
      expect(diff).toBe(30)
    }
  })

  it('deve começar às 05:00:00', () => {
    const slots = generateTimeSlots()
    expect(slots[0]).toBe('05:00:00')
  })

  it('deve terminar às 23:30:00', () => {
    const slots = generateTimeSlots()
    expect(slots[slots.length - 1]).toBe('23:30:00')
  })
})

