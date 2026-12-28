/* eslint-disable linebreak-style */
/* eslint-disable no-trailing-spaces */
/* eslint-disable no-undef */
/* eslint-disable indent */
/* eslint-disable linebreak-style */

import Createblog from './Createblog'
import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { beforeEach, describe, expect } from 'vitest'

let handleCreateBlog

const dummyBlog = {
    title: 'dummy',
    author: 'dum',
    url: 'dummy.com'
}

beforeEach(() => {
    handleCreateBlog = vi.fn()


    render(<Createblog handleCreateBlog={handleCreateBlog}/>)
})

describe('<Createblog />', () => {
    test('new blog form with correct details', async () => {

        const Title = screen.getByLabelText(/Title:/)
        const Author = screen.getByLabelText(/Author:/)
        const Url = screen.getByLabelText(/Url:/)
        const CreateBtn = screen.getByText(/create/)

        const user = userEvent.setup()

        await user.type(Title, 'dummy')
        await user.type(Author, 'dum')
        await user.type(Url, 'dummy.com')

        await user.click(CreateBtn)

        expect(handleCreateBlog.mock.calls).toHaveLength(1)
        expect(handleCreateBlog.mock.calls[0][0]).toStrictEqual(dummyBlog)
        
    })
})