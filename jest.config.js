module.exports = {
  preset: 'ts-jest',
  transform: {
    '^.+\\.(js?|ts?)$': 'ts-jest',
  },
  globals: {
    'ts-jest': {
      tsConfig: './tools/jest/tsconfig.json',
    },
  },
  testRegex: ['./*/.*test.(js?|ts?)$', './src/*/.*test.(js?|ts?)$'],
  setupFiles: [],
  moduleNameMapper: {
    '\\.(jpg|jpeg)$': '<rootDir>/tools/jest/fileMock.js',
  },
  moduleFileExtensions: ['ts', 'js', 'json', 'node'],
};
