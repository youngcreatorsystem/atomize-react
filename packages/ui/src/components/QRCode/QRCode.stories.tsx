import { defineStories, Labeled, Row } from '@atomize/story';
import { QRCode, qrCodeErrorCorrections, qrCodeVariants, type QRCodeProps } from './QRCode';

const value = 'https://atomizedesign.com';

export default defineStories<QRCodeProps>({
  title: 'QRCode',
  level: 'atoms',
  component: QRCode,
  description: 'A QR code for a URL, an address or any text, in the two styles of the kit.',
  usage: [
    'Use it to hand something over to a phone: a payment request, a wallet address, a link to continue on mobile.',
    'Always give it a label that says what scanning does, and show the value as text or a copy button nearby: a QR code is useless to someone who cannot point a camera at the screen.',
    'It has no background and takes the text colour, so on dark surfaces the code is light on dark. Most phone cameras read that, some older scanners do not: place it on a light surface when it must work everywhere.',
    'Longer values and higher error correction make the modules smaller. Keep it large enough to scan: at least 2 CSS px per module.',
  ],
  figma: { page: 'Miscellaneous', components: ['QR_code'] },
  args: { value, label: 'QR code to open atomizedesign.com', variant: 'square', errorCorrection: 'M' },
  controls: {
    value: { type: 'text' },
    label: { type: 'text' },
    variant: { type: 'radio', options: qrCodeVariants },
    size: { type: 'number', min: 64, max: 320, step: 8 },
    errorCorrection: { type: 'radio', options: qrCodeErrorCorrections },
  },
  stories: [
    { name: 'Playground' },
    {
      name: 'Square',
      description: 'Figma Type=square: every module is a square.',
      args: { variant: 'square' },
      controls: false,
    },
    {
      name: 'Round',
      description: 'Figma Type=round: modules are dots and the three corner markers are rounded squares.',
      args: { variant: 'round' },
      controls: false,
    },
    {
      name: 'Sizes',
      description: 'The default is 128px, the size drawn in Figma. The margin scales with it.',
      controls: false,
      render: () => (
        <Row align="end">
          {[96, 128, 192].map((size) => (
            <Labeled key={size} label={`${size}px`}>
              <QRCode value={value} label={`QR code, ${size}px`} size={size} variant="round" />
            </Labeled>
          ))}
        </Row>
      ),
    },
    {
      name: 'Error correction',
      description: 'From L to H the code survives more damage and gets denser.',
      controls: false,
      render: () => (
        <Row>
          {qrCodeErrorCorrections.map((level) => (
            <Labeled key={level} label={level}>
              <QRCode value={value} label={`QR code, error correction ${level}`} errorCorrection={level} />
            </Labeled>
          ))}
        </Row>
      ),
    },
  ],
});
