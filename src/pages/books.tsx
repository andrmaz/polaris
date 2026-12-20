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
                    {books.map(book => (
                        <li key={book.goodreadsUrl}>
                            <a className={bookLink} href={book.goodreadsUrl}>
                                <div className={`${bookCover} ${coverTones[book.cover]}`} aria-hidden="true">
                                    <span className={coverTitle}>{book.title}</span>
                                    {book.coverId && (
                                        <img
                                            className={coverImage}
                                            src={`https://covers.openlibrary.org/b/id/${book.coverId}-L.jpg?default=false`}
                                            alt=""
                                            loading="lazy"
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
            {books.some(book => book.coverId) && (
                <p className={coverCredit}>Cover images from <a href="https://openlibrary.org/">Open Library</a>.</p>
            )}
        </section>
    </Layout>
)

export const Head = () => <Seo title="Books"/>

export default BooksPage
