import React, {
  useState,
  type SetStateAction
} from "react"
import { useParams } from "react-router-dom"
import type { Sheet } from "../App"
import { getSheets, getTitles } from "../api/bands"
import { useAuth } from "../contexts/authContext"
import { useApiQuery } from "../hooks/useApiQuery"
import Navigation, { type NavigationProps } from "./Navigation"
import SearchBar from "./SearchBar"

interface MyProps extends NavigationProps {
  setFilteredSheets: React.Dispatch<SetStateAction<Sheet[]>>
}

export default function Search(props: MyProps) {
  const { setFilteredSheets, prevAction, nextAction } = props
  const { bandId } = useParams<{ bandId: string }>()
  const { getIdToken } = useAuth()

  // State management
  const { data: titleOptions = [] } = useApiQuery(api => getTitles(api, bandId), [bandId])
  const [selSongs, setSelSongs] = useState<string[]>([])
  const [songError, setSongError] = useState(false)

  const canSubmit = () => {
    const hasError = selSongs.length === 0
    setSongError(hasError)
    return !hasError
  }

  const handleNext = async () => {
    if (!canSubmit()) {
      return
    }

    const filteredSheets = await getSheets({ getIdToken }, bandId, selSongs)
    setFilteredSheets(filteredSheets)
    nextAction?.()
  }

  return (
    <>
      <p>Select which sheets do you want to show</p>
      {/* Songs Selection */}
      <SearchBar
        error={songError}
        setError={setSongError}
        label="Select songs"
        options={titleOptions}
        setFilteredResult={setSelSongs}
      />
      <Navigation
        prevAction={prevAction}
        nextAction={handleNext}
        prevDisabled={true}
      />
    </>
  )
}