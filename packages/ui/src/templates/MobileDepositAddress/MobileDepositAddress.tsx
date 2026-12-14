import {
  forwardRef,
  useCallback,
  useId,
  useState,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from 'react';
import clsx from 'clsx';
import { Button } from '../../components/Button';
import { Modal } from '../../components/Modal';
import { ModalDragger } from '../../components/ModalDragger';
import { Network, type NetworkName } from '../../components/Network';
import { NetworkGroup } from '../../components/NetworkGroup';
import { QRCode } from '../../components/QRCode';
import { IconCopy } from '../../icons';
import { MobileScreen } from '../shared/mobile';
import styles from './MobileDepositAddress.module.css';

/** A sample address that shortens to the one Figma writes, "0x49...23c5". */
const SAMPLE_ADDRESS = '0x49a1b2c3d4e5f60718293a4b5c6d7e8f901223c5';

/** The networks Figma draws in the group, in order; its "+5" stands for five more. */
const networks: readonly NetworkName[] = ['arbitrum', 'zircuit', 'base', 'optimism-mainnet', 'sol'];
const MORE_NETWORKS = 5;

/** "0x49a1…23c5" as Figma writes it: the first four characters, three dots, the last four. */
const shorten = (address: string) =>
  address.length > 11 ? `${address.slice(0, 4)}...${address.slice(-4)}` : address;

function assignRef<T>(ref: Ref<T> | undefined, node: T | null) {
  if (typeof ref === 'function') ref(node);
  else if (ref) (ref as { current: T | null }).current = node;
}

export interface MobileDepositAddressProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onCopy'> {
  /** Whether the sheet is open. With it the sheet is controlled: update it from `onOpenChange`. */
  open?: boolean;
  /** Whether the sheet starts open when it manages its own state. Figma draws it open. */
  defaultOpen?: boolean;
  /** Called when the sheet asks to open or close: Escape, a press outside it, a trigger. */
  onOpenChange?: (open: boolean) => void;
  /** The whole address: the content of the QR code, shown shortened above it. */
  address?: string;
  /** Called when "Share" is pressed. */
  onShare?: () => void;
  /** Called with the whole address when "Copy" is pressed. The template does not touch the clipboard. */
  onCopy?: (address: string) => void;
  /**
   * What the screen shows behind the sheet. Figma draws an empty surface. It
   * is rendered inside the `Modal`, so a `Modal.Trigger` here opens the sheet.
   */
  children?: ReactNode;
}

/**
 * Mobile template, the sheet with the address to deposit to (Figma "Deposit
 * address"): the shortened address, its QR code, the supported networks and
 * "Share" / "Copy". The sheet is the mobile layout of `Modal`, kept inside the
 * screen: it is a real dialog, with the screen behind it inert while it is open.
 */
export const MobileDepositAddress = forwardRef<HTMLDivElement, MobileDepositAddressProps>(
  function MobileDepositAddress(
    {
      open,
      defaultOpen = true,
      onOpenChange,
      address = SAMPLE_ADDRESS,
      onShare,
      onCopy,
      className,
      children,
      ...rest
    },
    ref,
  ) {
    const networksId = useId();
    // The sheet is rendered into the screen, not into the body: it belongs to it.
    const [screen, setScreen] = useState<HTMLDivElement | null>(null);
    const setRefs = useCallback(
      (node: HTMLDivElement | null) => {
        setScreen(node);
        assignRef(ref, node);
      },
      [ref],
    );
    return (
      <MobileScreen ref={setRefs} className={clsx(styles.root, className)} {...rest}>
        <Modal open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
          <main className={styles.main}>{children}</main>
          {screen ? (
            <Modal.Content layout="mobile" container={screen} aria-describedby={undefined}>
              {/* Figma "Modal_header": the dragger alone, no title and no close button. */}
              <div className={styles.handle}>
                <ModalDragger />
              </div>
              <Modal.Title visuallyHidden>Your deposit address</Modal.Title>
              <Modal.Body>
                <div className={styles.body}>
                  <div className={styles.address}>
                    <p className={styles.addressLabel}>Your deposit address</p>
                    <p className={styles.addressValue}>
                      {shorten(address)}
                      <span className={styles.copyIcon}>
                        <IconCopy />
                      </span>
                    </p>
                  </div>
                  <div className={styles.qrCard}>
                    <QRCode
                      className={styles.qrCode}
                      value={address}
                      label="QR code of your deposit address"
                      variant="round"
                      size="100%"
                    />
                  </div>
                  <div className={styles.networks}>
                    <p id={networksId} className={styles.networksLabel}>
                      Supported networks
                    </p>
                    <NetworkGroup
                      size="xs"
                      total={networks.length + MORE_NETWORKS}
                      aria-labelledby={networksId}
                      moreProps={{ 'aria-label': `${MORE_NETWORKS} more networks` }}
                    >
                      {networks.map((name) => (
                        <Network key={name} name={name} />
                      ))}
                    </NetworkGroup>
                  </div>
                </div>
              </Modal.Body>
              <Modal.Actions
                variant="vertical-ctas"
                description="You can send and receive on all the supported networks listed above."
              >
                <Button variant="secondary" size="lg" onClick={onShare}>
                  Share
                </Button>
                <Button variant="primary" size="lg" onClick={() => onCopy?.(address)}>
                  Copy
                </Button>
              </Modal.Actions>
            </Modal.Content>
          ) : null}
        </Modal>
      </MobileScreen>
    );
  },
);
