import { travelSeconds, travelSecondsVia } from './eta.ts';

export default function etas(job}) {
  return job.candidates.map((c) => ({
    courierId: c.courierId,
    etaSeconds: travelSecondsVia(c.location, job.restaurant, job.delivery),
  }));
}
