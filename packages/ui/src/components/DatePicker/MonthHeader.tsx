import { Fragment } from 'react';
import { IconChevronLeft, IconChevronRight } from '../../icons';
import { IconButton } from '../IconButton';
import type { TitleRun } from './format';
import styles from './DatePicker.module.css';

interface MonthHeaderProps {
  /** Id of the title, which names the grid of the month. */
  id: string;
  /** The month title, split into the pieces Figma sets apart. */
  segments: TitleRun[][];
  previousLabel: string;
  nextLabel: string;
  canPrevious: boolean;
  canNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

/**
 * Private part of DatePicker — Figma "Month_year": the month and year between
 * the two buttons that move the calendar by a month.
 */
export function MonthHeader({
  id,
  segments,
  previousLabel,
  nextLabel,
  canPrevious,
  canNext,
  onPrevious,
  onNext,
}: MonthHeaderProps) {
  return (
    <div className={styles.header}>
      <IconButton
        variant="tertiary"
        size="sm"
        aria-label={previousLabel}
        disabled={!canPrevious}
        onClick={onPrevious}
      >
        <IconChevronLeft className={styles.chevron} />
      </IconButton>
      <div id={id} className={styles.title}>
        {segments.map((runs, index) => (
          <Fragment key={index}>
            {/* Collapsed by the flex layout; keeps the pieces apart in the accessible name. */}
            {index > 0 ? ' ' : null}
            <span className={styles.titleSegment}>
              {runs.map((run, runIndex) => (
                <span key={runIndex} className={run.type === 'month' ? styles.titleMonth : styles.titleYear}>
                  {run.text}
                </span>
              ))}
            </span>
          </Fragment>
        ))}
      </div>
      <IconButton variant="tertiary" size="sm" aria-label={nextLabel} disabled={!canNext} onClick={onNext}>
        <IconChevronRight className={styles.chevron} />
      </IconButton>
    </div>
  );
}
