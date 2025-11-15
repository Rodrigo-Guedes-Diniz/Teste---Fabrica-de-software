import { formatCurrencyInCents } from '@/helpers/currency'

describe('formatCurrencyInCents', () => {
  it('deve formatar valores em centavos para reais', () => {
    expect(formatCurrencyInCents(15000)).toBe('R$ 150,00')
    expect(formatCurrencyInCents(100)).toBe('R$ 1,00')
    expect(formatCurrencyInCents(1)).toBe('R$ 0,01')
  })

  it('deve formatar valores grandes corretamente', () => {
    expect(formatCurrencyInCents(100000)).toBe('R$ 1.000,00')
    expect(formatCurrencyInCents(1500000)).toBe('R$ 15.000,00')
  })

  it('deve formatar zero corretamente', () => {
    expect(formatCurrencyInCents(0)).toBe('R$ 0,00')
  })

  it('deve formatar valores com centavos', () => {
    expect(formatCurrencyInCents(150)).toBe('R$ 1,50')
    expect(formatCurrencyInCents(99)).toBe('R$ 0,99')
  })

  it('deve usar formato brasileiro (pt-BR)', () => {
    const result = formatCurrencyInCents(123456)
    // Deve ter vírgula para decimais e ponto para milhares
    expect(result).toContain(',')
    expect(result).toContain('R$')
  })
})

