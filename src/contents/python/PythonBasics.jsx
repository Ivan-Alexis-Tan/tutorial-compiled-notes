import { useParams } from "react-router-dom"

import PythonBasic1TypeChecking from "./basics/PythonBasic1TypeChecking"

export default function PythonBasics() {
    const { id } = useParams()
    
    switch (Number(id)) {
        case 1:
            return <PythonBasic1TypeChecking />
        default:
            return <h2 className="text-2xl font-bold">On development...</h2>
    }
}