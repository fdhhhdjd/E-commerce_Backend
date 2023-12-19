module.exports = {
    env: {
        node: true,
        commonjs: true,
        es2021: true,
    },
    extends: ['plugin:prettier/recommended', 'plugin:node/recommended', 'plugin:security/recommended-legacy'],
    plugins: ['prettier', 'import', 'node', 'security', 'promise'],
    parserOptions: {
        ecmaVersion: 12,
    },
    rules: {
        'prettier/prettier': ['error'],
        quotes: ['error', 'single'],
        semi: ['error', 'always'],
        'import/order': [
            'error',
            {
                groups: ['builtin', 'external', 'internal', ['sibling', 'parent'], 'index', 'unknown'],
                'newlines-between': 'always',
                alphabetize: {
                    order: 'asc',
                    caseInsensitive: true,
                },
            },
        ],

        'no-console': [
            'error',
            {
                allow: ['info', 'warn', 'error', 'time', 'timeEnd'],
            },
        ],
        'prefer-const': 'warn',
        'max-len': ['error', 200],
        'array-bracket-newline': 'warn',
        'consistent-return': 'error',
        eqeqeq: 'error',
        'no-unused-expressions': 'warn',
        'no-unused-vars': [
            'error',
            {
                varsIgnorePattern: '^_',
                argsIgnorePattern: '^_',
                vars: 'all',
                args: 'after-used',
                ignoreRestSiblings: false,
            },
        ],

        'operator-linebreak': [
            'error',
            'after',
            { overrides: { '?': 'before', ':': 'before', '&&': 'before', '||': 'before' } },
        ],

        'linebreak-style': ['error', process.platform === 'win64' && 'win32' ? 'windows' : 'unix'],

        'no-plusplus': ['error', { allowForLoopAfterthoughts: true }],

        'arrow-parens': ['error', 'always'],

        indent: ['error', 4],

        'no-extra-parens': 'error',
        'no-return-await': 'error',
        'no-duplicate-imports': 'error',
        'no-unused-expressions': ['error', { allowTernary: true }],

        'security/detect-non-literal-fs-filename': 'error',
        'security/detect-object-injection': 'error',

        'promise/always-return': 'error',
        'promise/no-return-wrap': 'error',
        'promise/param-names': 'error',
        'promise/catch-or-return': 'error',
        'promise/no-native': 'off',
        'promise/no-nesting': 'warn',
        'promise/no-promise-in-callback': 'warn',
        'promise/no-callback-in-promise': 'warn',
        'promise/avoid-new': 'warn',
        'promise/no-new-statics': 'error',
        'promise/no-return-in-finally': 'warn',
        'promise/valid-params': 'warn',

        'node/exports-style': ['error', 'module.exports'],
        'node/file-extension-in-import': ['error', 'always'],
        'node/prefer-global/buffer': ['error', 'always'],
        'node/prefer-global/console': ['error', 'always'],
        'node/prefer-global/process': ['error', 'always'],
        'node/prefer-global/url-search-params': ['error', 'always'],
        'node/prefer-global/url': ['error', 'always'],
        'node/prefer-promises/dns': 'error',
        'node/prefer-promises/fs': 'error',
    },
};
