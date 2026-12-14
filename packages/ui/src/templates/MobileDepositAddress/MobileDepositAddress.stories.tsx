import { defineStories } from '@atomize/story';
import { Button } from '../../components/Button';
import { Modal } from '../../components/Modal';
import { MobileDeviceExample, MobileExampleFixture, MobilePlainExample } from '../shared/mobile';
import { MobileDepositAddress, type MobileDepositAddressProps } from './MobileDepositAddress';

/*
 * Figma draws the sheet open over an empty screen. A modal that started open
 * would lock the Docs page, which renders every story together, and stop the
 * canvas from scrolling: the stories start closed, with a fixture button on
 * the empty screen that opens the sheet. The button is not part of the template.
 */
const trigger = (
  <MobileExampleFixture>
    <Modal.Trigger asChild>
      <Button variant="secondary" size="lg">
        Show the deposit address
      </Button>
    </Modal.Trigger>
  </MobileExampleFixture>
);

export default defineStories<MobileDepositAddressProps>({
  title: 'MobileDepositAddress',
  level: 'templates',
  component: MobileDepositAddress,
  description:
    'Mobile template: the sheet with the address to deposit to. The shortened address, its QR code, the supported networks, and "Share" and "Copy".',
  usage: [
    'The sheet is the mobile layout of Modal, rendered inside the screen: a real dialog named "Your deposit address", with focus kept inside and the screen behind it inert. Escape or a press outside closes it.',
    'The template opens the sheet by default, as Figma draws it. In these stories it starts closed and a fixture button opens it, because an open modal would lock the page of the explorer: press "Show the deposit address".',
    'Figma draws nothing behind the sheet. children is the screen behind it; it is rendered inside the Modal, so a Modal.Trigger there opens the sheet.',
    'Props are the data of the sheet: address (the QR code holds the whole address, the text shows it shortened), onShare, onCopy, and open / defaultOpen / onOpenChange. "Copy" hands the address to onCopy: the template does not touch the clipboard.',
    'The QR code sits on a card that is white in every theme, so it can be scanned on the dark ones too.',
    'The status bar and the home indicator are decoration of the example: they are mounted by the device story only.',
  ],
  figma: { page: 'Example Screens', components: ['Example / Deposit address (22108:28967)'] },
  args: { address: '0x49a1b2c3d4e5f60718293a4b5c6d7e8f901223c5' },
  controls: {
    address: { type: 'text' },
  },
  stories: [
    {
      name: 'On a device',
      description:
        'In the phone, under the status bar, with the home indicator over the bottom of the display. Press the button to open the sheet as Figma draws it.',
      layout: 'centered',
      render: (args) => (
        <MobileDeviceExample>
          <MobileDepositAddress {...args} defaultOpen={false}>
            {trigger}
          </MobileDepositAddress>
        </MobileDeviceExample>
      ),
    },
    {
      name: 'Screen',
      description:
        'The screen alone, in a 402×874 frame: what an app renders. No device chrome. Press the button to open the sheet.',
      layout: 'fullscreen',
      render: (args) => (
        <MobilePlainExample>
          <MobileDepositAddress {...args} defaultOpen={false}>
            {trigger}
          </MobileDepositAddress>
        </MobilePlainExample>
      ),
    },
  ],
});
