import { z } from 'zod'

const emptyToUndefined = (value: unknown) => value === '' ? undefined : value
const optionalEmail = z.preprocess(emptyToUndefined, z.string().email('Email chưa đúng định dạng.').optional())
const optionalText = z.preprocess(emptyToUndefined, z.string().trim().min(1, 'Nội dung không được để trống.').optional())
const optionalPositiveInteger = z.preprocess(
  emptyToUndefined,
  z.coerce.number().int('Số lượng phải là số nguyên.').positive('Số lượng phải lớn hơn 0.').optional(),
)

export const contactLeadSchema = z.object({
  fullName: z.string().trim().min(2, 'Họ tên cần ít nhất 2 ký tự.').max(120, 'Họ tên tối đa 120 ký tự.'),
  email: optionalEmail,
  phone: optionalText,
  requestType: z.string().trim().min(2, 'Vui lòng chọn loại yêu cầu.').max(80, 'Loại yêu cầu tối đa 80 ký tự.').default('general'),
  message: z.string().trim().min(10, 'Nội dung cần ít nhất 10 ký tự.').max(2000, 'Nội dung tối đa 2000 ký tự.'),
  sourceUrl: optionalText,
  campaignSource: optionalText,
})

export const b2bQuoteRequestSchema = z.object({
  organizationName: z.string().trim().min(2, 'Tên tổ chức cần ít nhất 2 ký tự.').max(160, 'Tên tổ chức tối đa 160 ký tự.'),
  contactName: z.string().trim().min(2, 'Tên người liên hệ cần ít nhất 2 ký tự.').max(120, 'Tên người liên hệ tối đa 120 ký tự.'),
  email: optionalEmail,
  phone: z.string().trim().min(8, 'Số điện thoại cần ít nhất 8 ký tự.').max(30, 'Số điện thoại tối đa 30 ký tự.'),
  requestType: z.string().trim().min(2, 'Vui lòng chọn loại nhu cầu.').max(80, 'Loại nhu cầu tối đa 80 ký tự.').default('group_visit'),
  expectedDate: optionalText,
  guestCount: optionalPositiveInteger,
  fnbRequired: z.coerce.boolean().default(false),
  message: optionalText,
})

export const jobApplicationSchema = z.object({
  jobPostId: optionalText,
  fullName: z.string().trim().min(2, 'Họ tên cần ít nhất 2 ký tự.').max(120, 'Họ tên tối đa 120 ký tự.'),
  email: z.string().email('Email chưa đúng định dạng.'),
  phone: optionalText,
  cvAssetId: optionalText,
  cvUrl: optionalText,
  coverNote: optionalText,
})

export const publicChatSchema = z.object({
  message: z.string().trim().min(1, 'Vui long nhap cau hoi.').max(500, 'Cau hoi toi da 500 ky tu.'),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string().trim().min(1).max(1200),
  })).max(12).default([]),
})

export type ContactLeadInput = z.infer<typeof contactLeadSchema>
export type B2BQuoteRequestInput = z.infer<typeof b2bQuoteRequestSchema>
export type JobApplicationInput = z.infer<typeof jobApplicationSchema>
