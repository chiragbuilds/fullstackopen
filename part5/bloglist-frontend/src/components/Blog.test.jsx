/* eslint-disable linebreak-style */
/* eslint-disable no-trailing-spaces */
/* eslint-disable no-undef */
/* eslint-disable indent */
/* eslint-disable linebreak-style */

import Blog from './Blog'
import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'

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

    test('when button is clicked, url and likes are shown', async () => {
        const user = userEvent.setup()

        const likes = screen.getAllByText(/90/)
        const url = screen.getAllByText(/test.com/)
        
        expect(url[0]).not.toBeVisible()
        expect(likes[0]).not.toBeVisible()
        
        const button = screen.getByText(/show/)
        screen.debug(button)
        await user.click(button)
        
        expect(url[0]).toBeVisible()
        expect(likes[0]).toBeVisible()
        
    })
})