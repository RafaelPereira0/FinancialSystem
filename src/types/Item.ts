import { CategoryKey } from "@/data/categories"

export type Item = {
    id: number,
    date: string,
    category: CategoryKey,
    title: string,
    value: number
}