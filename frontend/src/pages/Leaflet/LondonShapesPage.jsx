import {MapProvider} from "../../components/LeafletMaps/MapProvider"
import {MapWithShapesComp} from "../../components/LeafletMaps/MapWithShapesComp"

export function LondonShapesPage() {
  return (
    <MapProvider>
      <MapWithShapesComp />
    </MapProvider>
  )
}
