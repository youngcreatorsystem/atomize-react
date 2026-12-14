import { defineStories, Labeled, Row } from '@atomize/story';
import { Token, tokenNames, type TokenProps } from './Token';

export default defineStories<TokenProps>({
  title: 'Token',
  level: 'atoms',
  component: Token,
  description: 'The logo of a crypto token.',
  usage: [
    'Use it next to a token name, amount or ticker in lists, selectors and balances.',
    'The mark is decorative by default, because a name almost always sits next to it. When it stands alone, pass label.',
    'It is 24px unless size, or a parent through --az-mark-size, says otherwise. The artwork keeps its brand colours in every theme.',
  ],
  figma: { page: 'Web3', components: ['Token'] },
  args: { name: 'btc' },
  controls: {
    name: { type: 'select', options: tokenNames },
    size: { type: 'number', min: 12, max: 96, step: 4 },
    label: { type: 'text' },
  },
  stories: [
    { name: 'Playground' },
    {
      name: 'All',
      description: 'Every mark in the kit.',
      controls: false,
      layout: 'padded',
      render: () => (
        <Row>
          {tokenNames.map((name) => (
            <Labeled key={name} label={name}>
              <Token name={name} size={40} />
            </Labeled>
          ))}
        </Row>
      ),
    },
    {
      name: 'Sizes',
      controls: false,
      render: () => (
        <Row>
          {[16, 24, 32, 48].map((size) => (
            <Labeled key={size} label={`${size}px`}>
              <Token name="btc" size={size} />
            </Labeled>
          ))}
        </Row>
      ),
    },
  ],
});
