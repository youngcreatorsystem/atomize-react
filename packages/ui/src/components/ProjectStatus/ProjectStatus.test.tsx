import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { ProjectStatus, projectStatusLabels, projectStatuses } from './ProjectStatus';

const camel = (value: string) => value.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());

describe('ProjectStatus', () => {
  it('renders a span with the Figma label of the default status', () => {
    render(<ProjectStatus data-testid="status" />);
    const root = screen.getByTestId('status');
    expect(root.tagName).toBe('SPAN');
    expect(root).toHaveTextContent('In Progress');
    expect(root).toHaveClass('root', 'inProgress');
    expect(root).toHaveAttribute('data-status', 'in-progress');
  });

  it.each(projectStatuses)('renders the %s status with its class and label', (status) => {
    render(<ProjectStatus status={status} data-testid="status" />);
    const root = screen.getByTestId('status');
    expect(root).toHaveClass(camel(status));
    expect(root).toHaveAttribute('data-status', status);
    expect(screen.getByText(projectStatusLabels[status])).toBeInTheDocument();
  });

  it('applies exactly one status class', () => {
    render(<ProjectStatus status="completed" data-testid="status" />);
    const root = screen.getByTestId('status');
    for (const other of projectStatuses.filter((s) => s !== 'completed')) {
      expect(root).not.toHaveClass(camel(other));
    }
  });

  it('shows a custom label instead of the default one', () => {
    render(<ProjectStatus status="completed">Completato</ProjectStatus>);
    expect(screen.getByText('Completato')).toBeInTheDocument();
    expect(screen.queryByText('Completed')).not.toBeInTheDocument();
  });

  it('accepts rich content as the label', () => {
    render(
      <ProjectStatus status="deprecated">
        Deprecated <abbr title="since version 3">v3</abbr>
      </ProjectStatus>,
    );
    expect(screen.getByTitle('since version 3')).toHaveTextContent('v3');
  });

  it.each([undefined, null, false, ''])(
    'falls back to the default label for empty children (%s)',
    (empty) => {
      render(<ProjectStatus status="experimental">{empty}</ProjectStatus>);
      expect(screen.getByText('Experimental')).toBeInTheDocument();
    },
  );

  it('hides the decorative indicator from assistive technology', () => {
    render(<ProjectStatus status="completed" data-testid="status" />);
    const root = screen.getByTestId('status');
    const indicator = root.firstElementChild;
    expect(indicator).toHaveAttribute('aria-hidden', 'true');
    expect(indicator).toBeEmptyDOMElement();
    // The label is the only thing exposed.
    expect(root).toHaveTextContent(/^Completed$/);
  });

  it('is plain text: no role, no live region, not focusable', async () => {
    const user = userEvent.setup();
    render(<ProjectStatus data-testid="status" />);
    const root = screen.getByTestId('status');
    expect(root).not.toHaveAttribute('role');
    expect(root).not.toHaveAttribute('aria-live');
    expect(root).not.toHaveAttribute('tabindex');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    await user.tab();
    expect(root).not.toHaveFocus();
    expect(document.body).toHaveFocus();
  });

  it('can be named and described through native attributes', () => {
    render(
      <>
        <span id="project">Atomize</span>
        <ProjectStatus status="completed" role="group" aria-labelledby="project" />
      </>,
    );
    expect(screen.getByRole('group', { name: 'Atomize' })).toHaveTextContent('Completed');
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <ProjectStatus ref={ref} className="custom" id="status" title="Project status" data-testid="status" />,
    );
    const root = screen.getByTestId('status');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('custom', 'root');
    expect(root).toHaveAttribute('id', 'status');
    expect(root).toHaveAttribute('title', 'Project status');
  });

  it('lets a caller override data-status last, like any native attribute', () => {
    render(<ProjectStatus status="completed" data-status="custom" data-testid="status" />);
    expect(screen.getByTestId('status')).toHaveAttribute('data-status', 'custom');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <h2>
          Atomize <ProjectStatus status="in-progress" />
        </h2>
        {projectStatuses.map((status) => (
          <p key={status}>
            <ProjectStatus status={status} />
          </p>
        ))}
        <ProjectStatus status="experimental">Sperimentale</ProjectStatus>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
