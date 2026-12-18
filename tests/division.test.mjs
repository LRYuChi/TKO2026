import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'

const edition = new URL('../event-site/division.js', import.meta.url)
const unpacked = existsSync(new URL('.edition', edition))
const options = { skip: unpacked ? false : 'Run npm run edition:open to test the private edition.' }

test('more playing experience never lowers a recommendation across all skills and podium answers', options, async () => {
  const { experienceOptions, skillOptions, divisionOrder, recommendDivision } = await import(edition)
  let cases = 0
  // The empty selection is a valid answer, in addition to the 63 nonempty sets.
  for (let mask = 0; mask < 2 ** skillOptions.length; mask++) {
    const skills = skillOptions.filter((_, i) => mask & (1 << i)).map(skill => skill.id)
    const results = [false, true].map(podium => experienceOptions.map(({ id }) => {
      const rank = divisionOrder.indexOf(recommendDivision(id, skills, podium))
      assert.ok(rank >= 0)
      cases++
      return rank
    }))
    for (const ranks of results) {
      assert.deepEqual(ranks, ranks.toSorted((a, b) => a - b), `skill mask ${mask}`)
    }
    assert.deepEqual(results[1], results[0].map(rank => Math.min(rank + 1, divisionOrder.length - 1)))
  }
  assert.equal(cases, 384)
  const basics = [skillOptions[0].id]
  assert.deepEqual(experienceOptions.map(({ id }) => divisionOrder.indexOf(recommendDivision(id, basics, false))), [0, 1, 1])
})

test('tickets count only players with a division and exclude pending extras', options, async () => {
  const { ticketSubtotal, ticketFee, divisionOrder } = await import(edition)
  const first = { division: divisionOrder[0], pass: 'student', shirts: { M: 2, L: 1 }, freestyle: 'Open' }
  const second = { division: null, pass: 'regular' }
  assert.deepEqual(ticketSubtotal([second]), { count: 0, pending: 1, total: 0 })
  assert.deepEqual(ticketSubtotal([first, second]), { count: 1, pending: 1, total: ticketFee(first) })
  second.division = divisionOrder.at(-1)
  second.freestyle = 'PRO'
  assert.deepEqual(ticketSubtotal([first, second]), { count: 2, pending: 0, total: ticketFee(first) + ticketFee(second) })
  assert.ok(ticketFee(first) < ticketFee(second))
})
