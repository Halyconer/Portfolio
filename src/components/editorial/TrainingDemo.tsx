import { asset } from '../../lib/assets'
import { TRAINING_DEMO_URL } from '../../lib/constants'
import { Card } from '../ui/Card'

export function TrainingDemo() {
    return (
        <Card
            title="Check out my workout app please"
            aside={
                <span className="text-xs text-muted whitespace-nowrap">
                    Shared demo account
                </span>
            }
            actions={
                <a
                    href={TRAINING_DEMO_URL}
                    target="_blank"
                    rel="noopener"
                    className="card-action"
                >
                    Open the live dashboard ↗
                </a>
            }
        >
            <div className="grid grid-cols-[1.6fr_1fr] gap-8 items-start max-md:grid-cols-1 max-md:gap-5">
                <a
                    href={TRAINING_DEMO_URL}
                    target="_blank"
                    rel="noopener"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="block border border-rule bg-paper transition-opacity duration-200 hover:opacity-85"
                >
                    <img
                        src={asset('demos/training-dashboard-1600.webp')}
                        alt=""
                        width={1600}
                        height={976}
                        loading="lazy"
                        className="block w-full h-auto"
                    />
                </a>

                <div className="text-base text-ink-soft leading-[1.6]">
                    <p className="m-0">
                        The workout dashboard I built and now use. It logs
                        lifting from Hevy alongside wrestling, rugby and tennis,
                        then tracks training load across all of them.
                    </p>
                    <p className="mt-4 mb-0 text-sm text-muted">
                        The link signs you straight into a demo account with
                        eight weeks of made-up training.
                    </p>
                </div>
            </div>
        </Card>
    )
}
