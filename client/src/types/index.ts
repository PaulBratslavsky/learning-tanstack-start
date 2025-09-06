export type TLink = {
  id: number
  href: string
  label: string
  isExternal: boolean
  isButtonLink: boolean
  type: string | null
}

export type TImage = {
  id: number
  documentId: string
  alternativeText: string | null
  url: string
}

export type TLogo = {
  id: number
  label: string
  href: string
  isExternal: boolean
  image: TImage
}

export type THeader = {
  id: number
  logo: TLogo
  navItems: TLink[]
  cta: TLink
}

export type TGlobal = {
  documentId: string
  title: string
  description: string
  createdAt: string
  updatedAt: string
  publishedAt: string
  header: THeader
}

export type TMetaData = {
  documentId: string
  title: string
  description: string
  createdAt: string
  updatedAt: string
  publishedAt: string
}

export type TStrapiResponse<T = null> = {
  success: boolean
  data?: T
  error?: {
    status: number
    name: string
    message: string
    details?: Record<string, string[]>
  }
  meta?: {
    pagination: {
      page: number
      pageSize: number
      pageCount: number
      total: number
    }
  }
  status: number
}
