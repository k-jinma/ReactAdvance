import { useState } from "react"
import type { Category } from "../lib/menuApi"

const categorires : { value: Category, label: string }[] = [
    { value: "drink", label: "ドリンク"},
    { value: "food", label: "フード"},
    { value: "sweets", label: "スイーツ"}
]

function App() {

    const [category, setCategory] = useState<Category>("drink")

    return (
        <div style={{ padding: 24 }}>
            <h1>カフェのメニュー</h1>
            <div style={{ display: "flex", gap: 8 }}>
                {categorires.map((c) => (
                    <button
                        key={c.value}
                        onClick={() => setCategory(c.value)}
                        disabled={c.value === category}
                    >
                        {c.label}
                    </button>
                ))}
            </div>
            <p>選んでいるカテゴリ:{category}</p>
        </div>
    )
}

export default App
