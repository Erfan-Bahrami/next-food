export type Products = {
    id: string,
    name: string,
    title:string,
    description: string,
    category: string,
    price:number,
    image:string,
    rating:number,
    property: string
    discount?:number,
    cal: string,
    point: string,
    time: string
    score:number,
    basketdiscription:string,
    length: number,
    quantity: number
}
export type Category = {
      id: string,
    title:string,
    filter:string
}

export type MainCategory = {
      id: string,
    title:string,
    filter:string,
    image: string,
    count: number
}

export type Gallery = {
    id: string,
    img : string,
    title: string,
    discription : string
}