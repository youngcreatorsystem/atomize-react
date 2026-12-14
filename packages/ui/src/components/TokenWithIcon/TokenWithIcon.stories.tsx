import { defineStories, Labeled, Row, Stack } from '@atomize/story';
import { IconArrowUp, IconLock, IconPlaceholder, IconStarFilled, IconTick } from '../../icons';
import { Token } from '../Token';
import {
  TokenWithIcon,
  tokenWithIconSizes,
  type TokenWithIconProps,
  type TokenWithIconSize,
} from './TokenWithIcon';

const sizeNotes: Record<TokenWithIconSize, string> = {
  xs: 'A 28px token with a 10px icon in a 14px badge.',
  sm: 'A 32px token with a 10px icon in a 14px badge.',
  md: 'A 36px token with a 12px icon in a 16px badge.',
  lg: 'A 40px token with a 12px icon in a 16px badge.',
  xl: 'A 44px token with a 16px icon in a 20px badge.',
};

export default defineStories<TokenWithIconProps>({
  title: 'TokenWithIcon',
  level: 'molecules',
  component: TokenWithIcon,
  description: 'A token with an icon in a small badge over its bottom end corner, in five sizes.',
  usage: [
    'Use the badge to say something about the token in this place: locked, staked, sent, favourite. For the network a token lives on use TokenWithNetwork, which draws the same badge around a Network.',
    'The token is the child and the icon goes in the icon prop: <TokenWithIcon icon={<IconLock />}><Token name="eth" /></TokenWithIcon>. The badge sizes and colours the icon; the component sizes the token.',
    'The icon is decorative by default. When it carries information that is not written next to the token, give it a label (<IconLock label="Locked" />).',
    'Without an icon the token stands alone at the same size.',
  ],
  figma: { page: 'Web3', components: ['Token_with_icon'] },
  args: { size: 'md', children: <Token name="cow" label="CoW" />, icon: 'placeholder' },
  controls: {
    size: { type: 'radio', options: tokenWithIconSizes },
    icon: { type: 'icon', description: 'The icon in the badge.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...tokenWithIconSizes.map((size) => ({
      name: `Size ${size}`,
      description: sizeNotes[size],
      controls: false as const,
      render: () => (
        <TokenWithIcon size={size} icon={<IconPlaceholder />}>
          <Token name="cow" label="CoW" />
        </TokenWithIcon>
      ),
    })),
    {
      name: 'Sizes',
      description:
        'The token grows 4px a step, from 28 to 44px. The badge has three sizes: 14px at xs and sm, 16px at md and lg, 20px at xl.',
      controls: false,
      render: () => (
        <Row align="end">
          {tokenWithIconSizes.map((size) => (
            <Labeled key={size} label={size}>
              <TokenWithIcon size={size} icon={<IconPlaceholder />}>
                <Token name="cow" label={`CoW, ${size}`} />
              </TokenWithIcon>
            </Labeled>
          ))}
        </Row>
      ),
    },
    {
      name: 'Compositions',
      description: 'Any icon of the set, and the same token without a badge (Figma "Show_icon" off).',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Icons">
            <Row>
              <TokenWithIcon icon={<IconLock label="Locked" />}>
                <Token name="eth" label="ETH" />
              </TokenWithIcon>
              <TokenWithIcon icon={<IconArrowUp label="Sent" />}>
                <Token name="usdc" label="USDC" />
              </TokenWithIcon>
              <TokenWithIcon icon={<IconTick label="Verified" />}>
                <Token name="uni" label="UNI" />
              </TokenWithIcon>
              <TokenWithIcon icon={<IconStarFilled label="Favourite" />}>
                <Token name="btc" label="BTC" />
              </TokenWithIcon>
            </Row>
          </Labeled>
          <Labeled label="Without an icon">
            <Row>
              <TokenWithIcon>
                <Token name="eth" label="ETH" />
              </TokenWithIcon>
              <TokenWithIcon icon={<IconLock label="Locked" />}>
                <Token name="eth" label="ETH" />
              </TokenWithIcon>
            </Row>
          </Labeled>
        </Stack>
      ),
    },
  ],
});
