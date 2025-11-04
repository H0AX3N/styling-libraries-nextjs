import { Aperture } from 'lucide-react'

export default function GradientCard() {
    return (<div className="relative w-80 h-52 rounded-lg bg-gradient-to-tl from-white to-neutral-200 dark:from-neutral-950 dark:to-neutral-900 p-4">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            Subtle Gradient Card
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            This card uses a subtle gradient background for a modern look.
        </p>

        <div className="absolute bottom-4 right-4">
            <Aperture className="h-8 w-8 text-gray-400 dark:text-gray-600" />
        </div>
    </div>
    )
}
