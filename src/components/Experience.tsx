import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus } from '@phosphor-icons/react/dist/csr/Plus';
import { JOBS, type Job } from '../content';
import { EASE_OUT } from '../motion';
import { Title } from './Reveal';

const START = 2022.75;
const END = 2027;
const YEARS = [2023, 2024, 2025, 2026];
const pct = (v: number) => ((v - START) / (END - START)) * 100;

function JobRow({ job, i, open, onToggle }: { job: Job; i: number; open: boolean; onToggle: () => void }) {
  const id = useId();
  const reduce = useReducedMotion();
  return (
    <motion.li className="job" data-open={open} initial={reduce ? 'in' : 'out'} whileInView="in" viewport={{ once: true, amount: 0.6 }}>
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={onToggle}>
          <span className="job-name">
            <strong>{job.company}</strong>
            <span>{job.role}</span>
          </span>
          <span className="job-track" aria-hidden="true">
            <motion.span
              className="job-bar"
              style={{ left: `${pct(job.from)}%`, width: `${pct(job.to) - pct(job.from)}%` }}
              variants={{ out: { scaleX: 0 }, in: { scaleX: 1 } }}
              transition={{ duration: 1.1, delay: i * 0.08, ease: EASE_OUT }}
            />
          </span>
          <span className="row-plus"><Plus size={20} aria-hidden="true" /></span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className="row-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.5, ease: EASE_OUT }}
          >
            <div className="job-in">
              <p className="job-when">{job.period}<br />{job.place}</p>
              <div>
                {job.points.map((p) => <p key={p}>{p}</p>)}
                {job.reference && <p className="caption-stack">Reference: {job.reference}. Contact on request.</p>}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

export function Experience() {
  const [open, setOpen] = useState<string[]>([JOBS[0].company]);
  return (
    <section className="section" id="experience" data-stop tabIndex={-1}>
      <Title>Experience</Title>
      <div className="jobs">
        <div className="years" aria-hidden="true">
          <div>{YEARS.map((y) => <span key={y} style={{ left: `${pct(y)}%` }}>{y}</span>)}</div>
        </div>
        <ul>
          {JOBS.map((job, i) => (
            <JobRow key={job.company} job={job} i={i} open={open.includes(job.company)} onToggle={() => setOpen((o) => (o.includes(job.company) ? o.filter((c) => c !== job.company) : [...o, job.company]))} />
          ))}
        </ul>
      </div>
    </section>
  );
}
