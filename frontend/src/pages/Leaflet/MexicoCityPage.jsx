import {MapProvider} from "../../components/LeafletMaps/MapProvider"
import {MexicoCityComp} from "../../components/LeafletMaps/MexicoCityComp"

export function MexicoCityPage() {
  return (
    <MapProvider>
      <MexicoCityComp />
    </MapProvider>
  )
}
