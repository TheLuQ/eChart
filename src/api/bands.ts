import type { Sheet } from '../App'
import type { Band } from '../contexts/bandsContext'
import type { Event } from '../Events'
import type { EventDetails } from '../Event'
import type { SearchOption } from '../components/SearchBar'
import { apiJson, type ApiContext } from './client'

const bandPath = (bandId: string | undefined) => `/api/bands/${encodeURIComponent(bandId ?? '')}`

export function getBands(api: ApiContext) {
    return apiJson<Band[]>('/api/bands', api)
}

export async function getTitles(api: ApiContext, bandId: string | undefined) {
    const { titles } = await apiJson<{ titles: SearchOption[] }>(`${bandPath(bandId)}/titles`, api)
    return [...titles].sort((left, right) => left.title.localeCompare(right.title))
}

export function getSheets(api: ApiContext, bandId: string | undefined, groupKeys: string[]) {
    const queryParams = new URLSearchParams()
    groupKeys.forEach(groupKey => queryParams.append('group_key', groupKey))

    const queryString = queryParams.toString()
    return apiJson<Sheet[]>(`${bandPath(bandId)}/sheets${queryString ? `?${queryString}` : ''}`, api)
}

export function getEvents(api: ApiContext, bandId: string | undefined) {
    return apiJson<Event[]>(`${bandPath(bandId)}/events`, api)
}

export function getEvent(api: ApiContext, bandId: string | undefined, eventId: string | undefined) {
    return apiJson<EventDetails>(`${bandPath(bandId)}/events/${encodeURIComponent(eventId ?? '')}`, api)
}
