import { useState, useEffect, useRef } from 'react'

// Generate all steps of bubble sort upfront
// Each step records the full array state + which indices are being compared/sorted
function generateBubbleSortSteps(inputArray) {
    const arr = [...inputArray]
    const steps = []
    const n = arr.length

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            // Record: current array state, comparing indices, sorted boundary
            steps.push({
                array: [...arr],
                comparing: [j, j + 1],
                sortedFrom: n - i,
                swapped: false,
            })

            if (arr[j] > arr[j + 1]) {
                ;[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
                steps.push({
                    array: [...arr],
                    comparing: [j, j + 1],
                    sortedFrom: n - i,
                    swapped: true,
                })
            }
        }
    }

    // Final state — fully sorted
    steps.push({
        array: [...arr],
        comparing: [],
        sortedFrom: 0,
        swapped: false,
    })

    return steps
}

const INITIAL_ARRAY = [64, 34, 25, 12, 22, 11, 90]
const SPEED_MAP = { slow: 900, normal: 500, fast: 150 }

export default function BubbleSort() {
    const [steps, setSteps] = useState([])
    const [currentStep, setCurrentStep] = useState(0)
    const [isPlaying, setIsPlaying] = useState(false)
    const [speed, setSpeed] = useState('normal')
    const intervalRef = useRef(null)

    // Generate steps once on mount
    useEffect(() => {
        setSteps(generateBubbleSortSteps(INITIAL_ARRAY))
    }, [])

    // Auto-play logic
    useEffect(() => {
        if (isPlaying) {
            intervalRef.current = setInterval(() => {
                setCurrentStep(prev => {
                    if (prev >= steps.length - 1) {
                        setIsPlaying(false)
                        return prev
                    }
                    return prev + 1
                })
            }, SPEED_MAP[speed])
        } else {
            clearInterval(intervalRef.current)
        }
        return () => clearInterval(intervalRef.current)
    }, [isPlaying, speed, steps.length])

    const step = steps[currentStep] || { array: INITIAL_ARRAY, comparing: [], sortedFrom: INITIAL_ARRAY.length, swapped: false }
    const maxVal = Math.max(...INITIAL_ARRAY)

    function reset() {
        setCurrentStep(0)
        setIsPlaying(false)
    }
    function getStepDescription(step, stepIndex) {
        if (stepIndex === 0) return "Starting Bubble Sort. We will compare adjacent elements and swap if they are in the wrong order."
        if (step.comparing.length === 0) return "✅ Array is fully sorted! Bubble Sort complete."
        const [a, b] = step.comparing
        if (step.swapped) return `Swapped ${step.array[a]} and ${step.array[b]} — they were in the wrong order.`
        return `Comparing index ${a} (${step.array[a]}) and index ${b} (${step.array[b]}) — no swap needed, already in order.`
    }

    return (
        <div className="bg-gray-900 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold text-white mb-1">Bubble Sort</h2>
            <p className="text-gray-400 text-sm mb-6">
                Step {currentStep} of {steps.length - 1}
            </p>

            {/* Bar Visualization */}
            <div className="flex items-end gap-2 mb-8" style={{ height: '200px' }}>
                {step.array.map((val, idx) => {
                    const isComparing = step.comparing.includes(idx)
                    const isSorted = idx >= step.sortedFrom

                    let barColor = 'bg-indigo-500'
                    if (isSorted) barColor = 'bg-green-500'
                    if (isComparing) barColor = step.swapped ? 'bg-red-400' : 'bg-yellow-400'

                    return (
                        <div key={idx} className="flex flex-col items-center flex-1">
                            <span className="text-xs text-gray-400 mb-1">{val}</span>
                            <div
                                className={`w-full rounded-t-md transition-all duration-300 ${barColor}`}
                                style={{ height: `${(val / maxVal) * 160}px` }}
                            />
                        </div>
                    )
                })}
            </div>

            {/* Legend */}
            <div className="flex gap-4 text-xs mb-6">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-yellow-400 inline-block" /> Comparing</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-400 inline-block" /> Swapped</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-500 inline-block" /> Sorted</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-indigo-500 inline-block" /> Unsorted</span>
            </div>

            {/* Controls */}
            <div className="flex flex-wrap gap-3 items-center">
                <button
                    onClick={() => setCurrentStep(p => Math.max(0, p - 1))}
                    disabled={isPlaying}
                    className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm disabled:opacity-40"
                >
                    ← Prev
                </button>

                <button
                    onClick={() => setIsPlaying(p => !p)}
                    disabled={currentStep >= steps.length - 1}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-sm disabled:opacity-40"
                >
                    {isPlaying ? 'Pause' : 'Play'}
                </button>

                <button
                    onClick={() => setCurrentStep(p => Math.min(steps.length - 1, p + 1))}
                    disabled={isPlaying}
                    className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm disabled:opacity-40"
                >
                    Next →
                </button>

                <button
                    onClick={reset}
                    className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm"
                >
                    Reset
                </button>

                {/* Speed Control */}
                <div className="flex gap-2 ml-auto">
                    {['slow', 'normal', 'fast'].map(s => (
                        <button
                            key={s}
                            onClick={() => setSpeed(s)}
                            className={`px-3 py-2 rounded-lg text-xs capitalize ${speed === s ? 'bg-indigo-600' : 'bg-gray-700 hover:bg-gray-600'}`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
                {/* Step Description */}
                <div className="bg-gray-800 rounded-xl px-4 py-3 mb-6 min-h-[56px] flex items-center">
                    <p className="text-sm text-gray-200 leading-relaxed">
                        {getStepDescription(step, currentStep)}
                    </p>
                </div>
            </div>
        </div>
    )
}