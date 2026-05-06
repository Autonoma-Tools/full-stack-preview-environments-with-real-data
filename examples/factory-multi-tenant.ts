import { factory } from '@autonoma/factory'

factory.define('orgs', {
  count: 500,
  shape: ({ faker }) => ({
    name: faker.company.name(),
    created_at: faker.date.past({ years: 3 }),
    plan: faker.helpers.arrayElement(['starter', 'growth', 'enterprise']),
    member_count: faker.number.int({ min: 1, max: 9000 }),
  }),
  anonymize: ['name'],
})

factory.define('users', {
  count: 10_000,
  shape: ({ faker }) => ({
    email: faker.internet.email(),
    name: faker.person.fullName(),
    created_at: faker.date.past({ years: 3 }),
    org_id: factory.ref('orgs'),
    display_name: faker.helpers.maybe(
      () => faker.person.fullName() + ' ' + faker.string.fromCharacters('🎉🦊🌈🚀', { min: 0, max: 5 }),
      { probability: 0.05 }
    ),
    address: faker.helpers.maybe(() => faker.location.streetAddress({ useFullAddress: true }).repeat(3), { probability: 0.02 }),
  }),
  anonymize: ['email', 'name', 'display_name', 'address'],
})

beforeAll(async () => {
  await factory.up()
})

afterAll(async () => {
  await factory.down()
})
