/* eslint-disable linebreak-style */
/* eslint-disable no-trailing-spaces */
/* eslint-disable no-undef */
/* eslint-disable indent */
/* eslint-disable linebreak-style */

import Blog from './Blog'
import { render, screen } from '@testing-library/react'

beforeEach(() => {
    const blog = {
        title: 'testing blog',
        author: 'tester',
        url: 'test.com',
        likes: 90,
        user: {
            name: 'tester'
        }
    }

    render(<Blog blog={blog} user={{ name: 'tester' }}/>)
})

describe('<Blog />', () => {
    test('title and author is rendered but does not URL or likes', () => {
        const title = screen.getAllByText(/testing blog/)
        expect(title[0]).toBeVisible()

        const author = screen.getAllByText(/tester/)
        expect(author[0]).toBeVisible()

        const url = screen.getAllByText(/test.com/)
        expect(url[0]).not.toBeVisible()

        const likes = screen.getAllByText(/90/)
        expect(likes[0]).not.toBeVisible()

    })
})