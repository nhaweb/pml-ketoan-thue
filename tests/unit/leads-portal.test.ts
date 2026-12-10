import { describe, expect, it, vi } from 'vitest'
import { dispatchLead } from '@/lib/leads/dispatch'
import type { LeadSink } from '@/lib/leads/sinks'
import { portalRepository } from '@/lib/portal/demo-repository'

describe('Lead dispatch & validation (M-01)', () => {
  it('returns 400 with Vietnamese fieldErrors on empty payload', async () => {
    const res = await dispatchLead({})
    expect(res.ok).toBe(false)
    expect(res.status).toBe(400)
    expect(res.fieldErrors?.fullName).toBeDefined()
    expect(res.fieldErrors?.phone).toBeDefined()
    expect(res.fieldErrors?.consent).toBeDefined()
  })

  it('rejects invalid phone and missing consent', async () => {
    const res = await dispatchLead({
      fullName: 'Nguyen Van A',
      phone: '123',
      service: 'ke-toan-tron-goi',
      consent: false,
    })
    expect(res.ok).toBe(false)
    expect(res.status).toBe(400)
    expect(res.fieldErrors?.phone).toContain('Số điện thoại không hợp lệ')
    expect(res.fieldErrors?.consent).toBeDefined()
  })

  it('returns 200 when valid payload succeeds on mock sink', async () => {
    const sendMock = vi.fn(async () => {})
    const mockSink: LeadSink = { name: 'mock', enabled: () => true, send: sendMock }
    const res = await dispatchLead(
      {
        fullName: 'Nguyen Minh Anh',
        phone: '0901234567',
        service: 'ke-toan-tron-goi',
        consent: true,
        source: { page: '/' },
      },
      { sinks: [mockSink], isProduction: true },
    )
    expect(res.ok).toBe(true)
    expect(res.status).toBe(200)
    expect(sendMock).toHaveBeenCalledTimes(1)
  })

  it('returns 503 when all enabled sinks fail or none enabled in production', async () => {
    const failingSink: LeadSink = {
      name: 'fail',
      enabled: () => true,
      send: async () => {
        throw new Error('down')
      },
    }
    const resFail = await dispatchLead(
      {
        fullName: 'Nguyen Minh Anh',
        phone: '0901234567',
        service: 'ke-toan-tron-goi',
        consent: true,
      },
      { sinks: [failingSink], isProduction: true },
    )
    expect(resFail.ok).toBe(false)
    expect(resFail.status).toBe(503)

    const resNone = await dispatchLead(
      {
        fullName: 'Nguyen Minh Anh',
        phone: '0901234567',
        service: 'ke-toan-tron-goi',
        consent: true,
      },
      { sinks: [], isProduction: true },
    )
    expect(resNone.ok).toBe(false)
    expect(resNone.status).toBe(503)
  })

  it('returns 200 without calling sink when honeypot is filled', async () => {
    const sendMock = vi.fn(async () => {})
    const mockSink: LeadSink = { name: 'mock', enabled: () => true, send: sendMock }
    const res = await dispatchLead(
      {
        fullName: 'Bot',
        phone: '0901234567',
        service: 'ke-toan-tron-goi',
        consent: true,
        website: 'https://spam.example.com',
      },
      { sinks: [mockSink], isProduction: true },
    )
    expect(res.ok).toBe(true)
    expect(res.mode).toBe('ignored')
    expect(sendMock).not.toHaveBeenCalled()
  })
})

describe('Demo portal repository', () => {
  it('returns demo cases for MST 0312345678 and supports ticket reply', async () => {
    const cases = await portalRepository.lookupByTaxCode('0312345678')
    expect(cases.length).toBeGreaterThanOrEqual(2)
    const updated = await portalRepository.addTicketReply(
      cases[0].id,
      'Hỏi hạn nộp',
      'Cho hỏi hạn nộp quý IV là ngày nào?',
    )
    expect(updated?.tickets.some((t) => t.subject === 'Hỏi hạn nộp')).toBe(true)
  })
})
