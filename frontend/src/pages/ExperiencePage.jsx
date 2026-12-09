import AtmosphereBackground from '../components/AtmosphereBackground'
import BatteryScene from '../components/BatteryScene'
import ChapterRail from '../components/ChapterRail'
import SceneOrigin from '../components/scenes/SceneOrigin'
import SceneEnergy from '../components/scenes/SceneEnergy'
import SceneIntelligence from '../components/scenes/SceneIntelligence'
import ScenePrediction from '../components/scenes/ScenePrediction'
import SceneFuture from '../components/scenes/SceneFuture'

export default function ExperiencePage() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <AtmosphereBackground />
      <BatteryScene />
      <ChapterRail />
      <main style={{ position: 'relative', zIndex: 10 }}>
        <SceneOrigin />
        <SceneEnergy />
        <SceneIntelligence />
        <ScenePrediction />
        <SceneFuture />
      </main>
    </div>
  )
}
