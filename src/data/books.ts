interface Book {
    title: string
    subtitle?: string
    author: string
    goodreadsUrl: string
    openLibraryCoverId?: number
    cover: 'ochre' | 'pine' | 'clay'
}

export const books: readonly Book[] = [
    {
        title: 'Thinking, Fast and Slow',
        author: 'Daniel Kahneman',
        goodreadsUrl: 'https://www.goodreads.com/book/show/11468377-thinking-fast-and-slow',
        openLibraryCoverId: 13775637,
        cover: 'ochre'
    },
    {
        title: 'Antifragile',
        subtitle: 'Things That Gain from Disorder',
        author: 'Nassim Nicholas Taleb',
        goodreadsUrl: 'https://www.goodreads.com/book/show/13530973-antifragile',
        openLibraryCoverId: 9180157,
        cover: 'pine'
    },
    {
        title: 'Influence',
        subtitle: 'The Psychology of Persuasion',
        author: 'Robert B. Cialdini',
        goodreadsUrl: 'https://www.goodreads.com/book/show/28815',
        openLibraryCoverId: 47633,
        cover: 'clay'
    }
]
