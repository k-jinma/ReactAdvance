import type { Category } from "./lib/menuApi"
import { useState } from "react"
import { MenuList } from "./components/MenuList"

const categories : { value: Category, label: string }[] = [
  { value: "drink", label: "ドリンク" },
  { value: "food", label: "フード" },
  { value: "sweets", label: "スイーツ" },
]

function App(){
  const [category, setCategory] = useState<Category>("drink")
  console.log(category)

  return(
    <div style={{ padding: 24}}>
      <h1>カフェのメニュー</h1>
      <div style={{ display: "flex", gap: 8 }}>

        {
          categories.map( (c) => 
            (
              <button key={c.value} onClick={() => setCategory(c.value)}>{c.label}</button>
            )
          )
        }

      </div>
      <p>選んでいるカテゴリ：</p>

      <MenuList category={category} />

    </div>
  )
}

export default App