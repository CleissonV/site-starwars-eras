import { eras } from '../constants/data'
import EraBlock from './EraBlock'

export default function Eras() {
  return (
    <div className="relative z-10">
      {eras.map((era, i) => (
        <EraBlock key={era.id} era={era} align={i % 2 === 0 ? 'left' : 'right'} />
      ))}
    </div>
  )
}
