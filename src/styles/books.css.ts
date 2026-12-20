import {style, styleVariants} from '@vanilla-extract/css'
import {colors, headingFont} from './layout.css'

export const shelf = style({
    marginTop: '3rem',
    paddingTop: '1.5rem',
    borderTop: `1px solid ${colors.border}`
})

export const shelfCount = style({
    color: colors.secondary,
    fontSize: '0.875rem'
})

export const shelfList = style({
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 8rem), 1fr))',
    gap: '1.75rem clamp(0.75rem, 3vw, 1.5rem)',
    margin: 0,
    padding: 0,
    listStyle: 'none',
    '@media': {
        'screen and (min-width: 600px)': {
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))'
        }
    }
})

export const bookLink = style({
    display: 'block',
    color: colors.text,
    textDecoration: 'none'
})

export const bookCover = style({
    position: 'relative',
    display: 'grid',
    alignItems: 'start',
    aspectRatio: '2 / 3',
    padding: 'clamp(0.875rem, 3vw, 1.5rem)',
    overflow: 'hidden',
    borderRadius: '2px 6px 6px 2px',
    boxShadow: '0 4px 10px rgb(32 37 43 / 12%), inset 5px 0 rgb(0 0 0 / 15%)',
    selectors: {
        '&::after': {
            content: '""',
            position: 'absolute',
            inset: '55% 12% 12% 28%',
            border: '1px solid currentColor',
            borderRadius: '50% 50% 0 0',
            backgroundImage: 'repeating-linear-gradient(90deg, transparent 0 7px, currentColor 7px 8px)',
            opacity: 0.35
        }
    }
})

export const coverTones = styleVariants({
    ochre: {backgroundColor: '#e8be72', color: '#302314'},
    pine: {backgroundColor: '#284b42', color: '#f5edd6'},
    clay: {backgroundColor: '#873e36', color: '#fff1df'}
})

export const coverImage = style({
    position: 'absolute',
    inset: 0,
    zIndex: 1,
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    backgroundColor: 'inherit'
})

export const coverTitle = style({
    fontFamily: headingFont,
    fontSize: 'clamp(1.125rem, 3.4vw, 2rem)',
    letterSpacing: '-0.035em',
    lineHeight: 1.1,
    textWrap: 'balance'
})

export const bookTitle = style({
    display: 'block',
    marginTop: '0.75rem',
    fontFamily: headingFont,
    fontSize: '1.125rem',
    lineHeight: 1.25,
    selectors: {
        [`${bookLink}:hover &`]: {
            textDecoration: 'underline',
            textDecorationColor: colors.accent,
            textDecorationThickness: '1px'
        }
    }
})

export const bookAuthor = style({
    display: 'block',
    marginTop: '0.25rem',
    color: colors.secondary,
    fontSize: '0.875rem',
    lineHeight: 1.4
})

export const coverCredit = style({
    margin: '1.5rem 0 0',
    color: colors.secondary,
    fontSize: '0.875rem'
})
