import dotenv from 'dotenv'
dotenv.config()

export default {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  testMatch: ['<rootDir>/src/**/*.test.{ts,tsx}'],
  moduleNameMapper: {
    '\\.(svg|png|jpe?g|gif|webp)$': '<rootDir>/test/fileMock.cjs',
    '\\.(css|s[ac]ss)$': '<rootDir>/test/styleMock.cjs',
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  globals: {
    __EXTERNAL_SERVER_URL__: process.env.EXTERNAL_SERVER_URL,
    __INTERNAL_SERVER_URL__: process.env.INTERNAL_SERVER_URL,
  },
}
