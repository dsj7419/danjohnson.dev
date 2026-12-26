import { splitProjectTitle } from '@/lib/project-title'

describe('splitProjectTitle', () => {
  it('separates the project name from what the case study is about', () => {
    expect(splitProjectTitle('Accrulith — An Engine')).toEqual({
      name: 'Accrulith',
      thesis: 'An Engine',
    })
  })

  it('keeps every word when there is a second dash', () => {
    expect(splitProjectTitle('One — Two — Three')).toEqual({ name: 'One', thesis: 'Two — Three' })
  })

  it('has no thesis when there is no dash', () => {
    expect(splitProjectTitle('A Plain Title')).toEqual({ name: 'A Plain Title', thesis: undefined })
  })
})
