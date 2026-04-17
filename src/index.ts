import { createElement, type ReactNode } from 'react'
import { Op } from '@vibestartup/sdk-runtime'

export { Studio, useNumberParam, useStringParam, useBooleanParam, useParam, Ref, Link, Import, Code } from '@vibestartup/sdk-runtime'
export const DOC_KINDS = ['doc', 'page', 'note', 'report'] as const

export type PageProps = { title?: string; children?: ReactNode }
export function Page(p: PageProps) { return createElement(Op, { type: 'doc.page', props: { title: p.title } }, p.children) }

export type SectionProps = { heading?: string; level?: 1 | 2 | 3 | 4 | 5 | 6; children?: ReactNode }
export function Section(p: SectionProps) { return createElement(Op, { type: 'doc.section', props: { heading: p.heading, level: p.level ?? 2 } }, p.children) }

export type ParagraphProps = { children?: ReactNode }
export function Paragraph(p: ParagraphProps) { return createElement(Op, { type: 'doc.p', props: {} }, p.children) }

export type SpanProps = { bold?: boolean; italic?: boolean; code?: boolean; link?: string; children?: ReactNode }
export function Span(p: SpanProps) { return createElement(Op, { type: 'doc.span', props: { bold: p.bold, italic: p.italic, code: p.code, link: p.link } }, p.children) }

export type BlockProps = { kind: string; params?: Record<string, unknown>; children?: ReactNode }
export function Block(p: BlockProps) { return createElement(Op, { type: 'doc.block', props: { kind: p.kind, params: p.params ?? {} } }, p.children) }

export type EmbedProps = { ref: string; role?: string }
export function Embed(p: EmbedProps) { return createElement(Op, { type: 'doc.embed', props: p }) }

export type TableProps = { headers?: string[]; rows: (string | number)[][] }
export function Table(p: TableProps) { return createElement(Op, { type: 'doc.table', props: p }) }

export type ListProps = { ordered?: boolean; items: string[] }
export function List(p: ListProps) { return createElement(Op, { type: 'doc.list', props: { ordered: !!p.ordered, items: p.items } }) }

export type FigureProps = { src: string; caption?: string; alt?: string }
export function Figure(p: FigureProps) { return createElement(Op, { type: 'doc.figure', props: p }) }

export type CalloutProps = { variant?: 'info' | 'warn' | 'danger' | 'success'; children?: ReactNode }
export function Callout(p: CalloutProps) { return createElement(Op, { type: 'doc.callout', props: { variant: p.variant ?? 'info' } }, p.children) }
