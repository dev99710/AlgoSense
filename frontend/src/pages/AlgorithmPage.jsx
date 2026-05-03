import BubbleSort from '../components/visualizers/BubbleSort'

export default function AlgorithmPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold text-indigo-400 mb-2">AlgoSense</h1>
            <p className="text-gray-400 mb-8">Algorithm Visualization for GATE & Placement Prep</p>
            <BubbleSort />
        </div>
    )
}