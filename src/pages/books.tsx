import * as React from 'react'
import Layout from '../components/layout'
import Seo from '../components/seo'
import {books} from '../data/books'
import {
    bookAuthor,
    bookCover,
    bookLink,
    bookTitle,
    coverCredit,
    coverImage,
    coverTitle,
    coverTones,
    shelf,
    shelfCount,
    shelfList
} from '../styles/books.css'
import {intro, sectionHeader, sectionTitle} from '../styles/layout.css'

const coverOrigin = 'https://covers.openlibrary.org'
const hasCovers = books.some(book => book.openLibraryCoverId)
const coverUrl = (id: number, size: 'M' | 'L') => `${coverOrigin}/b/id/${id}-${size}.jpg?default=false`

const BooksPage = () => (
    <Layout pageTitle="Books">
        <p className={intro}>A personal bookshelf, one book at a time.</p>
        <section className={shelf} aria-labelledby="shelf-heading">
            <div className={sectionHeader}>
                <h2 id="shelf-heading" className={sectionTitle}>On the shelf</h2>
                <span className={shelfCount}>{books.length} {books.length === 1 ? 'book' : 'books'}</span>
            </div>
            {books.length > 0 ? (
                <ul className={shelfList} role="list">
                    {books.map((book, index) => (
                        <li key={book.goodreadsUrl}>
                            <a className={bookLink} href={book.goodreadsUrl}>
                                <div className={`${bookCover} ${coverTones[book.cover]}`} aria-hidden="true">
                                    <span className={coverTitle}>{book.title}</span>
                                    {book.openLibraryCoverId && (
                                        <img
                                            className={coverImage}
                                            src={coverUrl(book.openLibraryCoverId, 'M')}
                                            srcSet={`${coverUrl(book.openLibraryCoverId, 'L')} 2x`}
                                            alt=""
                                            loading={index < 3 ? 'eager' : 'lazy'}
                                            onError={event => { event.currentTarget.hidden = true }}
                                        />
                                    )}
                                </div>
                                <span className={bookTitle}>
                                    {book.title}{book.subtitle && `: ${book.subtitle}`}
                                </span>
                                <span className={bookAuthor}>{book.author}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            ) : <p className={bookAuthor}>No books on the shelf yet.</p>}
            {hasCovers && (
                <p className={coverCredit}>
                    Covers from <a href="https://openlibrary.org/">Open Library</a>.
                </p>
            )}
        </section>
    </Layout>
)

export const Head = () => (
    <>
        <Seo title="Books"/>
        {hasCovers && <link rel="preconnect" href={coverOrigin}/>}
    </>
)

export default BooksPage
