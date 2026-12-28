import type { Category, MenuItem } from "../lib/menuApi"
import { useState, useEffect } from "react"
import { fetchMenuItems } from "../lib/menuApi"

type Props = {
    category: Category,
}


export function MenuList( {category} : Props){

    const [items, setItems] = useState<MenuItem[]>([]) // ← 追加:取ってきたメニュー
    const [loadedCategory, setLoadedCategory] = useState<Category | null>(null) // ← 追加:items がどのカテゴリのものか

    useEffect(() => {
        fetchMenuItems(category).then((data) => {
            setItems(data)
            setLoadedCategory(category)
        })
    }, [category])


    const loading = loadedCategory !== category

    if (loading) return <p>読み込み中...</p>

    return(
        
        <ul>
            {
                items.map((item) => (
                    <li key={item.id}>{item.name}  ...... {item.price}円</li>
                ))
            }
        </ul>
    )
}
