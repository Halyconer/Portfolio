import { useApiResource } from '../../hooks/useApiResource'
import { Section } from '../ui/Section'
import { Connect4Inline } from './Connect4Inline'
import { LightDemo } from './LightDemo'
import { TrainingDemo } from './TrainingDemo'

const STATUS_LABEL = {
    online: 'Hardware online',
    offline: 'Hardware offline',
    probing: 'Probing Pi…',
} as const

export function Demos() {
    const { tone } = useApiResource<unknown>('/stats.json')
    const status = { tone, label: STATUS_LABEL[tone] }

    return (
        <Section id="demos">
            <div className="grid grid-cols-[1.1fr_1fr] gap-8 max-md:grid-cols-1 max-md:gap-5">
                <LightDemo apiStatus={status} />
                <Connect4Inline />
                <div className="col-span-full">
                    <TrainingDemo />
                </div>
            </div>
        </Section>
    )
}
